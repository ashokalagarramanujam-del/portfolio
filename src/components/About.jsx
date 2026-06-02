import React from 'react'
import { motion } from 'framer-motion'
import { Award, Code, Smile, Zap } from 'lucide-react'

const stats = [
  {
    icon: Award,
    value: '5+',
    label: 'Years of Experience',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
  },
  {
    icon: Code,
    value: '30+',
    label: 'Projects Delivered',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Smile,
    value: '99%',
    label: 'Client Satisfaction',
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
  {
    icon: Zap,
    value: '10k+',
    label: 'Hours Coding',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-24 theme-transition bg-white dark:bg-[#0E1220] relative overflow-hidden"
    >
      {/* Small design circle background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 dark:bg-blue-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            01. Background
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-blue-500 mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Biography Column */}
          <div className="lg:col-span-6 space-y-6 text-slate-650 dark:text-slate-300">
            <h3 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-white font-display">
              Bridging the gap between aesthetic design and functional engineering.
            </h3>
            
            <p className="leading-relaxed">
              I am a developer who believes coding is a craft. Over the past five years, I have built web layouts that focus on visual flow, responsiveness, and premium micro-interactions. My goal is to make sure every application I deploy delivers a memorable user experience.
            </p>
            
            <p className="leading-relaxed">
              My technical journey began with creating custom web applications for creative studios. Today, I build full-stack interfaces, dashboard consoles, and real-time platforms. I collaborate closely with designers, product leads, and users to turn conceptual ideas into refined, production-grade solutions.
            </p>

            <blockquote className="border-l-4 border-indigo-500 pl-4 py-1.5 italic text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/40 rounded-r-lg">
              "Simple is good. Simple and beautiful is premium."
            </blockquote>
          </div>

          {/* Stats Cards Column */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl theme-transition bg-slate-50 dark:bg-[#161B30] border border-slate-200/60 dark:border-slate-800/60 shadow-sm hover:shadow-md hover:border-indigo-500/20 dark:hover:border-indigo-400/20 group relative overflow-hidden"
                >
                  {/* Hover Accent Glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-550/5 to-blue-550/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Value */}
                  <h4 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-display mb-1">
                    {stat.value}
                  </h4>

                  {/* Label */}
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </motion.div>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}
