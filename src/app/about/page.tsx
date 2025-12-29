'use client'

import { motion } from 'framer-motion'
import Section from '@/components/ui/Section'
import Card from '@/components/ui/Card'
import { skills, experience, stats } from '@/data/about'

export default function AboutPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20">
      <Section
        title="About Me"
        subtitle="Passionate Full-Stack Developer with a focus on creating exceptional digital experiences"
        className="mb-16 sm:mb-20"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                alt="Jaffer Ali"
                className="w-full h-auto rounded-xl shadow-xl"
                loading="eager"
                decoding="async"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                I&apos;m a Full-Stack Developer with over {stats.yearsExperience} years of experience building
                modern web applications. I specialize in Next.js, React, and TypeScript, creating
                scalable solutions that deliver exceptional user experiences.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                My approach combines clean code architecture with performance optimization, ensuring
                that every project I work on is not only beautiful but also fast and maintainable.
              </p>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {[
              { label: 'Years Experience', value: `${stats.yearsExperience}+` },
              { label: 'Projects', value: `${stats.projectsCompleted}+` },
              { label: 'Clients', value: `${stats.clientsServed}+` },
              { label: 'Awards', value: `${stats.awardsWon}+` },
            ].map(({ label, value }) => (
              <Card key={label} className="text-center p-6">
                  <div className="text-4xl font-bold gradient-text mb-2">
                    {value}
                  </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 font-semibold">{label}</div>
              </Card>
            ))}
          </div>

          {/* Skills */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8">
              <span className="gradient-text">Skills</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(skills).map(([category, categorySkills]) => (
                <Card key={category} className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 capitalize">{category}</h3>
                  <div className="space-y-3">
                    {categorySkills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{skill.name}</span>
                          <span className="text-sm text-slate-500 dark:text-slate-400">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                          <div
                            className="h-2 rounded-full gradient-primary"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8">
              <span className="gradient-text">Experience</span>
            </h2>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <Card key={index} className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-lg text-sky-600 dark:text-cyan-400 font-semibold">{exp.company}</p>
                    </div>
                    <span className="text-sm text-slate-500 dark:text-slate-400 mt-2 sm:mt-0">{exp.period}</span>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {exp.description.map((desc, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 flex-shrink-0" />
                        {desc}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-lg bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-cyan-400 font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}
