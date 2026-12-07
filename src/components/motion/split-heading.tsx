"use client";

import { springSnappy } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";

export function SplitHeading({
  text,
  className,
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p";
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={false}
            animate={{ y: "0%", opacity: 1 }}
            transition={
              reduce
                ? { duration: 0 }
                : { ...springSnappy, delay: 0.08 + wordIndex * 0.08 }
            }
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
