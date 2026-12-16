export interface Word {
  de: string;
  en: string;
  category: string;
}

export interface DialogueLine {
  personID: string;
  personName: string;
  de: string;
  en: string;
}

export interface ReadingText {
  address: string;
  content: string;
}

export interface TrueFalseQuestion {
  question: string;
}

export interface MultipleChoiceQuestion {
  question: string;
  options: string[];
}

export interface ShortAnswerQuestion {
  question: string;
}

export interface ReadingQuestions {
  trueFalse: TrueFalseQuestion[];
  multipleChoice: MultipleChoiceQuestion[];
  shortAnswer: ShortAnswerQuestion[];
}

export interface GrammarExplanation {
  heading: string;
  content: string;
}

export interface GrammarQuizQuestion {
  text: string;
  answer: string;
}

export interface GrammarQuizGroup {
  section: string;
  questions: GrammarQuizQuestion[];
}

export interface ReadingLesson {
  reading: ReadingText[];
  readingQuestions?: ReadingQuestions;
}

export interface GrammarLesson {
  grammar?: { sections: GrammarExplanation[] };
  grammarQuiz: GrammarQuizGroup[];
}

export type AnswerChangeHandler = (questionType: string, questionIndex: number, value: string) => void;
