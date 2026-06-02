import React from 'react'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="py-12 theme-transition bg-slate-50 dark:bg-[#0B0F19] border-t border-slate-205 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side Logo & Copy */}
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left text-sm text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 font-display font-bold text-slate-900 dark:text-white">
            <span className="w-6 h-6 rounded-md bg-gradient-to-tr from-indigo-500 to-blue-600 flex items-center justify-center text-white text-xs">A</span>
            <span>Morgan.</span>
          </div>
          <span className="hidden md:inline h-4 w-px bg-slate-200 dark:bg-slate-800" />
          <p>© {new Date().getFullYear()} Alex Morgan. All rights reserved.</p>
        </div>

        {/* Right Side Built By Citations & Action */}
        <div className="flex items-center gap-6">
          <p className="text-xs text-slate-400 dark:text-slate-450">
            Designed & Built with <span className="text-rose-500 animate-pulse">❤️</span> by Alex
          </p>
          
          {/* Scroll to Top button */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-600 text-slate-700 dark:text-slate-350 transition-all duration-300 cursor-pointer shadow-sm"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  )
}
