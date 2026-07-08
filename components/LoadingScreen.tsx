"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[120] grid place-items-center bg-obsidian"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
        >
          <div className="min-w-[280px] text-center">
            <div className="mx-auto mb-8 grid h-28 w-28 grid-cols-3 gap-1">
              {Array.from({ length: 9 }).map((_, index) => (
                <motion.span
                  key={index}
                  className="rounded-[3px] bg-gradient-to-br from-clay to-ember shadow-ember"
                  initial={{ opacity: 0, y: 24, rotate: -8 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: index * 0.055, duration: 0.45 }}
                />
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.42em] text-dust">Loading Kiln</p>
            <div className="mt-5 h-px overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-ember"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.15, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
