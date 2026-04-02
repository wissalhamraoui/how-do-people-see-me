"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useQuizStore } from "./quiz-store";
import { quizQuestions } from "@/lib/quiz-data";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export function QuizScreen() {
  const {
    currentQuestion,
    answers,
    setAnswer,
    nextQuestion,
    prevQuestion,
    setScreen,
  } = useQuizStore();

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const selectedAnswer = answers[question.id];
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;

  const handleSelect = (optionId: string) => {
    setAnswer(question.id, optionId);
    // Auto-advance after a short delay
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        nextQuestion();
      }
    }, 400);
  };

  const handleNext = () => {
    if (selectedAnswer) {
      if (isLastQuestion) {
        setScreen("analyzing");
      } else {
        nextQuestion();
      }
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      prevQuestion();
    } else {
      setScreen("welcome");
    }
  };

  return (
    <div className="flex flex-col min-h-[80vh] px-4 py-6 max-w-lg mx-auto w-full">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <button
            onClick={handleBack}
            className="p-2 rounded-full hover:bg-pink-100/50 transition-colors text-muted-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-medium text-muted-foreground">
            {currentQuestion + 1} of {quizQuestions.length}
          </span>
          <div className="w-9" />
        </div>
        <div className="w-full h-2 bg-pink-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-300 via-purple-300 to-amber-300 rounded-full"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait" custom={1}>
          <motion.div
            key={currentQuestion}
            custom={1}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {/* Question emoji and text */}
            <div className="text-center mb-8">
              <motion.span
                className="text-5xl block mb-4"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 12,
                  delay: 0.1,
                }}
              >
                {question.emoji}
              </motion.span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                {question.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === option.id;
                return (
                  <motion.button
                    key={option.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + index * 0.08,
                      duration: 0.3,
                    }}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(option.id)}
                    className={`w-full p-4 rounded-2xl text-left flex items-center gap-3 transition-all duration-200 border-2 ${
                      isSelected
                        ? "bg-gradient-to-r from-pink-100 via-purple-100 to-amber-100 border-purple-300 shadow-md shadow-purple-200/30"
                        : "bg-white border-transparent hover:border-pink-200 hover:bg-pink-50/50 hover:shadow-sm"
                    }`}
                  >
                    <span
                      className={`text-2xl flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                        isSelected
                          ? "bg-white/60 shadow-sm"
                          : "bg-muted/50"
                      }`}
                    >
                      {option.emoji}
                    </span>
                    <span
                      className={`text-sm sm:text-base font-medium ${
                        isSelected
                          ? "text-purple-800"
                          : "text-foreground/80"
                      }`}
                    >
                      {option.text}
                    </span>
                    {isSelected && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto text-purple-500"
                      >
                        ✓
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Next / Submit button */}
      {isLastQuestion && selectedAnswer && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6"
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleNext}
            className="w-full py-4 rounded-2xl font-semibold text-lg text-white bg-gradient-to-r from-pink-400 via-purple-400 to-amber-400 shadow-lg shadow-purple-300/30 flex items-center justify-center gap-2"
          >
            Reveal My Vibe ✨
          </motion.button>
        </motion.div>
      )}

      {!isLastQuestion && selectedAnswer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 flex justify-end"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="p-3 rounded-full bg-gradient-to-r from-pink-300 to-purple-300 text-white shadow-md"
          >
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
