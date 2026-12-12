"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Smooth fade between pages (opacity only, so fixed-position children keep working). */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
