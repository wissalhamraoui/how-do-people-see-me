"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useQuizStore } from "./quiz-store";
import { friendQuestions } from "@/lib/quiz-data";

export function FriendIntroScreen() {
  const { setScreen, userName, setUserName } = useQuizStore();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-8 max-w-md mx-auto">
      <motion.button
        onClick={() =>
          setScreen(useQuizStore.getState().personalityType ? "result" : "welcome")
        }
        className="absolute top-6 left-4 p-2 rounded-full hover:bg-pink-100/50 transition-colors text-muted-foreground"
      >
        <ArrowLeft className="w-5 h-5" />
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-200 via-purple-200 to-pink-200 flex items-center justify-center mb-6"
        >
          <span className="text-5xl">👥</span>
        </motion.div>

        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
          Friend Mode 👯
        </h2>

        <p className="text-muted-foreground text-sm sm:text-base mb-6 max-w-sm leading-relaxed">
          Think you know your friend? Answer 5 quick questions about how{" "}
          <span className="font-semibold text-purple-600">THEY</span> are,
          and see how your perception compares to their self-view!
        </p>

        {/* Friend name input */}
        <div className="w-full mb-6">
          <label className="block text-sm font-medium text-foreground mb-2 text-left">
            Who are you rating? (Their name)
          </label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your friend's name..."
            className="w-full px-4 py-3 rounded-2xl border-2 border-purple-200 bg-white/50 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200/30 transition-all text-sm"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            if (userName.trim()) {
              setScreen("friend-quiz");
            }
          }}
          disabled={!userName.trim()}
          className={`w-full py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-2 transition-all ${
            userName.trim()
              ? "text-white bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 shadow-lg shadow-purple-300/30"
              : "text-muted-foreground bg-muted cursor-not-allowed"
          }`}
        >
          <Sparkles className="w-5 h-5" />
          Start Rating!
        </motion.button>

        <p className="text-xs text-muted-foreground/60 mt-4">
          5 quick questions · Completely anonymous
        </p>
      </motion.div>
    </div>
  );
}

export function FriendQuizScreen() {
  const {
    friendCurrentQuestion,
    friendAnswers,
    setFriendAnswer,
    nextFriendQuestion,
    prevFriendQuestion,
    setScreen,
    userName,
  } = useQuizStore();

  const question = friendQuestions[friendCurrentQuestion];
  const progress = ((friendCurrentQuestion + 1) / friendQuestions.length) * 100;
  const selectedAnswer = friendAnswers[question.id];
  const isLastQuestion = friendCurrentQuestion === friendQuestions.length - 1;

  const handleSelect = (optionId: string) => {
    setFriendAnswer(question.id, optionId);
    setTimeout(() => {
      if (friendCurrentQuestion < friendQuestions.length - 1) {
        nextFriendQuestion();
      }
    }, 400);
  };

  const handleNext = () => {
    if (selectedAnswer) {
      if (isLastQuestion) {
        setScreen("friend-result");
      } else {
        nextFriendQuestion();
      }
    }
  };

  const handleBack = () => {
    if (friendCurrentQuestion > 0) {
      prevFriendQuestion();
    } else {
      setScreen("friend-intro");
    }
  };

  return (
    <div className="flex flex-col min-h-[80vh] px-4 py-6 max-w-lg mx-auto w-full">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <button
            onClick={handleBack}
            className="p-2 rounded-full hover:bg-cyan-100/50 transition-colors text-muted-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-medium text-muted-foreground">
            {friendCurrentQuestion + 1} of {friendQuestions.length}
          </span>
          <div className="w-9" />
        </div>
        <div className="w-full h-2 bg-cyan-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 rounded-full"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-6">
        <p className="text-sm text-purple-500 font-medium">
          Rating {userName}...
        </p>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col justify-center">
        <motion.div
          key={friendCurrentQuestion}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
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

          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === option.id;
              return (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08, duration: 0.3 }}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSelect(option.id)}
                  className={`w-full p-4 rounded-2xl text-left flex items-center gap-3 transition-all duration-200 border-2 ${
                    isSelected
                      ? "bg-gradient-to-r from-cyan-100 via-purple-100 to-pink-100 border-purple-300 shadow-md shadow-purple-200/30"
                      : "bg-white border-transparent hover:border-cyan-200 hover:bg-cyan-50/50 hover:shadow-sm"
                  }`}
                >
                  <span
                    className={`text-2xl flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected ? "bg-white/60 shadow-sm" : "bg-muted/50"
                    }`}
                  >
                    {option.emoji}
                  </span>
                  <span
                    className={`text-sm sm:text-base font-medium ${
                      isSelected ? "text-purple-800" : "text-foreground/80"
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
      </div>

      {/* Next button */}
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
            className="w-full py-4 rounded-2xl font-semibold text-lg text-white bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 shadow-lg shadow-purple-300/30 flex items-center justify-center gap-2"
          >
            See Comparison 📊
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
            className="p-3 rounded-full bg-gradient-to-r from-cyan-300 to-purple-300 text-white shadow-md"
          >
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
