"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  duration?: number;
  filter?: boolean;
}

export function TextGenerateEffect({
  words,
  className,
  duration = 0.5,
  filter = false,
}: TextGenerateEffectProps) {
  const [displayedWords, setDisplayedWords] = useState<string[]>([]);
  const wordList = words.trim().split(/\s+/);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= wordList.length) {
        setDisplayedWords(wordList.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, duration * 1000);
    return () => clearInterval(interval);
  }, [words, duration]);

  return (
    <span className={cn("inline", className)}>
      {displayedWords.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, filter: filter ? "blur(8px)" : "none" }}
          animate={{ opacity: 1, filter: "none" }}
          transition={{ duration: 0.2 }}
          className="inline"
        >
          {word}{" "}
        </motion.span>
      ))}
    </span>
  );
}
