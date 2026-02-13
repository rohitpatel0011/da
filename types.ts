export interface SubTopic {
  id: string;
  title: string;
  level: 'Basic' | 'Intermediate' | 'Advanced';
}

export interface Topic {
  id: string;
  title: string;
  subtopics: SubTopic[];
  icon?: string;
}

export interface Question {
  id: string;
  text: string;
  type: 'MCQ' | 'MSQ' | 'NAT';
  options?: string[];
  correctAnswer: string | string[]; // For MCQ/NAT string, for MSQ array of strings
  explanation: string;
}

export interface MockTest {
  id: string;
  title: string;
  durationMinutes: number;
  totalQuestions: number;
  questions: Question[];
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SYLLABUS = 'SYLLABUS',
  PRACTICE = 'PRACTICE',
  MOCK_TEST = 'MOCK_TEST',
  ANALYTICS = 'ANALYTICS',
  REVISION = 'REVISION',
  DOUBT_SOLVER = 'DOUBT_SOLVER'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}