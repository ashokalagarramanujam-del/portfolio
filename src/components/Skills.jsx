import React from 'react'
import { motion } from 'framer-motion'
import { Monitor, Server, Palette, Wrench } from 'lucide-react'

const skillGroups = [
  {
    category: 'Frontend',
    icon: Monitor,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'Tailwind CSS', level: 98 },
      { name: 'TypeScript', level: 85 },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express', level: 90 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'REST & GraphQL', level: 85 },
      { name: 'Firebase', level: 80 },
    ],
  },
  {
    category: 'UI/UX Design',
    icon: Palette,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    skills: [
      { name: 'Figma', level: 85 },
      { name: 'Responsive Design', level: 98 },
      { name: 'Wireframing', level: 90 },
      { name: 'Prototyping', level: 88 },
      { name: 'Design Systems', level: 85 },
    ],
  },
  {
    category: 'Tools & Workflows',
    icon: Wrench,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    skills: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'Docker', level: 75 },
      { name: 'Vite & Webpack', level: 90 },
      { name: 'CI/CD Pipelines', level: 78 },
      { name: 'SEO & Performance', level: 88 },
    ],
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 theme-transition bg-slate-50 dark:bg-[#0B0F19] relative overflow-hidden bg-dot-pattern dark:bg-dot-pattern-light"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            02. Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 dark:text-white">
            Skills & Technologies
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-blue-500 mt-4 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map((group, groupIndex) => {
            const Icon = group.icon
            return (
              <motion.div
                key={groupIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
                className="p-8 rounded-2xl theme-transition bg-white dark:bg-[#161B30] border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-md hover:border-indigo-500/10 dark:hover:border-indigo-400/10 group relative"
              >
                {/* Header inside category */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-xl ${group.bg} ${group.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                {/* Skills inside category */}
                <div className="space-y-6">
                  {group.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar Container */}
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        {/* Fill with scroll-triggered width animation */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skillIndex * 0.05 }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
