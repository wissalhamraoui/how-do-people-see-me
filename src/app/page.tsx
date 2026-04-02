"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useQuizStore } from "@/components/personality-quiz/quiz-store";
import { WelcomeScreen } from "@/components/personality-quiz/welcome-screen";
import { QuizScreen } from "@/components/personality-quiz/quiz-screen";
import { AnalyzingScreen } from "@/components/personality-quiz/analyzing-screen";
import { ResultCard } from "@/components/personality-quiz/result-card";
import {
  FriendIntroScreen,
  FriendQuizScreen,
} from "@/components/personality-quiz/friend-quiz";
import { FriendResultScreen } from "@/components/personality-quiz/friend-compare";

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export default function Home() {
  const screen = useQuizStore((s) => s.screen);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50/40 via-white to-purple-50/30 relative overflow-hidden">
      {/* Subtle background decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-100/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-100/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-center py-4 px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-2xl">🔮</span>
          <span className="font-bold text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500 bg-clip-text text-transparent">
            How Do People See Me?
          </span>
        </motion.div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          {screen === "welcome" && (
            <motion.div
              key="welcome"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <WelcomeScreen />
            </motion.div>
          )}

          {screen === "quiz" && (
            <motion.div
              key="quiz"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <QuizScreen />
            </motion.div>
          )}

          {screen === "analyzing" && (
            <motion.div
              key="analyzing"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <AnalyzingScreen />
            </motion.div>
          )}

          {screen === "result" && (
            <motion.div
              key="result"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <ResultCard />
            </motion.div>
          )}

          {screen === "friend-intro" && (
            <motion.div
              key="friend-intro"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <FriendIntroScreen />
            </motion.div>
          )}

          {screen === "friend-quiz" && (
            <motion.div
              key="friend-quiz"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <FriendQuizScreen />
            </motion.div>
          )}

          {screen === "friend-result" && (
            <motion.div
              key="friend-result"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <FriendResultScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 text-center">
        <p className="text-xs text-muted-foreground/50">
          Made with 💜 · Share your results with friends!
        </p>
      </footer>
    </div>
  );
}
