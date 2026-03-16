"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 overflow-hidden">
      {/* Hero Section */}
      <section className="py-20 md:py-32 flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex-1 text-center md:text-left space-y-8"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] md:text-xs font-bold uppercase tracking-wider mx-auto md:mx-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new projects
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
            Building <span className="text-primary">accessible</span>, performant web experiences.
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mx-auto md:mx-0">
            Front-End React Developer specializing in modern UI/UX and scalable web applications. I turn complex problems into elegant digital solutions.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center md:justify-start gap-4">
            <button className="bg-primary text-background-dark px-8 py-4 rounded-xl text-lg font-bold hover:shadow-[0_0_20px_rgba(13,242,235,0.3)] hover:-translate-y-1 transition-all cursor-pointer">
              View My Work
            </button>
            <button className="border border-primary/30 hover:bg-primary/5 px-8 py-4 rounded-xl text-lg font-bold hover:-translate-y-1 transition-all cursor-pointer">
              Let&apos;s Talk
            </button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative shrink-0 mt-8 md:mt-0"
        >
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
          <div className="relative size-64 md:size-96 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              alt="Developer Portrait" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuArc9esAiwW2dgdqxKQtQszYQzLy6_dyCfUKQSByhyawQhWbiAfWKsaGHlLSUYfTvd22MpnYKp6iAWjas4vmU2aXHAorowu0daZKJsyWMZm_7wo2EyDyj2wSGv2-Ll-BoKin4nCk91kaPX1HljUlECfK9kBYIb215cgzZqu0yT6-v1aQ708UFw0zOrGMNxzQfNSSzpmNwStAD_Mxyt7phPW9JlV93W4BJ5qrKxFWo_oaW8F1pCqMgHr8Cy4gBw33dR3tL6yLfmj75Eg"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute -bottom-4 -right-4 bg-background-light dark:bg-background-dark p-4 rounded-xl shadow-xl border border-primary/10 hover:shadow-primary/20 transition-all hover:-translate-y-1 cursor-default"
          >
            <div className="flex gap-2">
              <span className="material-symbols-outlined text-primary">terminal</span>
              <span className="font-mono text-sm font-bold">React.js Expert</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 border-t border-primary/10" id="projects">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center md:items-end justify-between mb-12 gap-6 text-center md:text-left"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-slate-600 dark:text-slate-400">Selected works that showcase my technical expertise and design eye.</p>
          </div>
          <Link className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group cursor-pointer" href="/projects">
            View Archive <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="group flex flex-col bg-white dark:bg-slate-900/50 rounded-2xl overflow-hidden border border-primary/5 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all hover:-translate-y-1 cursor-pointer"
          >
            <div className="aspect-video relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                alt="E-commerce Dashboard" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAel-H_l39SfoDfoA3gkNsJZUaU6AAvMnIv-z9xO8WZpIUV2JqhXXLlvvQ1Misu47syIhKko-WiLZhfBNoyMP2Q4Ay5VS6np4taQKjYZV0I21fPcF6nscC8H5ln8qIuxNL5Dt4QYmm6Pn3hW7uNwiCKvuuKS3lDp1_QpGeW3DCnKdZK0NxB9KWl4YpjDIDQ0wELblMMXMtWtz-LV2gHQWq63JnRxhO_4MEH7F51x1ZvM2LoFBPqcHjzpD9HaCOUyDQWSGfHE0lJPdKz"
              />
            </div>
            <div className="p-8 flex flex-col grow">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase">React</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase">Tailwind</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase">Framer</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">E-commerce Dashboard</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 grow">
                A high-performance React dashboard featuring real-time analytics, inventory management, and automated reporting. Optimized for performance and accessibility.
              </p>
              <div className="flex items-center justify-between mt-auto">
                <button className="bg-primary text-background-dark px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  View Project
                </button>
                <div className="flex gap-4 text-slate-400">
                  <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors hover:scale-110">link</span>
                  <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors hover:scale-110">code</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Project 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group flex flex-col bg-white dark:bg-slate-900/50 rounded-2xl overflow-hidden border border-primary/5 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all hover:-translate-y-1 cursor-pointer"
          >
            <div className="aspect-video relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                alt="Accessibility Auditor Tool" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCevEnT8UzS9iokhS5IvHVQ5c_gOT0xtIZ-Jvs2nU_QlXj0mW0uzE_UF4R1ycQlM5Zi4_Q8lEPLIk2-quPczgjnz-yAid3Wv0G7Ob80XXQFH9Hj5B1S5OoaNC3b_M2dbybbkEIb4djxGRZpLLLkHk4y4JCnpNNT4lugdcU0gMnA0IUHYqJGcQMuAlRT3V0t_WQ9r6XdUXO5BuSpMLcvghIIFycV0Ag_lFXX0me2VFiLGOQzowA--v01ra-LlrDOWk6crF2NiXKy-sQO"
              />
            </div>
            <div className="p-8 flex flex-col grow">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase">TypeScript</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase">Node.js</span>
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase">WCAG</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">Accessibility Auditor</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 grow">
                Automated tool designed to identify WCAG compliance issues in real-time. Built with a focus on developer experience and actionable insights.
              </p>
              <div className="flex items-center justify-between mt-auto">
                <button className="bg-primary text-background-dark px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  View Project
                </button>
                <div className="flex gap-4 text-slate-400">
                  <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors hover:scale-110">link</span>
                  <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors hover:scale-110">code</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter / Contact CTA */}
      <section className="py-20" id="contact">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-primary/5 rounded-4xl p-8 md:p-16 border border-primary/10 text-center space-y-8 hover:shadow-2xl hover:shadow-primary/10 transition-shadow"
        >
          <h2 className="text-4xl md:text-5xl font-black">Let&apos;s build something <span className="text-primary underline underline-offset-8">extraordinary</span>.</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Currently open for freelance opportunities and full-time roles.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link className="bg-primary text-background-dark px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:shadow-[0_0_20px_rgba(13,242,235,0.4)] transition-all cursor-pointer" href="mailto:hello@example.com">
              Get In Touch
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
