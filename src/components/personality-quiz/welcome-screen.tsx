"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { useQuizStore } from "./quiz-store";

export function WelcomeScreen() {
  const setScreen = useQuizStore((s) => s.setScreen);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-8">
      {/* Floating decorations */}
      <motion.div
        className="absolute top-12 left-8 text-4xl opacity-40"
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        🌸
      </motion.div>
      <motion.div
        className="absolute top-24 right-12 text-3xl opacity-40"
        animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        ✨
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-12 text-3xl opacity-40"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        🦋
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-8 text-4xl opacity-40"
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        🌙
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-4 text-2xl opacity-30"
        animate={{ y: [0, -6, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        💫
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center text-center max-w-md"
      >
        {/* Logo / Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
          className="relative mb-6"
        >
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-pink-200 via-purple-200 to-amber-200 flex items-center justify-center shadow-lg shadow-pink-200/30">
            <motion.span
              className="text-6xl"
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              🔮
            </motion.span>
          </div>
          <motion.div
            className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-pink-200 flex items-center justify-center"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-amber-700" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500 bg-clip-text text-transparent"
        >
          How Do People
          <br />
          See Me?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-muted-foreground text-base sm:text-lg mb-2 max-w-sm"
        >
          Discover your vibe, texting style, and the personality you give off.
          Get your shareable result card! ✨
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-sm text-muted-foreground/70 mb-8"
        >
          8 quick questions · Takes 1 minute
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setScreen("quiz")}
          className="relative px-10 py-4 rounded-2xl font-semibold text-lg text-white bg-gradient-to-r from-pink-400 via-purple-400 to-amber-400 shadow-lg shadow-purple-300/30 hover:shadow-xl hover:shadow-purple-300/40 transition-shadow"
        >
          <span className="flex items-center gap-2">
            <Heart className="w-5 h-5" fill="currentColor" />
            Find Out My Vibe
          </span>
        </motion.button>

        {/* Secondary action */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={() => setScreen("friend-intro")}
          className="mt-4 px-6 py-2 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
        >
          Rate a friend instead →
        </motion.button>
      </motion.div>
    </div>
  );
}
