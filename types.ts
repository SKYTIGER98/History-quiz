
export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export type QuizState = 'loading' | 'active' | 'finished' | 'error';
