import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Briefcase, ChevronRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  const handleScrollTo = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({
        top,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern dark:bg-grid-pattern-light theme-transition bg-slate-50 dark:bg-[#0B0F19]"
    >
      {/* Decorative Blob Gradients */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-205 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md text-[13px] font-semibold text-slate-800 dark:text-slate-350 self-start mb-6"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Freelance & Full-time Roles
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white leading-[1.1] mb-6"
          >
            Crafting Premium <br />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 bg-clip-text text-transparent dark:glow-text-indigo">
              Digital Experiences
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-xl mb-8 font-sans font-normal leading-relaxed"
          >
            Hi, I'm <strong className="font-semibold text-slate-900 dark:text-white">Alex Morgan</strong>. A creative engineer and UI/UX enthusiast specializing in developing high-performance, visually gorgeous web applications.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, 'projects')}
              className="px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-650 hover:to-blue-700 text-white rounded-xl font-medium shadow-lg shadow-indigo-550/20 hover:shadow-indigo-550/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-2 cursor-pointer text-sm md:text-base"
            >
              <span>View Projects</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="px-6 py-3.5 border border-slate-250 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-850/80 text-slate-800 dark:text-slate-200 rounded-xl font-medium backdrop-blur-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-2 cursor-pointer text-sm md:text-base"
            >
              <span>Contact Me</span>
              <Mail className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Social Strips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-6 text-slate-450 dark:text-slate-400"
          >
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:alex@morgan.com" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
            <div className="h-4 w-px bg-slate-350 dark:bg-slate-800" />
            <div className="text-[13px] font-medium tracking-wide flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Briefcase className="w-4 h-4 text-indigo-500" />
              <span>Lead Developer @ Linear Labs</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side Image Canvas */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-72 h-72 md:w-85 md:h-85 lg:w-90 lg:h-90 aspect-square group"
          >
            {/* Glowing Backdrop Frame */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-blue-500 opacity-60 blur-xl group-hover:opacity-85 transition-opacity duration-500 animate-pulse-slow" />
            
            {/* Spinning Border */}
            <div className="absolute inset-0 rounded-full border border-indigo-500/30 border-dashed animate-spin-slow pointer-events-none" style={{ animationDuration: '40s' }} />

            {/* Profile Mask Wrapper */}
            <div className="absolute inset-2 bg-[#0B0F19] rounded-full overflow-hidden border-[4px] border-slate-50 dark:border-slate-900 shadow-2xl relative">
              <img
                src="/profile.png"
                alt="Alex Morgan Portrait"
                className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>

      </div>

      {/* Floating Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => handleScrollTo(e, 'about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 text-xs text-slate-400 hover:text-indigo-500 transition-colors duration-300 cursor-pointer group"
      >
        <span className="font-medium tracking-widest uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-indigo-500 group-hover:text-indigo-400" />
        </motion.div>
      </a>
    </section>
  )
}
