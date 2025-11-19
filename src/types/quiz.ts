export type QuizOption = {
  answer: string;
  correct: boolean;
};

export type QuizQuestion = {
  question: string;
  options: QuizOption[];
  id: number
};
export type quizData = QuizQuestion[]
