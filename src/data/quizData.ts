import { Question, Unit } from '../types';

export const units: Unit[] = [
  { id: 'unit1', title: 'Unit 1: DACH & Algerien', description: 'Geographie, Wirtschaft und Tourismus' },
  { id: 'unit2', title: 'Unit 2: Künstlerleben', description: 'Biographien, Goethe, Beethoven und Musik' },
  { id: 'unit3', title: 'Unit 3: Medien & Kommunikation', description: 'Internet, Smartphones und Soziale Netzwerke' },
  { id: 'unit4', title: 'Unit 4: Umweltprobleme', description: 'Verschmutzung, Klimawandel und Lösungen' },
  { id: 'unit5', title: 'Unit 5: Jugendprobleme', description: 'Arbeitslosigkeit, Migration und Drogen' },
  { id: 'grammar', title: 'Grammatik & Wortbildung', description: 'Passiv, Nebensätze und Nomen-Verb Mutation' }
];

export const questions: Question[] = [
  // Unit 1: DACH & Algerien
  {
    id: 'u1-1',
    type: 'mcq',
    unit: 'unit1',
    category: 'vocabulary',
    text: 'Welches Land gehört NOT zu den DACH-Ländern?',
    options: ['Deutschland', 'Österreich', 'Frankreich', 'die Schweiz'],
    correctAnswer: 'Frankreich',
    explanation: {
      ar: 'دول الـ DACH هي ألمانيا (D)، النمسا (A)، وسويسرا (CH). فرنسا ليست منها.',
      fr: 'Les pays DACH sont l\'Allemagne, l\'Autriche et la Suisse. La France n\'en fait pas partie.'
    }
  },
  {
    id: 'u1-2',
    type: 'mcq',
    unit: 'unit1',
    category: 'vocabulary',
    text: 'Was exportiert Algerien hauptsächlich?',
    options: ['Autos', 'Erdöl und Erdgas', 'Maschinen', 'Kaffee'],
    correctAnswer: 'Erdöl und Erdgas',
    explanation: {
      ar: 'تعتمد الصادرات الجزائرية أساساً على النفط والغاز الطبيعي.',
      fr: 'L\'Algérie exporte principalement du pétrole et du gaz naturel.'
    }
  },

  // Unit 2: Künstlerleben
  {
    id: 'u2-1',
    type: 'mcq',
    unit: 'unit2',
    category: 'vocabulary',
    text: 'Wer war Johann Wolfgang von Goethe?',
    options: ['Ein Komponist', 'Ein großer Dichter', 'Ein Politiker', 'Ein Arzt'],
    correctAnswer: 'Ein großer Dichter',
    explanation: {
      ar: 'غوتيه هو من أشهر الشعراء والأدباء الألمان.',
      fr: 'Goethe était un grand poète et écrivain allemand.'
    }
  },
  {
    id: 'u2-2',
    type: 'fill-in-the-blank',
    unit: 'unit2',
    category: 'vocabulary',
    text: 'Beethoven war ein berühmter ___________ (Musiker/Maler).',
    correctAnswer: 'Musiker',
    explanation: {
      ar: 'بيتهوفن كان موسيقياً وملحناً (Musiker/Komponist) وليس رساماً.',
      fr: 'Beethoven était un musicien célèbre.'
    }
  },

  // Unit 3: Medien
  {
    id: 'u3-1',
    type: 'mcq',
    unit: 'unit3',
    category: 'vocabulary',
    text: 'Ein Nachteil des Internets ist:',
    options: ['schnelle Information', 'Cyber-Mobbing', 'Kommunikation', 'Unterhaltung'],
    correctAnswer: 'Cyber-Mobbing',
    explanation: {
      ar: 'التنمر الإلكتروني (Cyber-Mobbing) هو أحد سلبيات الإنترنت.',
      fr: 'Le cyber-harcèlement est l\'un des inconvénients d\'Internet.'
    }
  },

  // Unit 4: Umwelt (TOP PRIORITY)
  {
    id: 'u4-1',
    type: 'mcq',
    unit: 'unit4',
    category: 'vocabulary',
    text: 'Wie schützt man die Umwelt?',
    options: ['Müll wegwerfen', 'Wasser verschmutzen', 'Bäume pflanzen', 'Energie verschwenden'],
    correctAnswer: 'Bäume pflanzen',
    explanation: {
      ar: 'غرس الأشجار (Bäume pflanzen) هو وسيلة لحماية البيئة.',
      fr: 'Planter des arbres est un moyen de protéger l\'environnement.'
    }
  },
  {
    id: 'u4-v3',
    type: 'mcq',
    unit: 'unit4',
    category: 'synonym',
    text: 'Synonym für "bewahren":',
    options: ['zerstören', 'schützen', 'beenden', 'nutzen'],
    correctAnswer: 'schützen',
    explanation: {
      ar: 'مرادف "يحافظ" (bewahren) هو "يحمي" (schützen).',
      fr: 'Le synonyme de "préserver" (bewahren) est "protéger" (schützen).'
    }
  },

  // Unit 5: Jugendprobleme
  {
    id: 'u5-1',
    type: 'mcq',
    unit: 'unit5',
    category: 'vocabulary',
    text: 'Was bedeutet "Arbeitslosigkeit"?',
    options: ['Keine Arbeit haben', 'Viel Geld haben', 'Studieren', 'Reisen'],
    correctAnswer: 'Keine Arbeit haben',
    explanation: {
      ar: 'البطالة (Arbeitslosigkeit) تعني عدم توفر عمل.',
      fr: 'Le chômage (Arbeitslosigkeit) signifie ne pas avoir de travail.'
    }
  },

  // Wortbildung (Fixed BAC questions)
  {
    id: 'wb-1',
    type: 'fill-in-the-blank',
    unit: 'grammar',
    category: 'grammar',
    text: 'Nomen von "schützen": Der _______',
    correctAnswer: 'Schutz',
    explanation: {
      ar: 'الاسم من الفعل "schützen" هو "der Schutz". قاعدة مهمة جداً في البكالوريا.',
      fr: 'Le nom du verbe "schützen" est "der Schutz".'
    }
  },
  {
    id: 'wb-2',
    type: 'fill-in-the-blank',
    unit: 'grammar',
    category: 'grammar',
    text: 'Nomen von "entscheiden": Die ___________',
    correctAnswer: 'Entscheidung',
    explanation: {
      ar: 'الاسم من الفعل "entscheiden" هو "die Entscheidung" (القرار).',
      fr: 'Le nom du verbe "entscheiden" est "die Entscheidung".'
    }
  },
  {
    id: 'u1-3',
    type: 'mcq',
    unit: 'unit1',
    category: 'vocabulary',
    text: 'Wie heißt die Hauptstadt von Deutschland?',
    options: ['Wien', 'Bern', 'Berlin', 'München'],
    correctAnswer: 'Berlin',
    explanation: {
      ar: 'برلين هي عاصمة جمهورية ألمانيا الاتحادية.',
      fr: 'Berlin est la capitale de l\'Allemagne.'
    }
  },
  {
    id: 'u1-4',
    type: 'mcq',
    unit: 'unit1',
    category: 'vocabulary',
    text: 'Welches Land hat die größte Fläche in Europa (DACH)?',
    options: ['Deutschland', 'Österreich', 'Schweiz', 'Liechtenstein'],
    correctAnswer: 'Deutschland',
    explanation: {
      ar: 'ألمانيا هي الأكبر مساحة بين دول الـ DACH.',
      fr: 'L\'Allemagne a la plus grande superficie parmi les pays DACH.'
    }
  },
  {
    id: 'u2-3',
    type: 'mcq',
    unit: 'unit2',
    category: 'vocabulary',
    text: 'Wo wurde Mozart geboren?',
    options: ['Berlin', 'Salzburg', 'Wien', 'Zürich'],
    correctAnswer: 'Salzburg',
    explanation: {
      ar: 'ولد الموسيقار موزارت في مدينة سالزبورغ بالنمسا.',
      fr: 'Mozart est né à Salzbourg en Autriche.'
    }
  },
  {
    id: 'u3-3',
    type: 'mcq',
    unit: 'unit3',
    category: 'vocabulary',
    text: 'Soziale Netzwerke können "zeitraubend" sein. Was bedeutet das?',
    options: ['Man spart Zeit', 'Man verliert viel Zeit', 'Man gewinnt Geld', 'Es ist schnell'],
    correctAnswer: 'Man verliert viel Zeit',
    explanation: {
      ar: 'كلمة "zeitraubend" تعني "مضيعة للوقت".',
      fr: 'Le mot "zeitraubend" signifie "qui prend du temps/chronophage".'
    }
  },
  {
    id: 'u4-4',
    type: 'mcq',
    unit: 'unit4',
    category: 'vocabulary',
    text: 'Was ist die Hauptursache für die Luftverschmutzung?',
    options: ['Abgase von Autos und Fabriken', 'Bäume pflanzen', 'Fahrrad fahren', 'Müll sortieren'],
    correctAnswer: 'Abgase von Autos und Fabriken',
    explanation: {
      ar: 'غازات المصانع والسيارات هي السبب الرئيسي لتلوث الهواء.',
      fr: 'Les gaz d\'échappement des voitures et des usines polluent l\'air.'
    }
  },
  {
    id: 'u5-2',
    type: 'mcq',
    unit: 'unit5',
    category: 'vocabulary',
    text: 'Viele Jugendliche verlassen ihr Land illegal. Das nennt man:',
    options: ['Tourismus', 'Arbeitslosigkeit', 'Illegale Migration (Harraga)', 'Studium'],
    correctAnswer: 'Illegale Migration (Harraga)',
    explanation: {
      ar: 'الهجرة غير الشرعية (Migration) هي من أهم مشاكل الشباب في الجزائر.',
      fr: 'La migration clandestine est un problème majeur de la jeunesse.'
    }
  },
  {
    id: 'u1-5',
    type: 'mcq',
    unit: 'unit1',
    category: 'vocabulary',
    text: 'Was ist "die Wirtschaft"?',
    options: ['Science', 'Economy', 'Nature', 'Justice'],
    correctAnswer: 'Economy',
    explanation: {
      ar: '"die Wirtschaft" تعني "الاقتصاد". موضوع مهم في الوحدة الأولى.',
      fr: '"die Wirtschaft" signifie "l\'économie".'
    }
  },
  {
    id: 'u1-6',
    type: 'mcq',
    unit: 'unit1',
    category: 'vocabulary',
    text: 'Wie viele Einwohner hat Deutschland ca.?',
    options: ['40 Millionen', '84 Millionen', '10 Millionen', '150 Millionen'],
    correctAnswer: '84 Millionen',
    explanation: {
      ar: 'عدد سكان ألمانيا حوالي 84 مليون نسمة.',
      fr: 'L\'Allemagne compte environ 84 millions d\'habitants.'
    }
  },
  {
    id: 'u4-5',
    type: 'mcq',
    unit: 'unit4',
    category: 'vocabulary',
    text: 'Was passiert beim "Klimawandel"?',
    options: [
      'Die Erde wird kälter',
      'Die Erde wird wärmer (Erderwärmung)',
      'Es gibt weniger Müll',
      'Die Industrie stoppt'
    ],
    correctAnswer: 'Die Erde wird wärmer (Erderwärmung)',
    explanation: {
      ar: 'يؤدي التغير المناخي إلى ارتفاع حرارة الأرض (Erderwärmung).',
      fr: 'Le changement climatique entraîne le réchauffement de la terre.'
    }
  },
  {
    id: 'u4-6',
    type: 'mcq',
    unit: 'unit4',
    category: 'vocabulary',
    text: 'Was sollte man mit Müll machen?',
    options: ['Verbrennen', 'Auf die Straße werfen', 'Recyceln und sortieren', 'Im Meer lassen'],
    correctAnswer: 'Recyceln und sortieren',
    explanation: {
      ar: 'يجب فرز النفايات (sortieren) وإعادة تدويرها (recyceln) لحماية البيئة.',
      fr: 'Il faut trier et recycler les déchets.'
    }
  },
  {
    id: 'u5-3',
    type: 'mcq',
    unit: 'unit5',
    category: 'vocabulary',
    text: 'Was ist ein Synonym für "Einsamkeit"?',
    options: ['Isolation', 'Freundschaft', 'Erfolg', 'Reichtum'],
    correctAnswer: 'Isolation',
    explanation: {
      ar: 'مرادف "الوحدة" (Einsamkeit) هو "العزلة" (Isolation).',
      fr: 'Le synonyme de la solitude est l\'isolation.'
    }
  },
  {
    id: 'u5-4',
    type: 'mcq',
    unit: 'unit5',
    category: 'vocabulary',
    text: 'Drogen führen zur _________.',
    options: ['Sucht', 'Gesundheit', 'Arbeit', 'Freude'],
    correctAnswer: 'Sucht',
    explanation: {
      ar: 'تؤدي المخدرات إلى "الإدمان" (Sucht).',
      fr: 'Les drogues mènent à l\'addiction (Sucht).'
    }
  },
  {
    id: 'wb-5',
    type: 'fill-in-the-blank',
    unit: 'grammar',
    category: 'grammar',
    text: 'Nomen von "verschmutzen": Die ___________',
    correctAnswer: 'Verschmutzung',
    explanation: {
      ar: 'الاسم من "verschmutzen" هو "die Verschmutzung" (التلوث).',
      fr: 'Le nom de "verschmutzen" est "die Verschmutzung".'
    }
  }
];

