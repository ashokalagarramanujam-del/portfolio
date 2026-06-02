import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'

const experiences = [
  {
    role: 'Lead Frontend Engineer',
    company: 'Linear Labs',
    duration: 'Jan 2024 - Present',
    location: 'San Francisco, CA (Remote)',
    achievements: [
      'Architected and deployed a web dashboard managing cloud infrastructure nodes, using React and Vite.',
      'Improved client-side rendering load times by 40% through lazy-loading, selective rendering, and bundles tuning.',
      'Led a frontend pod of 4 engineers to design a centralized design system used across 3 distinct products.',
    ],
  },
  {
    role: 'Senior React Developer',
    company: 'PayFlow Fintech',
    duration: 'Mar 2022 - Dec 2023',
    location: 'New York, NY',
    achievements: [
      'Developed Stripe-integrated payment forms and dashboard consoles with deep focus on mobile styling and responsiveness.',
      'Optimized data state management using React Query, cutting duplicate network calls by 50% and improving offline capability.',
      'Refactored checkout components for web accessibility (WCAG 2.1 compliance), expanding user reach and conversion ratios.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'PixelPerfect Studio',
    duration: 'Jul 2020 - Feb 2022',
    location: 'London, UK (Hybrid)',
    achievements: [
      'Built custom headless CMS portfolios and high-performance branding sites for e-commerce and luxury lifestyle labels.',
      'Integrated backend microservices using Node.js, Express, and PostgreSQL, handling up to 10k concurrent sessions.',
      'Engineered interactive SVG animations and scrolling parallax elements that raised website engagement scores by 20%.',
    ],
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 theme-transition bg-white dark:bg-[#0E1220] relative overflow-hidden"
    >
      {/* Decorative Blur Circle */}
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-600/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            03. Career Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white">
            Experience
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-blue-500 mt-4 rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Trace Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800" />

          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0
            
            return (
              <div
                key={index}
                className="relative mb-12 md:mb-16 flex flex-col md:flex-row md:justify-between items-start md:items-center"
              >
                {/* Timeline Node Point */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-[7px] w-4 h-4 rounded-full bg-indigo-500 border-[3px] border-white dark:border-[#0E1220] shadow-md z-15" />

                {/* Left Side spacer/container for desktop */}
                <div className={`w-full md:w-[45%] ${isEven ? 'md:order-1' : 'md:order-3 md:text-right'} pl-10 md:pl-0`}>
                  {isEven ? (
                    /* Experience Details Card */
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="p-6 rounded-2xl bg-slate-50 dark:bg-[#161B30] border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500/20 dark:hover:border-indigo-400/20 hover:shadow-md transition-all duration-300 relative text-left"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-md mb-3 uppercase">
                        <Calendar className="w-3 h-3" />
                        {exp.duration}
                      </span>
                      <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <h4 className="text-sm font-semibold text-slate-500 dark:text-indigo-300 mt-0.5">
                        {exp.company}
                      </h4>
                      <p className="text-xs text-slate-400 dark:text-slate-450 flex items-center gap-1 mt-1 mb-4">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </p>
                      <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-350 list-disc list-outside pl-4">
                        {exp.achievements.map((ach, achIndex) => (
                          <li key={achIndex} className="leading-relaxed">
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : (
                    /* Spacer for desktop layout alignment */
                    <div className="hidden md:block" />
                  )}
                </div>

                {/* Right Side spacer/container for desktop */}
                <div className={`w-full md:w-[45%] ${isEven ? 'md:order-3' : 'md:order-1'} pl-10 md:pl-0`}>
                  {!isEven ? (
                    /* Experience Details Card */
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="p-6 rounded-2xl bg-slate-50 dark:bg-[#161B30] border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500/20 dark:hover:border-indigo-400/20 hover:shadow-md transition-all duration-300 relative text-left"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-md mb-3 uppercase">
                        <Calendar className="w-3 h-3" />
                        {exp.duration}
                      </span>
                      <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <h4 className="text-sm font-semibold text-slate-500 dark:text-indigo-300 mt-0.5">
                        {exp.company}
                      </h4>
                      <p className="text-xs text-slate-400 dark:text-slate-450 flex items-center gap-1 mt-1 mb-4">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </p>
                      <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-350 list-disc list-outside pl-4">
                        {exp.achievements.map((ach, achIndex) => (
                          <li key={achIndex} className="leading-relaxed">
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : (
                    /* Spacer for desktop layout alignment */
                    <div className="hidden md:block" />
                  )}
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
