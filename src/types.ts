export type QuestionType = 'mcq' | 'fill-in-the-blank';

export interface Question {
  id: string;
  type: QuestionType;
  unit: string;
  category: 'vocabulary' | 'grammar' | 'synonym' | 'antonym';
  text: string;
  options?: string[];
  correctAnswer: string;
  explanation: {
    ar: string;
    fr: string;
  };
}

export interface Unit {
  id: string;
  title: string;
  description: string;
}

export interface VocabularyItem {
  word: string;
  translation: string;
  unitId: string;
  synonym?: string;
  antonym?: string;
}
