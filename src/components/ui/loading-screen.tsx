"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { springSoft } from "@/lib/motion";

export function LoadingScreen() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "fixed", inset: 0, zIndex: 10000 }}
          className="flex flex-col items-center justify-center bg-background font-mono"
        >
          <div className="relative flex flex-col items-center space-y-10">
            <div className="relative">
              <motion.h1
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={springSoft}
                className="select-none text-5xl font-bold tracking-[0.3em] text-glow md:text-7xl"
              >
                SNEHA
              </motion.h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, ease: "linear" }}
                className="absolute -bottom-3 left-0 h-px bg-primary shadow-[0_0_15px_var(--color-primary)]"
              />
            </div>
            <p className="animate-pulse text-xs uppercase tracking-[0.4em] text-primary">
              Booting AI · Software · Data
            </p>
          </div>
          <p className="absolute bottom-10 text-[8px] uppercase tracking-[0.6em] text-white/20">
            Establishing connection
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
