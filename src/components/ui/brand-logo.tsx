"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { springSoft } from "@/lib/motion";

export function BrandLogo() {
  const pathname = usePathname();
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const isHomePage = pathname === "/";

  useEffect(() => {
    if (!isHomePage) return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroVisible(entry.isIntersecting);
    }, { threshold: 0.1 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHomePage]);

  const showTagline = isHomePage && isHeroVisible;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={springSoft}
      className="pointer-events-none fixed top-3 left-3 z-[100] sm:top-5 sm:left-5 lg:top-8 lg:left-8"
    >
      <Link
        href="/"
        className="pointer-events-auto block max-w-[min(72vw,16rem)] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <motion.div className="group flex items-center gap-2.5 sm:gap-3 md:gap-4" whileHover="hover">
          <div className="relative flex size-9 items-center justify-center sm:size-10 md:size-12">
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full text-primary/40 transition-colors duration-500 group-hover:text-primary"
            >
              <motion.path
                d="M 20 20 L 80 20 L 80 80 L 20 80 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray="4 4"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </svg>
            <div className="relative z-10 font-sans text-xl font-black tracking-tighter text-white transition-colors duration-500 group-hover:text-primary">
              <span className="relative">
                S
                <motion.span
                  className="absolute -right-1.5 -bottom-0.5 size-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <motion.p
              className="origin-left truncate font-sans text-lg font-black uppercase tracking-[-0.05em] leading-none text-white"
              variants={{ hover: { scale: 1.04, transition: springSoft } }}
            >
              Sneha <span className="italic text-primary">Uppula</span>
            </motion.p>
            <AnimatePresence>
              {showTagline && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 0.8, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="hidden overflow-hidden sm:flex sm:flex-col"
                >
                  <span className="mt-1 font-mono text-[8px] font-black uppercase tracking-[0.3em] text-primary">
                    AI_Software_Data
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
