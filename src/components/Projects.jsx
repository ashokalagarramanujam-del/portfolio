import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, Code } from 'lucide-react'

const projects = [
  {
    title: 'SaaS Analytics Dashboard',
    description: 'A premium cloud-native dashboard providing real-time infrastructure insights, analytical graphs, and cluster load monitoring widgets.',
    tech: ['React', 'Vite', 'Tailwind v4', 'Framer Motion'],
    image: '/dashboard.png',
    github: 'https://github.com',
    live: 'https://example.com',
    type: 'image',
  },
  {
    title: 'Pulse E-commerce App',
    description: 'A luxury product storefront application featuring smooth slide transitions, glassmorphic layout widgets, and interactive cart modules.',
    tech: ['React Native', 'Tailwind', 'Shopify API', 'Redux'],
    github: 'https://github.com',
    live: 'https://example.com',
    type: 'css-app',
  },
  {
    title: 'Synthetix AI Engine',
    description: 'A futuristic conversational assistant console enabling visual LLM reasoning pipelines, floating workflow nodes, and glowing responses.',
    tech: ['Next.js', 'React Flow', 'OpenAI API', 'Tailwind v4'],
    github: 'https://github.com',
    live: 'https://example.com',
    type: 'css-ai',
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 theme-transition bg-slate-50 dark:bg-[#0B0F19] relative overflow-hidden bg-grid-pattern dark:bg-grid-pattern-light"
    >
      {/* Decorative Blob */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            04. Case Studies
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-blue-500 mt-4 rounded-full" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((proj, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-2xl theme-transition bg-white dark:bg-[#161B30] border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-500/20 dark:hover:border-indigo-400/20 flex flex-col h-full"
            >
              
              {/* Project Preview Area */}
              <div className="relative h-56 bg-slate-100 dark:bg-[#0F1424] overflow-hidden flex items-center justify-center border-b border-slate-200/50 dark:border-slate-800/50">
                {proj.type === 'image' && (
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                {proj.type === 'css-app' && (
                  /* Custom CSS luxury phone mockup */
                  <div className="w-full h-full bg-gradient-to-br from-[#1E1B4B] to-[#311042] flex items-center justify-center p-4 relative group-hover:scale-102 transition-transform duration-550">
                    <div className="absolute inset-0 bg-dot-pattern opacity-30" />
                    
                    {/* Simulated luxury glass frame */}
                    <div className="w-36 h-48 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl p-3 flex flex-col justify-between select-none transform rotate-3 group-hover:rotate-6 transition-all duration-300">
                      <div className="flex items-center justify-between text-[8px] text-slate-400">
                        <span>P U L S E</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      </div>
                      
                      {/* Interactive Watch Mockup Grid */}
                      <div className="space-y-1.5 my-auto">
                        <div className="w-full h-12 bg-white/5 rounded-lg border border-white/5 flex items-center justify-center overflow-hidden">
                          <div className="w-7 h-7 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] text-white">⌚</div>
                        </div>
                        <div className="h-2 w-10 bg-white/15 rounded" />
                        <div className="h-1.5 w-16 bg-white/10 rounded" />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold text-white">$1,299</span>
                        <div className="px-2 py-0.5 rounded bg-white text-slate-900 text-[6px] font-bold">Buy</div>
                      </div>
                    </div>
                  </div>
                )}

                {proj.type === 'css-ai' && (
                  /* Custom CSS Chat bot nodes layout */
                  <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center p-6 relative overflow-hidden group-hover:scale-102 transition-transform duration-550">
                    <div className="absolute inset-0 bg-grid-pattern opacity-25" />
                    
                    {/* Floating nodes with SVG connecting lines */}
                    <div className="absolute top-8 left-10 w-16 h-8 rounded border border-indigo-500/20 bg-indigo-950/40 backdrop-blur-md text-[6px] text-indigo-400 flex items-center justify-center">
                      Prompt Engine
                    </div>
                    <div className="absolute bottom-8 right-10 w-16 h-8 rounded border border-blue-500/20 bg-blue-950/40 backdrop-blur-md text-[6px] text-blue-400 flex items-center justify-center">
                      LLM Decoder
                    </div>
                    
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      <path d="M 90 60 Q 150 75 190 100" fill="none" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1.5" strokeDasharray="3" className="animate-pulse" />
                    </svg>

                    {/* Active reasoning panel */}
                    <div className="w-40 h-20 rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md p-3 flex flex-col justify-between shadow-xl">
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        <span className="text-[6px] text-indigo-300 font-bold uppercase tracking-wider">AI Thinking</span>
                      </div>
                      <div className="space-y-1 my-1">
                        <div className="h-1 bg-white/20 rounded w-full" />
                        <div className="h-1 bg-white/20 rounded w-11/12" />
                        <div className="h-1 bg-white/10 rounded w-3/4" />
                      </div>
                      <div className="text-[6px] text-slate-400 text-right">Reasoning: 92ms</div>
                    </div>
                  </div>
                )}

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-white/90 hover:bg-white text-slate-900 rounded-full hover:scale-110 active:scale-95 transition-all duration-300"
                    aria-label="View Source on GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-white/90 hover:bg-white text-slate-900 rounded-full hover:scale-110 active:scale-95 transition-all duration-300"
                    aria-label="View Live Project"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Project Metadata */}
              <div className="p-6 flex flex-col flex-grow text-left">
                <div className="flex items-center gap-2 mb-2">
                  <Code className="w-4 h-4 text-indigo-550 dark:text-indigo-400" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-450">Featured App</span>
                </div>
                
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors duration-300 mb-2">
                  {proj.title}
                </h3>
                
                <p className="text-sm leading-relaxed text-slate-550 dark:text-slate-350 mb-6 flex-grow">
                  {proj.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {proj.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-semibold text-slate-600 dark:text-indigo-355 bg-slate-100 dark:bg-indigo-950/30 border border-slate-200/50 dark:border-slate-800/40 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
