"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="size-10 rounded-full bg-primary/10 animate-pulse border border-primary/20" />;
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="size-10 rounded-full flex items-center justify-center bg-background-light dark:bg-background-dark border border-primary/20 hover:bg-primary/10 hover:border-primary/50 transition-colors cursor-pointer"
      aria-label="Toggle Dark Mode"
      title="Toggle Dark Mode"
    >
      <span className="material-symbols-outlined text-xl text-slate-800 dark:text-slate-200 hover:text-primary transition-colors">
        {theme === "dark" ? "light_mode" : "dark_mode"}
      </span>
    </motion.button>
  );
}
