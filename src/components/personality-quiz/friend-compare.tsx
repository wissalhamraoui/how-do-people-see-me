"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, RotateCcw, Users, Sparkles } from "lucide-react";
import { useQuizStore } from "./quiz-store";
import { getTraitComparison, personalityResults } from "@/lib/quiz-data";
import type { TraitScore } from "@/lib/quiz-data";

function TraitBar({
  trait,
  selfLabel,
  friendLabel,
}: {
  trait: TraitScore;
  selfLabel: string;
  friendLabel: string;
}) {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-xl">{trait.emoji}</span>
        <span className="font-semibold text-sm text-purple-900">
          {trait.label}
        </span>
      </div>

      {/* Self bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{selfLabel}</span>
          <span className="font-medium">{trait.selfScore}/10</span>
        </div>
        <div className="w-full h-2.5 bg-purple-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${trait.selfScore * 10}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
          />
        </div>
      </div>

      {/* Friend bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{friendLabel}</span>
          <span className="font-medium">{trait.friendScore}/10</span>
        </div>
        <div className="w-full h-2.5 bg-cyan-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${trait.friendScore * 10}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
          />
        </div>
      </div>

      {/* Difference */}
      <div className="flex items-center justify-center gap-1.5 pt-1">
        <Sparkles className="w-3 h-3 text-amber-500" />
        <span className="text-xs text-muted-foreground">
          {Math.abs(trait.selfScore - trait.friendScore) === 0
            ? "Perfect match! You see eye to eye 👯"
            : trait.selfScore > trait.friendScore
            ? `${selfLabel} sees themselves as more ${trait.label.toLowerCase()} than friends think`
            : `Friends see ${selfLabel} as more ${trait.label.toLowerCase()} than they think`}
        </span>
      </div>
    </div>
  );
}

export function FriendResultScreen() {
  const {
    personalityType,
    friendAnswers,
    userName,
    setScreen,
    resetQuiz,
  } = useQuizStore();

  const comparison = useMemo(() => {
    if (!personalityType) return [];
    return getTraitComparison(personalityType, friendAnswers);
  }, [personalityType, friendAnswers]);

  const selfResult = personalityType
    ? personalityResults[personalityType]
    : null;

  const overallSimilarity = useMemo(() => {
    if (comparison.length === 0) return 0;
    const totalDiff = comparison.reduce(
      (acc, t) => acc + Math.abs(t.selfScore - t.friendScore),
      0
    );
    const maxDiff = comparison.length * 10;
    return Math.round(((maxDiff - totalDiff) / maxDiff) * 100);
  }, [comparison]);

  if (!selfResult) return null;

  return (
    <div className="flex flex-col min-h-[80vh] px-4 py-6 max-w-lg mx-auto w-full">
      {/* Back button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setScreen("result")}
        className="mb-4 p-2 rounded-full hover:bg-purple-100/50 transition-colors text-muted-foreground w-fit"
      >
        <ArrowLeft className="w-5 h-5" />
      </motion.button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-5xl mb-3"
        >
          📊
        </motion.div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Perception Comparison
        </h2>
        <p className="text-sm text-muted-foreground">
          How {userName} sees themselves vs. how their friend sees them
        </p>
      </motion.div>

      {/* Similarity score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-purple-100 via-pink-100 to-cyan-100 rounded-3xl p-6 text-center mb-6"
      >
        <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent mb-2">
          {overallSimilarity}%
        </div>
        <p className="text-sm text-muted-foreground font-medium">
          {overallSimilarity >= 80
            ? "Wow, you really know each other! 💕"
            : overallSimilarity >= 60
            ? "Pretty in tune with each other! 🤝"
            : "There are some fun surprises here! 🎭"}
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          Overall perception match
        </p>
      </motion.div>

      {/* Personality type badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 mb-6 text-center border border-purple-100"
      >
        <p className="text-xs text-muted-foreground mb-1">{userName}&apos;s self-identified type:</p>
        <p className="text-lg font-bold text-purple-700">
          {selfResult.emoji} {selfResult.name}
        </p>
      </motion.div>

      {/* Trait comparison bars */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-3 mb-6"
      >
        <div className="flex items-center justify-between px-1 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
            <span className="text-xs text-muted-foreground font-medium">{userName}&apos;s view</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400" />
            <span className="text-xs text-muted-foreground font-medium">Friend&apos;s view</span>
          </div>
        </div>

        {comparison.map((trait, index) => (
          <motion.div
            key={trait.trait}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <TraitBar
              trait={trait}
              selfLabel={userName}
              friendLabel="Friend"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="space-y-3 mt-auto pb-4"
      >
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setScreen("friend-intro")}
            className="flex-1 py-3 rounded-xl font-medium text-cyan-700 bg-cyan-50 border-2 border-cyan-200 flex items-center justify-center gap-2 text-sm"
          >
            <Users className="w-4 h-4" />
            Rate Another Friend
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetQuiz}
            className="flex-1 py-3 rounded-xl font-medium text-muted-foreground bg-muted/50 flex items-center justify-center gap-2 text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Start Over
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
