"""
PROJECT: German BAC Quiz Game (Algerian Curriculum 3AS)
AUTHOR: Expert Python Developer & German Teacher
DESCRIPTION: A text-based console game for Algerian students to master German.
"""

import os
import time

def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

def show_feedback(is_correct, explanation_ar, explanation_fr):
    if is_correct:
        print("\n[+] RICHTIG! Ausgezeichnet! 🎉")
    else:
        print("\n[-] FALSCH! Kein Problem, lerne daraus:")
    
    print("-" * 30)
    print(f"AR: {explanation_ar}")
    print(f"FR: {explanation_fr}")
    print("-" * 30)
    input("\nDrücke Enter, um fortzufahren... (Press Enter to continue)")

class QuizGame:
    def __init__(self):
        self.score = 0
        self.total_questions = 0
        self.wrong_answers = []
        
        # Quiz Data
        self.questions = [
            {
                "unit": "Wissenschaft und Forschung (Unit 1)",
                "question": "Was bedeutet 'die Abwanderung von Fachkräften'?",
                "options": ["A) Brain Drain", "B) Umweltschutz", "C) Schulsystem", "D) Medien"],
                "answer": "A",
                "explanation_ar": "هجرة الأدمغة تعني انتقال الكفاءات للخارج.",
                "explanation_fr": "La fuite des cerveaux signifie le départ des experts."
            },
            {
                "unit": "Umwelt (Unit 2)",
                "question": "Was ist ein Synonym für 'Erderwärmung'?",
                "options": ["A) Klimawandel", "B) Waldsterben", "C) Mülltrennung", "D) Ozonschicht"],
                "answer": "A",
                "explanation_ar": "الاحتباس الحراري هو جزء من تغير المناخ.",
                "explanation_fr": "Le réchauffement est lié au changement climatique."
            },
            {
                "unit": "Grammatik",
                "question": "Passiv: 'Man schützt die Umwelt.' -> ...",
                "options": [
                    "A) Die Umwelt wird geschützt.",
                    "B) Die Umwelt hat geschützt.",
                    "C) Die Umwelt wurde geschützt.",
                    "D) Die Umwelt ist geschützt."
                ],
                "answer": "A",
                "explanation_ar": "المبني للمجهول في الحاضر: wird + Partizip II.",
                "explanation_fr": "Passif présent: wird + Partizip II."
            }
        ]

    def run(self):
        clear_screen()
        print("=" * 50)
        print("🇩🇪  DEUTSCH PRO: ALGERIAN BAC QUIZ (3AS)  🇩🇪")
        print("=" * 50)
        print("Viel Erfolg! Dein Ziel: 20/20!")
        time.sleep(2)

        for q in self.questions:
            self.total_questions += 1
            clear_screen()
            print(f"Kapitel: {q['unit']}")
            print(f"Frage {self.total_questions}/{len(self.questions)}")
            print("-" * 20)
            print(q["question"])
            for opt in q["options"]:
                print(opt)
            
            choice = input("\nDeine Antwort (A/B/C/D): ").upper()
            
            if choice == q["answer"]:
                self.score += 1
                show_feedback(True, q["explanation_ar"], q["explanation_fr"])
            else:
                self.wrong_answers.append({
                    "question": q["question"],
                    "correct": q["answer"],
                    "explanation_ar": q["explanation_ar"]
                })
                show_feedback(False, q["explanation_ar"], q["explanation_fr"])

        self.show_results()

    def show_results(self):
        clear_screen()
        final_score = (self.score / self.total_questions) * 20
        print("=" * 50)
        print("QUIZ BEENDET!")
        print(f"Dein BAC-Score: {final_score:.2f} / 20")
        print("=" * 50)

        if final_score >= 18:
            print("Ausgezeichnet! Du bist bereit für das BAC! 🏆")
        elif final_score >= 14:
            print("Sehr gut! Noch ein bisschen Übung. 👍")
        else:
            print("Kopf hoch! Wiederhole die Vokabeln und versuche es nochmal. 💪")

        if self.wrong_answers:
            print("\nÜberprüfung deiner Fehler:")
            for item in self.wrong_answers:
                print(f"- {item['question']} (Richtig: {item['correct']})")

if __name__ == "__main__":
    game = QuizGame()
    game.run()
