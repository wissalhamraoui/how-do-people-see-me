import { create } from "zustand";
import { type PersonalityTypeId, type PersonalityResult } from "@/lib/quiz-data";

export type AppScreen =
  | "welcome"
  | "quiz"
  | "analyzing"
  | "result"
  | "friend-intro"
  | "friend-quiz"
  | "friend-result"
  | "compare";

interface QuizState {
  // Navigation
  screen: AppScreen;
  setScreen: (screen: AppScreen) => void;

  // Quiz
  currentQuestion: number;
  answers: Record<number, string>;
  setAnswer: (questionId: number, optionId: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  resetQuiz: () => void;

  // Result
  personalityType: PersonalityTypeId | null;
  result: PersonalityResult | null;
  setResult: (type: PersonalityTypeId, result: PersonalityResult) => void;

  // Friend mode
  userName: string;
  setUserName: (name: string) => void;
  friendAnswers: Record<number, string>;
  setFriendAnswer: (questionId: number, optionId: string) => void;
  friendCurrentQuestion: number;
  nextFriendQuestion: () => void;
  prevFriendQuestion: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  // Navigation
  screen: "welcome",
  setScreen: (screen) => set({ screen }),

  // Quiz
  currentQuestion: 0,
  answers: {},
  setAnswer: (questionId, optionId) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: optionId },
    })),
  nextQuestion: () =>
    set((state) => ({
      currentQuestion: Math.min(state.currentQuestion + 1, 7),
    })),
  prevQuestion: () =>
    set((state) => ({
      currentQuestion: Math.max(state.currentQuestion - 1, 0),
    })),
  resetQuiz: () =>
    set({
      screen: "welcome",
      currentQuestion: 0,
      answers: {},
      personalityType: null,
      result: null,
      friendAnswers: {},
      friendCurrentQuestion: 0,
    }),

  // Result
  personalityType: null,
  result: null,
  setResult: (type, result) =>
    set({ personalityType: type, result }),

  // Friend mode
  userName: "",
  setUserName: (name) => set({ userName: name }),
  friendAnswers: {},
  setFriendAnswer: (questionId, optionId) =>
    set((state) => ({
      friendAnswers: { ...state.friendAnswers, [questionId]: optionId },
    })),
  friendCurrentQuestion: 0,
  nextFriendQuestion: () =>
    set((state) => ({
      friendCurrentQuestion: Math.min(state.friendCurrentQuestion + 1, 4),
    })),
  prevFriendQuestion: () =>
    set((state) => ({
      friendCurrentQuestion: Math.max(state.friendCurrentQuestion - 1, 0),
    })),
}));
