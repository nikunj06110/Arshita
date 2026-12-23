"use client";

import { motion } from "motion/react";
import { useReducedMotionPref } from "@/components/ui/LenisProvider";

// A template re-mounts on every navigation, so each page eases in when a nav tab is clicked.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotionPref();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
