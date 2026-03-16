"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function About() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-[calc(100vh-128px)]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <motion.div 
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="flex flex-col gap-4"
        >
          <motion.span variants={fadeUp} className="text-primary font-bold tracking-widest text-xs uppercase">Introduction</motion.span>
          <motion.h2 variants={fadeUp} className="text-5xl md:text-6xl font-black leading-tight">About Me</motion.h2>
          <motion.p variants={fadeUp} className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl">
            Front-End React Developer building modern web experiences with a focus on performance and accessibility.
          </motion.p>
        </motion.div>
      </section>

      {/* Split Content Layout */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Bio */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                alt="Workspace with laptop and code" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbz3WwrmiJsx_Bif7Iz_-byRnEAbjFidefpfd0fxqJ_GcJL6WK5Rppo9rWVxRIsOL3Ioa7ne6wHFbrKJqwgbDHWDTEXDjWTAKDheMYhGL17VDmINPI2C_8J1lGa4fp-zlbiE9crx32zS5MSzJI-fzbwqrUZrhoCS5fnZbu4GXsWKTNDjjqwBIFEr-5qukqYC5cmtK1gep5HEZDpiQe4CNDRs5LWGrRy3EDg6AxVKjoQ9UUQP8eD2Cn5akdY5SXMJjk8I_HQv6E9B_u"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold border-l-4 border-primary pl-4">Professional Background</h3>
              <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                <p>
                  I am a passionate Front-End Developer with over 5 years of experience specializing in the React ecosystem. My journey started with a curiosity for how things work on the web, which evolved into a career dedicated to crafting responsive, accessible, and high-performance user interfaces.
                </p>
                <p>
                  I thrive on solving complex UI challenges and turning design mockups into pixel-perfect reality. I&apos;ve worked with startups and established enterprises, helping them scale their front-end architecture and improve user retention through thoughtful interaction design.
                </p>
                <p>
                  My philosophy is simple: write clean, maintainable code that delivers a delightful user experience. Whether it&apos;s optimizing build tools or fine-tuning CSS transitions, I care about the details that make a product feel premium.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Skills & Tech Stack */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="bg-primary/5 dark:bg-primary/5 border border-primary/10 rounded-3xl p-8 lg:p-12 sticky top-32"
          >
            <motion.h3 variants={fadeUp} className="text-2xl font-bold mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">terminal</span>
              Technical Skills
            </motion.h3>
            <div className="space-y-10">
              {/* Core */}
              <motion.div variants={fadeUp}>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Core Technologies</h4>
                <div className="flex flex-wrap gap-3">
                  {['React', 'JavaScript (ES6+)', 'TypeScript', 'Next.js', 'Redux'].map((skill, i) => (
                    <span key={i} className={`px-4 py-2 ${i < 3 ? 'bg-primary text-background-dark' : 'bg-white dark:bg-slate-800 border-primary/20 border'} font-bold rounded-lg text-sm transition-transform hover:scale-105 cursor-pointer`}>{skill}</span>
                  ))}
                </div>
              </motion.div>
              {/* Styling */}
              <motion.div variants={fadeUp}>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Styling &amp; UI</h4>
                <div className="flex flex-wrap gap-3">
                  {['Tailwind CSS', 'Framer Motion', 'Sass', 'Styled Components', 'UI/UX Design'].map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-white dark:bg-slate-800 border border-primary/20 rounded-lg text-sm font-medium transition-transform hover:scale-105 cursor-pointer">{skill}</span>
                  ))}
                </div>
              </motion.div>
              {/* Tools */}
              <motion.div variants={fadeUp}>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Tools &amp; Others</h4>
                <div className="flex flex-wrap gap-3">
                  {['Git / GitHub', 'Webpack / Vite', 'Jest / RTL', 'GraphQL', 'Firebase'].map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-white dark:bg-slate-800 border border-primary/20 rounded-lg text-sm font-medium transition-transform hover:scale-105 cursor-pointer">{skill}</span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Quote/CTA */}
            <motion.div variants={fadeUp} className="mt-12 pt-8 border-t border-primary/10">
              <p className="italic text-slate-600 dark:text-slate-400 mb-6">&quot;Coding is not just about logic; it&apos;s about creating something that resonates with people.&quot;</p>
              <Link className="inline-flex items-center gap-2 text-primary font-bold group cursor-pointer" href="/projects">
                View My Projects
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Experience Timeline Style */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12">Experience</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { span: '2021 - Present', role: 'Senior Front-End Developer', company: 'TechFlow Solutions' },
            { span: '2019 - 2021', role: 'React Developer', company: 'CreativePixels Agency' },
            { span: '2018 - 2019', role: 'Junior Web Developer', company: 'StartupHub' }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 border border-primary/10 rounded-2xl hover:bg-primary/5 transition-colors cursor-pointer"
            >
              <span className="text-primary font-bold text-sm">{item.span}</span>
              <h4 className="text-xl font-bold mt-2">{item.role}</h4>
              <p className="text-slate-500 mt-1">{item.company}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
