"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="border-t border-primary/10 bg-white/50 dark:bg-background-dark py-12"
    >
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <Link href="/" className="flex items-center gap-2 cursor-pointer group">
            <div className="size-6 bg-primary rounded-sm flex items-center justify-center">
              <span className="material-symbols-outlined text-background-dark text-xs font-bold group-hover:scale-110 transition-transform">code</span>
            </div>
            <span className="font-bold tracking-tight cursor-pointer">DevPortfolio</span>
          </Link>
          <p className="text-sm text-slate-500">© 2024 DevPortfolio. Built with React &amp; Tailwind.</p>
        </div>
        <div className="flex items-center gap-6 text-slate-500 dark:text-slate-400">
          <Link href="#" className="hover:text-primary transition-colors text-sm font-medium cursor-pointer">LinkedIn</Link>
          <Link href="#" className="hover:text-primary transition-colors text-sm font-medium cursor-pointer">GitHub</Link>
          <Link href="#" className="hover:text-primary transition-colors text-sm font-medium cursor-pointer">Twitter</Link>
          <Link href="#" className="hover:text-primary transition-colors text-sm font-medium cursor-pointer">Dribbble</Link>
        </div>
      </div>
    </motion.footer>
  );
}
