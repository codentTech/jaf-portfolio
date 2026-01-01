"use client";

import Image from "next/image";
import {
  Award,
  GraduationCap,
  Code,
  Briefcase,
  Target,
  Users,
  TrendingUp,
  Globe,
} from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { skills, experience, stats } from "@/data/about";

const achievements = [
  { icon: Award, label: "Awards Won", value: `${stats.awardsWon}+` },
  { icon: Users, label: "Happy Clients", value: `${stats.clientsServed}+` },
  {
    icon: Briefcase,
    label: "Projects Completed",
    value: `${stats.projectsCompleted}+`,
  },
  {
    icon: TrendingUp,
    label: "Years Experience",
    value: `${stats.yearsExperience}+`,
  },
];

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University Name",
    period: "2015 - 2019",
    description: "Specialized in Software Engineering and Web Technologies",
  },
];

const certifications = [
  {
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    year: "2023",
  },
  { name: "Next.js Certified Developer", issuer: "Vercel", year: "2023" },
  { name: "React Advanced Patterns", issuer: "Frontend Masters", year: "2022" },
];

export default function AboutPage() {
  return (
    <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12 lg:mb-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative">
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden border border-[#2a2a5e] bg-[#1a1a3e]">
                <Image
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=800&fit=crop&q=80"
                  alt="Jaffer Ali"
                  fill
                  className="object-cover"
                  loading="eager"
                  priority
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm font-medium text-purple-400">
                <Code className="w-4 h-4" />
                <span>Full-Stack Developer</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white">
                <span className="gradient-text">Jaffer Ali</span>
              </h1>
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-[#a0a0d0] leading-relaxed">
                I&apos;m a Full-Stack Developer with over{" "}
                {stats.yearsExperience} years of experience building modern web
                applications. I specialize in Next.js, React, and TypeScript,
                creating scalable solutions that deliver exceptional user
                experiences.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-[#a0a0d0] leading-relaxed">
                My approach combines clean code architecture with performance
                optimization, ensuring that every project I work on is not only
                beautiful but also fast and maintainable.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Next.js",
                  "React",
                  "TypeScript",
                  "Node.js",
                  "PostgreSQL",
                  "MongoDB",
                  "AWS",
                  "Docker",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-md bg-[#1a1a3e] border border-[#2a2a5e] text-xs sm:text-sm text-[#a0a0d0] hover:text-purple-400 hover:border-purple-500/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <Section title="Achievements" subtitle="Key milestones in my career">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-12 lg:mb-16">
          {achievements.map(({ icon: Icon, label, value }) => (
            <Card key={label} className="p-4 lg:p-5 text-center group">
              <div className="inline-flex p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 mb-3">
                <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-purple-400" />
              </div>
              <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold gradient-text mb-1 lg:mb-2">
                {value}
              </div>
              <div className="text-xs sm:text-sm lg:text-base xl:text-lg text-[#a0a0d0]">
                {label}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Skills */}
      {/* <Section
        title="Technical Skills"
        subtitle="Technologies I work with"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-12 lg:mb-16">
            {Object.entries(skills).map(([category, categorySkills]) => (
              <Card key={category} className="p-4 lg:p-5">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-3 lg:mb-4 capitalize flex items-center gap-2">
                  <Code className="w-4 h-4 text-purple-400" />
                  {category}
                </h3>
                <div className="space-y-2.5">
                  {categorySkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-xs sm:text-sm font-medium text-[#a0a0d0]">{skill.name}</span>
                        <span className="text-xs sm:text-sm text-[#a0a0d0]">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-[#1a1a1a] rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 transition-all duration-500"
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
      </Section> */}

      {/* Experience */}
      {/* <Section
        title="Work Experience"
        subtitle="My professional journey"
      >
        <div className="max-w-5xl mx-auto">
          <div className="space-y-4 lg:space-y-6">
            {experience.map((exp, index) => (
              <Card key={index} className="p-4 lg:p-6 group">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 lg:mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                        <Briefcase className="w-4 h-4 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm sm:text-base text-purple-400 font-medium">{exp.company}</p>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-[#a0a0d0] mt-2 sm:mt-0">{exp.period}</span>
                </div>
                <ul className="space-y-1.5 mb-3 lg:mb-4 ml-11">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#a0a0d0]">
                      <div className="w-1 h-1 rounded-full bg-purple-500 mt-1.5 flex-shrink-0" />
                      {desc}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 ml-11">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs bg-purple-500/10 text-purple-400 font-medium border border-purple-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section> */}

      {/* Education */}
      {education.length > 0 && (
        <Section title="Education" subtitle="Academic background">
          <div className="max-w-5xl mx-auto">
            <div className="space-y-4 lg:space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="p-4 lg:p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <GraduationCap className="w-5 h-5 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-white mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-sm sm:text-base text-purple-400 font-medium mb-2">
                        {edu.institution}
                      </p>
                      <p className="text-xs sm:text-sm text-[#a0a0d0] mb-2">
                        {edu.period}
                      </p>
                      <p className="text-xs sm:text-sm text-[#a0a0d0]">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <Section
          title="Certifications"
          subtitle="Professional certifications and achievements"
        >
          <div className="max-w-5xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {certifications.map((cert, index) => (
                <Card key={index} className="p-4 lg:p-5">
                  <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 mb-3 inline-block">
                    <Award className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-1">
                    {cert.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-400 mb-1">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-[#a0a0d0]">{cert.year}</p>
                </Card>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Values & Approach */}
      <Section title="My Approach" subtitle="What drives my work">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {[
              {
                icon: Target,
                title: "Goal-Oriented",
                description:
                  "Every project starts with clear objectives and measurable outcomes.",
              },
              {
                icon: Code,
                title: "Clean Code",
                description:
                  "Writing maintainable, scalable code that stands the test of time.",
              },
              {
                icon: Users,
                title: "User-Centric",
                description:
                  "Putting users first in every design and development decision.",
              },
              {
                icon: TrendingUp,
                title: "Performance",
                description:
                  "Optimizing for speed, efficiency, and Core Web Vitals.",
              },
              {
                icon: Globe,
                title: "Accessibility",
                description:
                  "Building inclusive experiences accessible to everyone.",
              },
              {
                icon: Award,
                title: "Quality",
                description:
                  "Delivering excellence in every line of code and pixel.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <Card key={title} className="p-4 lg:p-5">
                <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 mb-3 inline-block">
                  <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a0a0d0] leading-relaxed">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
