'use client'

import { motion } from 'framer-motion'
import Section from '@/components/ui/Section'
import Card from '@/components/ui/Card'
import { stats } from '@/data/about'

export default function AboutSection() {
  return (
    <Section
      title="About Me"
      subtitle="Passionate Full-Stack Developer with expertise in modern web technologies"
      className="bg-white dark:bg-slate-950"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              I&apos;m a Full-Stack Developer with over {stats.yearsExperience} years of experience building
              modern web applications. I specialize in Next.js, React, and TypeScript, creating
              scalable solutions that deliver exceptional user experiences.
            </p>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              My approach combines clean code architecture with performance optimization, ensuring
              that every project I work on is not only beautiful but also fast and maintainable.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                alt="Jaffer Ali"
                className="w-full h-auto"
                loading="eager"
                decoding="async"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-sky-500/20 via-transparent to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-sky-500/20 to-cyan-500/20 rounded-xl blur-2xl -z-10" />
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { label: 'Years Experience', value: `${stats.yearsExperience}+` },
            { label: 'Projects Completed', value: `${stats.projectsCompleted}+` },
            { label: 'Clients Served', value: `${stats.clientsServed}+` },
            { label: 'Awards Won', value: `${stats.awardsWon}+` },
          ].map(({ label, value }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center p-4 sm:p-6">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{value}</div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-semibold">{label}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
