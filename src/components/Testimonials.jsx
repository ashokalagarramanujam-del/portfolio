import React from 'react'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "Alex has an exceptional eye for detail. The console frontend they built for us is incredibly fast, responsive, and has a premium finish that our customers love.",
    name: 'Sarah Jenkins',
    role: 'CTO',
    company: 'Linear Labs',
    initials: 'SJ',
    color: 'from-pink-500 to-rose-500',
  },
  {
    quote: "Working with Alex was a game-changer. They took our complex payment integration designs and translated them into a production-ready application effortlessly.",
    name: 'Marcus Chen',
    role: 'Founder & CEO',
    company: 'PixelPerfect Studio',
    initials: 'MC',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    quote: "The design sensibility and performance focus Alex brings is rare. Our team productivity increased, and website engagement metrics rose by 20% after release.",
    name: 'Elena Rostova',
    role: 'VP of Product',
    company: 'PayFlow Fintech',
    initials: 'ER',
    color: 'from-amber-500 to-orange-500',
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 theme-transition bg-white dark:bg-[#0E1220] relative overflow-hidden"
    >
      {/* Decorative Blur Background Blob */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-500/5 dark:bg-purple-655/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            05. Endorsements
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white">
            Client Testimonials
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-blue-500 mt-4 rounded-full" />
        </div>

        {/* Testimonial Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-8 rounded-2xl theme-transition bg-slate-50 dark:bg-[#161B30] border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500/10 dark:hover:border-indigo-400/10 hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Quote Mark background */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-200 dark:text-slate-800 opacity-40" />

              <div className="relative z-10">
                {/* Paragraph */}
                <p className="text-slate-650 dark:text-slate-350 italic leading-relaxed text-[15px] mb-8 text-left">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Metadata */}
              <div className="flex items-center gap-4 border-t border-slate-200/50 dark:border-slate-800/40 pt-6">
                {/* Visual Initials Circle */}
                <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${test.color} flex items-center justify-center text-white text-[13px] font-bold shadow-md`}>
                  {test.initials}
                </div>
                
                <div className="text-left">
                  <h4 className="text-[15px] font-bold text-slate-900 dark:text-white">
                    {test.name}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-400 dark:text-indigo-300 uppercase tracking-wider">
                    {test.role}, <span className="opacity-80 font-medium">{test.company}</span>
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
