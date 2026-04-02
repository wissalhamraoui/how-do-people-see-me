"use client";

import { useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Share2,
  RotateCcw,
  Users,
  Sparkles,
  Zap,
  MessageCircle,
  Eye,
  Heart,
} from "lucide-react";
import { toPng } from "html-to-image";
import { useQuizStore } from "./quiz-store";
import type { PersonalityResult } from "@/lib/quiz-data";

function ResultCardInner({
  result,
  userName,
}: {
  result: PersonalityResult;
  userName?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${result.gradient} p-6 sm:p-8 text-center`}
    >
      {/* Decorative elements */}
      <div className="absolute top-4 right-4 text-3xl opacity-30 rotate-12">
        ✨
      </div>
      <div className="absolute bottom-4 left-4 text-3xl opacity-30 -rotate-12">
        💫
      </div>
      <div className="absolute top-1/2 right-2 text-2xl opacity-20">
        🦋
      </div>

      {/* Badge */}
      <div className="inline-flex items-center gap-1.5 bg-white/50 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-medium text-purple-700 mb-4">
        <Sparkles className="w-3.5 h-3.5" />
        How Do People See Me?
      </div>

      {/* Personality Type */}
      <div className="mb-5">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-6xl mb-3"
        >
          {result.emoji}
        </motion.div>
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-900 mb-1">
          {result.name}
        </h2>
        {userName && (
          <p className="text-sm text-purple-700/70 font-medium">
            — {userName}&apos;s Result
          </p>
        )}
      </div>

      {/* Match percentage */}
      <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-sm rounded-2xl px-5 py-2.5 mb-5">
        <Heart className="w-5 h-5 text-pink-500" fill="currentColor" />
        <span className="text-lg font-bold text-purple-800">
          {result.matchPercent}% Match
        </span>
        <span className="text-xs text-purple-600/70">with your vibes</span>
      </div>

      {/* Details */}
      <div className="space-y-3 text-left">
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <Eye className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-600">
              Your Vibe
            </span>
          </div>
          <p className="text-sm text-purple-900 leading-relaxed">
            {result.vibe}
          </p>
        </div>

        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <MessageCircle className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-600">
              Texting Style
            </span>
          </div>
          <p className="text-sm text-purple-900 leading-relaxed">
            {result.textingStyle}
          </p>
        </div>

        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <Zap className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-600">
              Energy Level
            </span>
          </div>
          <p className="text-sm text-purple-900 leading-relaxed">
            {result.energyLevel}
          </p>
        </div>

        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <Heart className="w-4 h-4 text-pink-500" />
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-600">
              Hidden Trait
            </span>
          </div>
          <p className="text-sm text-purple-900 leading-relaxed">
            {result.hiddenTrait}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t border-white/30">
        <p className="text-xs text-purple-700/60 italic">
          &quot;{result.funFact}&quot;
        </p>
      </div>
    </div>
  );
}

export function ResultCard() {
  const {
    result,
    resetQuiz,
    setScreen,
    userName,
  } = useQuizStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = useCallback(async () => {
    if (!cardRef.current || isDownloading) return;
    setIsDownloading(true);

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        quality: 0.95,
      });
      const link = document.createElement("a");
      link.download = `how-people-see-me-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to download image:", err);
    } finally {
      setIsDownloading(false);
    }
  }, [isDownloading]);

  const handleShare = useCallback(async () => {
    const shareText = result
      ? `🔮 I got "${result.name}" ${result.emoji} in "How Do People See Me?" quiz!\n\n${result.vibe}\n\nTake the quiz and find YOUR vibe! ✨`
      : "Check out this fun personality quiz! ✨";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "How Do People See Me?",
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled sharing
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(shareText);
    }
  }, [result]);

  if (!result) return null;

  return (
    <div className="flex flex-col items-center min-h-[80vh] px-4 py-6 max-w-lg mx-auto w-full">
      {/* Confetti-like floating elements */}
      {[
        { emoji: "🌸", top: "5%", left: "10%", delay: 0 },
        { emoji: "💫", top: "10%", right: "15%", delay: 0.5 },
        { emoji: "🦋", bottom: "15%", left: "8%", delay: 1 },
        { emoji: "✨", bottom: "20%", right: "10%", delay: 0.3 },
        { emoji: "💖", top: "30%", right: "5%", delay: 0.7 },
      ].map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl opacity-30 pointer-events-none"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-5"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
          Your Result Is In! 🎉
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          This is how the world sees you...
        </p>
      </motion.div>

      {/* Result Card (this gets screenshotted) */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          delay: 0.2,
        }}
        className="w-full mb-6"
        id="result-card"
      >
        <ResultCardInner result={result} userName={userName || undefined} />
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full space-y-3"
      >
        {/* Primary actions row */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleShare}
            className="flex-1 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-pink-400 via-purple-400 to-amber-400 shadow-lg shadow-purple-300/30 flex items-center justify-center gap-2 text-sm"
          >
            <Share2 className="w-4 h-4" />
            Share Result
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex-1 py-3.5 rounded-2xl font-semibold text-purple-700 bg-purple-50 border-2 border-purple-200 flex items-center justify-center gap-2 text-sm hover:bg-purple-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            {isDownloading ? "Saving..." : "Save Image"}
          </motion.button>
        </div>

        {/* Secondary actions */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setScreen("friend-intro")}
            className="flex-1 py-3 rounded-xl font-medium text-muted-foreground bg-muted/50 flex items-center justify-center gap-2 text-sm hover:bg-muted transition-colors"
          >
            <Users className="w-4 h-4" />
            Friend Comparison
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetQuiz}
            className="flex-1 py-3 rounded-xl font-medium text-muted-foreground bg-muted/50 flex items-center justify-center gap-2 text-sm hover:bg-muted transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
