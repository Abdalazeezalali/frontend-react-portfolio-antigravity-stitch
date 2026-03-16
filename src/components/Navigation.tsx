"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

export default function Navigation() {
  return (
    <motion.nav 
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md"
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="size-8 bg-primary rounded flex items-center justify-center">
            <span className="material-symbols-outlined text-background-dark font-bold cursor-pointer">code</span>
          </div>
          <span className="text-xl font-bold tracking-tight cursor-pointer">DevPortfolio</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link className="text-sm font-medium hover:text-primary transition-colors cursor-pointer" href="/">Home</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors cursor-pointer" href="/about">About</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors cursor-pointer" href="/projects">Projects</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors cursor-pointer" href="/contact">Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button className="bg-primary text-background-dark px-5 py-2 rounded-lg text-sm font-bold hover:brightness-110 transition-all cursor-pointer">
            Resume
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
