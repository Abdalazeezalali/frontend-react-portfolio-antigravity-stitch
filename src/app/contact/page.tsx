"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div className="min-h-[calc(100vh-128px)] flex flex-col items-center py-12 px-6 overflow-hidden">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
        {/* Contact Info Column */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full">Available for work</span>
            <h1 className="text-5xl font-black leading-tight tracking-tight">
              Let&apos;s build something<br />
              <span className="text-primary">extraordinary</span> together.
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              I&apos;m currently looking for new opportunities and freelance projects. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
            </p>
          </div>
          
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-6 hover:shadow-xl hover:shadow-primary/10 transition-shadow">
            <div className="flex items-center gap-4 group">
              <div className="size-12 bg-primary rounded-lg flex items-center justify-center text-background-dark shadow-[0_0_20px_rgba(13,242,235,0.3)] group-hover:scale-110 transition-transform cursor-default">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div className="cursor-default">
                <p className="text-xs font-bold text-primary uppercase tracking-widest">Email Me</p>
                <p className="text-xl font-bold">hello@example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="size-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform cursor-default">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div className="cursor-default">
                <p className="text-xs font-bold text-primary uppercase tracking-widest">Location</p>
                <p className="text-lg font-medium">San Francisco, CA (Remote)</p>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Link className="size-10 border border-primary/20 rounded-full flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all hover:-translate-y-1 cursor-pointer" href="#">
              <span className="material-symbols-outlined text-xl">share</span>
            </Link>
            <Link className="size-10 border border-primary/20 rounded-full flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all hover:-translate-y-1 cursor-pointer" href="#">
              <span className="material-symbols-outlined text-xl">public</span>
            </Link>
          </div>
        </motion.div>

        {/* Form Column */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="bg-white dark:bg-background-dark/50 border border-primary/10 rounded-2xl p-8 shadow-xl"
        >
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1 cursor-pointer">Full Name</label>
              <input 
                className="w-full bg-background-light dark:bg-background-dark border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-text" 
                placeholder="John Doe" 
                type="text" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1 cursor-pointer">Email Address</label>
              <input 
                className="w-full bg-background-light dark:bg-background-dark border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-text" 
                placeholder="john@example.com" 
                type="email" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1 cursor-pointer">Message</label>
              <textarea 
                className="w-full bg-background-light dark:bg-background-dark border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none cursor-text" 
                placeholder="Tell me about your project..." 
                rows={5}
              />
            </div>
            <button 
              className="w-full bg-primary text-background-dark font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer" 
              type="button" 
            >
              <span>Send Message</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
            </button>
          </form>
        </motion.div>
      </div>
      
      {/* Map Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-screen h-80 relative overflow-hidden mt-12 grayscale hover:grayscale-0 transition-all duration-700 mx-[calc(-50vw+50%)] cursor-default"
      >
        <div className="absolute inset-0 bg-primary/10 z-10 pointer-events-none"></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          className="w-full h-full object-cover" 
          alt="Map showing San Francisco area" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9yAvwLOnAsw4BT-ca0H6t1MGj93VLRY1h82CGnrwUQO590LUxlyoxqrbNtOETwTem1F-iWAh_2tj38sAGt8AkTESwjIPduj-og0_TGNQfh8aoDgQbeFlpco40lDUaUxApa6L2qIb9oBUzDXCjUrDLtBJag9TeWnS2YEPgb9p97G-UiCU9cBRusupEYkHXTo2VUjc88Gh4O1i_y6PFQm58OPSfs4IKGWE6L2d29ae4GF06t4O7eGqxt2wCRI0mW0vFo8litUDQzVYJ" 
        />
      </motion.section>
    </div>
  );
}
