"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useQuizStore } from "./quiz-store";
import {
  calculatePersonality,
  getVariatedResult,
} from "@/lib/quiz-data";

const analysisSteps = [
  { text: "Analyzing your vibes...", emoji: "🔍" },
  { text: "Consulting the oracle...", emoji: "🔮" },
  { text: "Reading your aura...", emoji: "✨" },
  { text: "Crunching the numbers...", emoji: "🧮" },
  { text: "Asking your friends...", emoji: "🤫" },
  { text: "Almost there...", emoji: "💫" },
];

export function AnalyzingScreen() {
  const { answers, setResult, setScreen } = useQuizStore();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Calculate result
    const personalityType = calculatePersonality(answers);
    const result = getVariatedResult(personalityType);

    // Show analysis steps
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= analysisSteps.length - 1) {
          clearInterval(stepInterval);
          // Set result and move to result screen
          setTimeout(() => {
            setResult(personalityType, result);
            setScreen("result");
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 500);

    return () => clearInterval(stepInterval);
  }, [answers, setResult, setScreen]);

  const step = analysisSteps[currentStep];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      {/* Animated orb */}
      <motion.div
        className="relative mb-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-pink-200 via-purple-200 to-amber-200 flex items-center justify-center">
          <motion.span
            className="text-6xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {step.emoji}
          </motion.span>
        </div>
        {/* Orbiting dots */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="absolute w-2.5 h-2.5 rounded-full bg-pink-300"
            style={{
              top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 6)}%`,
              left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 6)}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Text */}
      <motion.h2
        key={currentStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="text-xl sm:text-2xl font-semibold text-foreground/80 mb-4"
      >
        {step.text}
      </motion.h2>

      {/* Progress dots */}
      <div className="flex gap-2">
        {analysisSteps.map((_, index) => (
          <motion.div
            key={index}
            className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
              index <= currentStep
                ? "bg-purple-400"
                : "bg-purple-100"
            }`}
            animate={
              index === currentStep
                ? { scale: [1, 1.4, 1] }
                : {}
            }
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>
    </div>
  );
}