export const vocabBank: any[] = [
  // Unit 1
  { word: 'die Hauptstadt', translation: 'العاصمة', unitId: 'unit1' },
  { word: 'die Wirtschaft', translation: 'الاقتصاد', unitId: 'unit1' },
  { word: 'die Einwohner', translation: 'السكان', unitId: 'unit1' },
  // Unit 2
  { word: 'der Dichter', translation: 'الشاعر', unitId: 'unit2', synonym: 'der Autor' },
  { word: 'berühmt', translation: 'مشهور', unitId: 'unit2', synonym: 'bekannt', antonym: 'unbekannt' },
  // Unit 3
  { word: 'die Nachteile', translation: 'السلبيات', unitId: 'unit3', antonym: 'die Vorteile' },
  { word: 'das Internet', translation: 'الإنترنت', unitId: 'unit3' },
  { word: 'abhängig sein von', translation: 'مدمن على / مرتبط بـ', unitId: 'unit3' },
  // Unit 4
  { word: 'schützen', translation: 'يحمي', unitId: 'unit4', synonym: 'bewahren', antonym: 'zerstören' },
  { word: 'die Verschmutzung', translation: 'التلوث', unitId: 'unit4', synonym: 'die Verunreinigung' },
  { word: 'der Klimawandel', translation: 'تغير المناخ', unitId: 'unit4' },
  { word: 'der Müll', translation: 'النفايات/القمامة', unitId: 'unit4', synonym: 'der Abfall' },
  // Unit 5
  { word: 'die Arbeitslosigkeit', translation: 'البطالة', unitId: 'unit5' },
  { word: 'die Auswanderung', translation: 'الهجرة', unitId: 'unit5', synonym: 'die Migration' },
  { word: 'die Drogen', translation: 'المخدرات', unitId: 'unit5' },
  // Additional High Yield Synonyms for BAC
  { word: 'bauen', translation: 'يبني', unitId: 'unit1', synonym: 'errichten' },
  { word: 'bekommen', translation: 'يصحصل على', unitId: 'unit1', synonym: 'erhalten' },
  { word: 'helfen', translation: 'يساعد', unitId: 'unit5', synonym: 'unterstützen' },
  { word: 'die Gefahr', translation: 'الخطر', unitId: 'unit3', synonym: 'das Risiko' },
  { word: 'zerstören', translation: 'يدمر', unitId: 'unit4', synonym: 'vernichten' },
  { word: 'wichtig', translation: 'مهم', unitId: 'unit1', synonym: 'bedeutend' },
  { word: 'sparen', translation: 'يوفر/يدخر', unitId: 'unit4', antonym: 'verschwenden' },
  { word: 'die Lösung', translation: 'الحل', unitId: 'unit4', synonym: 'der Ausweg' }
];
