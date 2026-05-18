/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  MapPin, 
  Leaf, 
  GraduationCap, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw,
  Trophy,
  BrainCircuit,
  MessageCircle,
  FileCode,
  Info,
  LogIn,
  User as UserIcon,
  LogOut,
  History,
  ShieldCheck,
  Facebook,
  Search,
  Languages,
  BookMarked
} from 'lucide-react';
import { questions, units, vocabBank } from './data/quizData';
import { Question, QuestionType } from './types';
import { calculateBacScore } from './utils/quizUtils';
import { 
  auth, 
  db, 
  googleProvider, 
  facebookProvider, 
  handleFirestoreError, 
  OperationType 
} from './lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signInAnonymously, 
  signOut, 
  User 
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDocs, 
  getDoc,
  collection, 
  serverTimestamp, 
  query, 
  orderBy, 
  limit 
} from 'firebase/firestore';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [userScores, setUserScores] = useState<any[]>([]);
  const [profileView, setProfileView] = useState(false);
  const [vocabView, setVocabView] = useState(false);
  const [vocabSearch, setVocabSearch] = useState('');
  const [synonymsOnly, setSynonymsOnly] = useState(false);
  const [currentUnitId, setCurrentUnitId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ questionId: string; answer: string; isCorrect: boolean }[]>([]);
  const [gameState, setGameState] = useState<'welcome' | 'playing' | 'feedback' | 'summary'>('welcome');
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [fillValue, setFillValue] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
      if (u) {
        fetchUserScores(u.uid);
        syncUserProfile(u);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchUserScores = async (uid: string) => {
    const path = `users/${uid}/scores`;
    try {
      const q = query(collection(db, path), orderBy('completedAt', 'desc'), limit(10));
      const snapshot = await getDocs(q);
      const scores = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUserScores(scores);
    } catch (error) {
      // Don't throw if it's just empty or permission denied (might happen if no profile yet)
      console.warn("Could not fetch scores", error);
    }
  };

  const syncUserProfile = async (u: User) => {
    const path = `users/${u.uid}`;
    try {
      const snap = await getDoc(doc(db, path));
      if (!snap.exists()) {
        await setDoc(doc(db, path), {
          displayName: u.displayName || (u.isAnonymous ? 'Guest Student' : 'Student'),
          photoURL: u.photoURL || '',
          provider: u.providerData[0]?.providerId || 'anonymous',
          createdAt: serverTimestamp(),
          totalScore: 0
        });
      }
    } catch (error) {
      console.error("Profile sync error", error);
    }
  };

  const handleLogin = async (provider: 'google' | 'facebook' | 'guest') => {
    try {
      if (provider === 'google') await signInWithPopup(auth, googleProvider);
      else if (provider === 'facebook') {
        // Facebook needs console setup, showing a warning or just trying
        try {
          await signInWithPopup(auth, facebookProvider);
        } catch (e) {
          alert("Facebook Login is not configured in the Firebase Console yet. Please use Google or Guest.");
        }
      }
      else await signInAnonymously(auth);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = () => signOut(auth);

  const saveScore = async (unitScore: number, correct: number, total: number) => {
    if (!user) return;
    const path = `users/${user.uid}/scores`;
    try {
      await setDoc(doc(collection(db, path)), {
        unitId: currentUnitId,
        score: unitScore,
        correctCount: correct,
        totalCount: total,
        completedAt: serverTimestamp()
      });
      fetchUserScores(user.uid);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const filteredQuestions = useMemo(() => {
    if (!currentUnitId) return [];
    return questions.filter(q => q.unit === currentUnitId);
  }, [currentUnitId]);

  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const handleStartUnit = (unitId: string) => {
    setCurrentUnitId(unitId);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setGameState('playing');
    setSelectedAnswer(null);
    setFillValue('');
  };

  const handleAnswer = (answer: string) => {
    const isCorrect = answer.trim().toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    setSelectedAnswer(answer);
    
    const newAnswer = {
      questionId: currentQuestion.id,
      answer,
      isCorrect
    };
    
    setUserAnswers([...userAnswers, newAnswer]);
    setGameState('feedback');
  };

  const handleNext = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setFillValue('');
      setGameState('playing');
    } else {
      const score = calculateScore();
      const correct = userAnswers.filter(a => a.isCorrect).length;
      saveScore(score, correct, filteredQuestions.length);
      setGameState('summary');
    }
  };

  const resetGame = () => {
    setGameState('welcome');
    setCurrentUnitId(null);
  };

  const calculateScore = () => {
    const correctCount = userAnswers.filter(a => a.isCorrect).length;
    return calculateBacScore(correctCount, filteredQuestions.length);
  };

  const scoreClass = (score: number) => {
    if (score >= 16) return 'text-green-600';
    if (score >= 10) return 'text-orange-500';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-red-500/20">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4" onClick={() => {resetGame(); setProfileView(false);}} style={{ cursor: 'pointer' }}>
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center font-bold text-lg shadow-lg border-b-4 border-black">
              DE
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-lg leading-none uppercase">BAC Deutsch <span className="text-red-500 italic font-black">Master</span></h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">Algerian Curriculum 3AS</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                setVocabView(!vocabView);
                setProfileView(false);
                if (gameState !== 'playing') setGameState('welcome');
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all group ${vocabView ? 'bg-amber-600 border-amber-500 text-white shadow-lg' : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-400'}`}
            >
              <BookMarked size={16} />
              <span className="hidden md:block text-xs font-bold uppercase tracking-widest">Wortschatz</span>
            </button>

            {user && (
              <button 
                onClick={() => setProfileView(!profileView)}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-xl border border-slate-700 transition-all group"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-7 h-7 rounded-lg border border-white/10" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-7 h-7 bg-red-600 rounded-lg flex items-center justify-center">
                    <UserIcon size={14} className="text-white" />
                  </div>
                )}
                <span className="hidden md:block text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-white">Profile</span>
              </button>
            )}

            {gameState !== 'welcome' && (
              <button 
                onClick={resetGame}
                className="text-sm font-bold text-slate-400 hover:text-white flex items-center gap-1 transition-colors bg-slate-800 px-4 py-2 rounded-xl border border-slate-700"
              >
                <RotateCcw size={14} /> Exit
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          
          {authLoading && (
            <motion.div 
              key="loading"
              className="flex items-center justify-center h-64"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
            </motion.div>
          )}

          {profileView && !authLoading && (
            <motion.div 
              key="profile-overlay"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-12"
            >
              {!user ? (
                <div className="max-w-md mx-auto py-12 space-y-10 text-center">
                  <div className="w-24 h-24 bg-red-600 rounded-[32px] flex items-center justify-center mx-auto shadow-2xl border-b-8 border-black/40 mb-8">
                    <ShieldCheck size={48} className="text-white" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black uppercase tracking-tighter text-white">Student Portal</h2>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      Create an account to save your BAC scores and track progress.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <button 
                      onClick={() => handleLogin('google')}
                      className="w-full py-4 bg-white text-slate-900 rounded-[20px] font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-slate-100 transition-all shadow-xl"
                    >
                      <LogIn size={18} /> Sign in with Google
                    </button>
                    <button 
                      onClick={() => handleLogin('facebook')}
                      className="w-full py-4 bg-blue-600 text-white rounded-[20px] font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl"
                    >
                      <Facebook size={18} /> Sign in with Facebook
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="bg-slate-900 rounded-[40px] border border-slate-800 p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 text-red-500"><UserIcon size={200} /></div>
                    <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                      {user.photoURL ? (
                        <img src={user.photoURL} className="w-24 h-24 rounded-3xl border-4 border-slate-800 shadow-2xl" alt="P" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-24 h-24 bg-red-600 rounded-3xl flex items-center justify-center text-white shadow-2xl"><UserIcon size={48} /></div>
                      )}
                      <div className="text-center md:text-left space-y-2">
                        <h2 className="text-3xl font-black text-white uppercase tracking-tighter">{user.displayName || 'Guest Student'}</h2>
                        <p className="text-red-500 font-bold text-xs uppercase tracking-widest">{user.isAnonymous ? 'Guest Access' : `Verified Student: ${user.email}`}</p>
                        <button onClick={handleLogout} className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-500 transition-colors">
                          <LogOut size={14} /> Sign Out Session
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <h3 className="text-2xl font-black uppercase tracking-tighter text-white flex items-center gap-2">
                        <History className="text-amber-500" /> Score History
                      </h3>
                      <div className="h-px bg-slate-800 flex-1" />
                    </div>
                    {userScores.length === 0 ? (
                      <div className="bg-slate-900/50 border border-slate-800 p-12 rounded-[32px] text-center text-slate-500 font-medium">
                        No scores recorded yet. Complete your first drill to see history.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {userScores.map(s => (
                          <div key={s.id} className="bg-slate-900 border border-slate-800 p-6 rounded-[24px] flex justify-between items-center bg-slate-900/40 border border-slate-800">
                            <div className="space-y-1">
                              <p className="font-black text-white uppercase tracking-tight text-sm">
                                {units.find(u => u.id === s.unitId)?.title || 'Custom Goal'}
                              </p>
                              <p className="text-[10px] text-slate-500 font-bold uppercase">{new Date(s.completedAt?.toDate()).toLocaleDateString()}</p>
                            </div>
                            <div className={`text-2xl font-black ${s.score >= 16 ? 'text-green-500' : s.score >= 10 ? 'text-amber-500' : 'text-red-600'}`}>
                              {s.score.toFixed(1)}<span className="text-xs opacity-40 ml-1">/20</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {vocabView && !authLoading && (
            <motion.div 
              key="vocab-bank"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="space-y-1 text-center md:text-left">
                  <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Wortschatz Bank</h2>
                  <p className="text-amber-500 font-bold text-xs uppercase tracking-widest flex items-center gap-2 justify-center md:justify-start">
                    <History size={12} /> High-Yield BAC Vocabulary
                  </p>
                </div>
                <div className="relative w-full md:w-80 space-y-2">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                    <input 
                      type="text"
                      placeholder="Search words..."
                      value={vocabSearch}
                      onChange={(e) => setVocabSearch(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-amber-600 transition-all font-medium text-sm"
                    />
                  </div>
                  <div className="flex gap-2 justify-center md:justify-end">
                    <button 
                      onClick={() => setSynonymsOnly(!synonymsOnly)}
                      className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${synonymsOnly ? 'bg-amber-600 border-amber-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-500'}`}
                    >
                      Synonyms Only
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {vocabBank
                  .filter(v => {
                    const matchesSearch = v.word.toLowerCase().includes(vocabSearch.toLowerCase()) || 
                      v.translation.includes(vocabSearch) ||
                      (v.synonym && v.synonym.toLowerCase().includes(vocabSearch.toLowerCase()));
                    const matchesSynonymFilter = !synonymsOnly || !!v.synonym;
                    return matchesSearch && matchesSynonymFilter;
                  })
                  .map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.02 }}
                      className="bg-slate-900/50 border border-slate-800 p-6 rounded-[24px] space-y-4 hover:border-amber-600/30 transition-all group overflow-hidden relative"
                    >
                      <div className="absolute -top-2 -right-2 bg-slate-800/50 px-3 py-1 rounded-bl-xl text-[8px] font-black uppercase text-slate-600 group-hover:text-amber-500 transition-colors">
                        {units.find(u => u.id === item.unitId)?.title.split(':')[0] || 'VOCAB'}
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="text-xl font-black text-white tracking-tight">{item.word}</h4>
                        <p className="text-amber-500 font-bold text-lg font-arabic text-right">{item.translation}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-800/50 space-y-2">
                        {item.synonym && (
                          <div className="flex items-center gap-2">
                            <span className="text-[8px] font-black uppercase bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">Synonym</span>
                            <span className="text-xs font-bold text-slate-300">{item.synonym}</span>
                          </div>
                        )}
                        {item.antonym && (
                          <div className="flex items-center gap-2">
                            <span className="text-[8px] font-black uppercase bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">Antonym</span>
                            <span className="text-xs font-bold text-red-400 opacity-80">{item.antonym}</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                }
              </div>
              {vocabBank.filter(v => v.word.toLowerCase().includes(vocabSearch.toLowerCase()) || v.translation.includes(vocabSearch)).length === 0 && (
                <div className="text-center py-20 bg-slate-900/20 rounded-[40px] border border-dashed border-slate-800">
                  <p className="text-slate-600 font-bold uppercase tracking-widest">No results found for "{vocabSearch}"</p>
                </div>
              )}
            </motion.div>
          )}

          {!authLoading && !profileView && !vocabView && gameState === 'welcome' && (
            <motion.div 
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight uppercase">
                  Dominate <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-500">The BAC Exam</span>
                </h1>
                <p className="text-lg text-slate-400 max-w-xl mx-auto font-medium">
                  Professional German language drills for Foreign Language students. 
                  High-yield vocabulary and grammar mastery.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {units.map((unit) => (
                  <motion.button
                    key={unit.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleStartUnit(unit.id)}
                    className="group bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl hover:border-red-600/50 transition-all text-left flex flex-col gap-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      {unit.id === 'unit1' && <MessageCircle size={140} />}
                      {unit.id === 'unit2' && <Leaf size={140} />}
                      {unit.id === 'unit3' && <GraduationCap size={140} />}
                      {unit.id === 'unit4' && <BookOpen size={140} />}
                      {unit.id === 'grammar' && <FileCode size={140} />}
                    </div>
                    
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl border-b-4 border-black/40 ${
                      unit.id === 'unit1' ? 'bg-blue-600' :
                      unit.id === 'unit2' ? 'bg-emerald-600' :
                      unit.id === 'unit3' ? 'bg-purple-600' :
                      unit.id === 'unit4' ? 'bg-rose-600' :
                      unit.id === 'unit5' ? 'bg-orange-600' : 'bg-red-600'
                    }`}>
                      {unit.id === 'unit1' && <MessageCircle size={28} className="text-white" />}
                      {unit.id === 'unit2' && <Leaf size={28} className="text-white" />}
                      {unit.id === 'unit3' && <GraduationCap size={28} className="text-white" />}
                      {unit.id === 'unit4' && <BookOpen size={28} className="text-white" />}
                      {unit.id === 'unit5' && <BrainCircuit size={28} className="text-white" />}
                      {unit.id === 'grammar' && <FileCode size={28} className="text-white" />}
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1 block">ALGERIAN CURRICULUM</span>
                      <h3 className="font-black text-2xl text-white tracking-tight uppercase">{unit.title}</h3>
                      <p className="text-slate-500 text-sm mt-1 font-medium">{unit.description}</p>
                    </div>
                    <div className="flex items-center font-black text-xs text-red-500 uppercase tracking-widest bg-red-500/5 py-2 px-4 rounded-xl border border-red-500/10 w-fit">
                      Start Drills <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="bg-gradient-to-br from-indigo-950 to-slate-900 border border-indigo-500/30 rounded-[32px] p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.1),transparent)]" />
                <div className="bg-indigo-500/20 p-5 rounded-3xl text-indigo-400 border border-indigo-500/20">
                  <Info size={40} />
                </div>
                <div className="text-center md:text-left space-y-2 flex-1 z-10">
                  <h3 className="text-xl font-black uppercase tracking-tight">Python Pro Edition</h3>
                  <p className="text-indigo-200/60 text-sm leading-relaxed font-medium">
                    Are you a developer? Use the standalone script I created for your terminal. 
                    It follows the same official Algerian BAC curriculum standards.
                  </p>
                </div>
                <div className="bg-black/40 border border-white/5 px-6 py-3 rounded-2xl font-mono text-xs text-indigo-300 z-10">
                  python3 german_quiz_game.py
                </div>
              </div>
            </motion.div>
          )}

          {/* Playing Screen */}
          {(gameState === 'playing' || gameState === 'feedback') && currentQuestion && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Progress Header */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Current Focus</p>
                    <p className="text-lg font-black text-amber-500 uppercase tracking-tighter">{units.find(u => u.id === currentUnitId)?.title}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-white">{currentQuestionIndex + 1}<span className="text-slate-600 italic">/{filteredQuestions.length}</span></p>
                  </div>
                </div>
                <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-red-600 to-amber-500 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.3)]" 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / filteredQuestions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Card */}
              <div className="bg-slate-900 rounded-[32px] border border-slate-800 shadow-2xl p-8 md:p-12 space-y-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 text-slate-100 pointer-events-none">
                  <svg width="150" height="150" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-4 py-1.5 bg-red-950/40 text-red-400 border border-red-900/50 text-[10px] font-black uppercase tracking-widest rounded-full shadow-inner">
                      {currentQuestion.category}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tighter italic">
                    {currentQuestion.text.split(' ').map((word, i) => (
                      <span key={i} className={word.includes('?') ? 'text-amber-400' : ''}>{word} </span>
                    ))}
                  </h2>
                </div>

                {/* Question Inputs */}
                {currentQuestion.type === 'mcq' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options?.map((option, idx) => (
                      <button
                        key={idx}
                        disabled={gameState === 'feedback'}
                        onClick={() => handleAnswer(option)}
                        className={`w-full p-6 rounded-2xl border transition-all group relative overflow-hidden text-left flex items-center gap-4 ${
                          gameState === 'feedback' 
                            ? option === currentQuestion.correctAnswer
                              ? 'border-green-500 bg-green-500/10 text-green-400 ring-4 ring-green-500/10'
                              : option === selectedAnswer
                                ? 'border-red-600 bg-red-600/10 text-red-500'
                                : 'border-slate-800 bg-slate-900 text-slate-600 opacity-40'
                            : 'border-slate-800 bg-slate-800/40 hover:border-red-600 hover:bg-slate-800 text-slate-300 shadow-lg'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm shrink-0 transition-colors ${
                           gameState === 'feedback' 
                            ? option === currentQuestion.correctAnswer 
                              ? 'bg-green-600 text-white' 
                              : 'bg-red-600 text-white'
                            : 'bg-slate-700 text-slate-400 group-hover:bg-red-600 group-hover:text-white'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span className="font-bold text-lg">{option}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="relative">
                      <input 
                        type="text"
                        placeholder="Type answer..."
                        value={fillValue}
                        onChange={(e) => setFillValue(e.target.value)}
                        disabled={gameState === 'feedback'}
                        onKeyDown={(e) => e.key === 'Enter' && handleAnswer(fillValue)}
                        className={`w-full p-8 bg-black/40 border-2 rounded-[24px] text-2xl font-black focus:outline-none transition-all placeholder:text-slate-800 ${
                          gameState === 'feedback'
                            ? userAnswers[userAnswers.length - 1]?.isCorrect
                              ? 'border-green-500 bg-green-500/5 text-green-400 shadow-[0_0_40px_rgba(34,197,94,0.1)]'
                              : 'border-red-600 bg-red-600/5 text-red-500 shadow-[0_0_40px_rgba(220,38,38,0.1)]'
                            : 'border-slate-800 focus:border-red-600 text-white shadow-inner'
                        }`}
                      />
                    </div>
                    {gameState !== 'feedback' && (
                      <button 
                        onClick={() => handleAnswer(fillValue)}
                        className="w-full py-6 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black text-xl uppercase tracking-widest shadow-xl shadow-red-600/20 transition-all border-b-4 border-black/40"
                      >
                        Verify Submission
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Feedback Section */}
              <AnimatePresence>
                {gameState === 'feedback' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4"
                  >
                     <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Arabic Explanation */}
                      <div className="bg-slate-900 border border-slate-800 p-8 rounded-[32px] space-y-4 relative shadow-2xl overflow-hidden">
                        <div className="flex justify-between items-center">
                          <h4 className="text-[10px] font-black uppercase text-amber-500 tracking-widest">Arabic Drill-Down</h4>
                          <span className="text-slate-700 font-mono text-[10px]">#TRANS-AR</span>
                        </div>
                        <p className="text-xl leading-relaxed text-white font-arabic text-right pb-2" dir="rtl">
                          {currentQuestion.explanation.ar}
                        </p>
                      </div>
                      {/* French Explanation */}
                      <div className="bg-slate-900 border border-slate-800 p-8 rounded-[32px] space-y-4 relative shadow-2xl overflow-hidden">
                        <div className="flex justify-between items-center">
                          <h4 className="text-[10px] font-black uppercase text-red-500 tracking-widest">French Summary</h4>
                          <span className="text-slate-700 font-mono text-[10px]">#TRANS-FR</span>
                        </div>
                        <p className="text-lg leading-relaxed text-slate-300 italic pb-2">
                          {currentQuestion.explanation.fr}
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={handleNext}
                      className="md:col-span-4 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-[32px] p-8 flex flex-col justify-between group transition-all shadow-xl shadow-amber-500/10 cursor-pointer border-b-8 border-black/20"
                    >
                      <div className="flex justify-between items-start w-full">
                        <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center">
                          <ArrowRight size={32} className="text-amber-500 group-hover:translate-x-2 transition-transform" />
                        </div>
                        <span className="font-black text-4xl opacity-20">20s</span>
                      </div>
                      <div className="text-left mt-8">
                        <p className="font-black text-2xl leading-none uppercase tracking-tighter">Next Question</p>
                        <p className="text-xs font-bold opacity-60 uppercase mt-1">Keep Momentum Going</p>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Summary Screen */}
          {gameState === 'summary' && (
            <motion.div 
              key="summary"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12"
            >
              <div className="bg-slate-900 rounded-[48px] border border-slate-800 shadow-2xl p-12 text-center space-y-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-slate-900 pointer-events-none" />
                
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="w-32 h-32 bg-amber-500 text-slate-950 rounded-[40px] flex items-center justify-center mx-auto shadow-[0_0_60px_rgba(245,158,11,0.2)] border-b-8 border-black/20"
                >
                  <Trophy size={64} />
                </motion.div>
                
                <div className="space-y-3 relative z-10">
                  <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase">Mission Success</h2>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs italic">Algerian BAC Prep 2024</p>
                </div>

                <div className="p-10 bg-black/40 rounded-[32px] border border-white/5 inline-block relative z-10">
                  <div className={`text-8xl font-black tracking-tighter ${scoreClass(calculateScore())}`}>
                    {calculateScore().toFixed(1)}<span className="text-3xl opacity-30">/20</span>
                  </div>
                  <div className="mt-4 text-[10px] font-black text-slate-500 tracking-[0.3em] uppercase">
                    Grade: {calculateScore() >= 16 ? 'Excellent' : calculateScore() >= 10 ? 'Good' : 'Needs Review'}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left pt-6 relative z-10">
                  <button 
                    onClick={() => handleStartUnit(currentUnitId!)}
                    className="flex items-center justify-center gap-3 py-6 px-8 bg-slate-800 hover:bg-slate-700 text-white rounded-3xl font-black uppercase tracking-widest text-sm transition-all border-b-4 border-black/40"
                  >
                    <RotateCcw size={20} /> Restart Unit
                  </button>
                  <button 
                    onClick={resetGame}
                    className="flex items-center justify-center gap-3 py-6 px-8 bg-red-600 hover:bg-red-700 text-white rounded-3xl font-black uppercase tracking-widest text-sm transition-all shadow-xl shadow-red-600/20 border-b-4 border-black/40"
                  >
                    Choose New Goal
                  </button>
                </div>
              </div>

              {/* Review Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-white">Debrief</h3>
                  <div className="h-px bg-slate-800 flex-1" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userAnswers.map((answer, idx) => {
                    const q = questions.find(question => question.id === answer.questionId)!;
                    return (
                      <div key={idx} className="bg-slate-900 p-8 rounded-[32px] border border-slate-800 shadow-xl flex items-start gap-6 hover:border-slate-700 transition-colors">
                        <div className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center border-b-4 border-black/20 ${answer.isCorrect ? 'bg-green-600/20 text-green-500' : 'bg-red-600/20 text-red-500'}`}>
                          {answer.isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                        </div>
                        <div className="space-y-3 flex-1 overflow-hidden">
                          <p className="font-black text-white leading-tight uppercase text-sm tracking-tight truncate">{q.text}</p>
                          <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Feedback</p>
                            <p className="text-xs font-bold leading-relaxed text-slate-400 font-arabic text-right mb-2" dir="rtl">{q.explanation.ar}</p>
                            {answer.isCorrect ? (
                              <p className="text-xs font-black uppercase text-green-500">Perfect Execution</p>
                            ) : (
                              <div className="space-y-1">
                                <p className="text-xs">
                                  <span className="text-slate-500 uppercase font-black text-[9px] mr-2">Target:</span>
                                  <span className="text-green-400 font-black uppercase tracking-tight">{q.correctAnswer}</span>
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-16 border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 opacity-20 hover:opacity-60 transition-opacity">
          <p className="text-xs font-black uppercase tracking-widest">© 2026 Deutsch BAC Pro Edition</p>
          <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2"><MapPin size={12} className="text-red-500" /> Algeria</span>
            <span className="flex items-center gap-2"><BookOpen size={12} className="text-amber-500" /> 3AS Curriculum</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
