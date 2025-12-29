"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Briefcase,
  Award,
  Users,
  Code,
} from "lucide-react";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowWidth, setWindowWidth] = useState(1200);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 100,
        y: (e.clientY / window.innerHeight - 0.5) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const updateWidth = () => setWindowWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Responsive circle size
  const circleSize =
    windowWidth < 640
      ? 200
      : windowWidth < 768
      ? 250
      : windowWidth < 1024
      ? 300
      : 400;
  const badgeRadius = circleSize * 0.6;

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-cyan-50 to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-16 sm:pt-20 lg:pt-24">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating gradient orbs */}
        <motion.div
          className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 sm:w-64 h-48 sm:h-64 bg-sky-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-60 sm:w-80 h-60 sm:h-80 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-sky-200 dark:border-sky-800 text-[10px] sm:text-xs md:text-sm font-semibold text-sky-700 dark:text-sky-300 mb-3 sm:mb-4 md:mb-6"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Code className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4" />
              </motion.div>
              <span>Available for new projects</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight"
            >
              <span className="block text-slate-900 dark:text-white mb-0.5 sm:mb-1">
                I&apos;m <span className="gradient-text">Jaffer Ali</span>
              </span>
              <span className="block text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold text-slate-600 dark:text-slate-400">
                Full-Stack Developer
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-5 sm:mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0"
            >
              Building modern web applications with Next.js, React, and
              TypeScript. Creating scalable solutions that deliver exceptional
              user experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 md:gap-4 justify-center lg:justify-start mb-6 sm:mb-8 md:mb-10"
            >
              <Button
                size="md"
                asChild
                className="w-full sm:w-auto text-sm sm:text-base"
              >
                <Link href="/portfolio">
                  <Briefcase className="mr-1.5 sm:mr-2 w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                  View My Work
                  <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                </Link>
              </Button>
              <Button
                size="md"
                variant="outline"
                asChild
                className="w-full sm:w-auto text-sm sm:text-base"
              >
                <Link href="/contact">
                  <Mail className="mr-1.5 sm:mr-2 w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                  Get In Touch
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-5 sm:mb-6 md:mb-8"
            >
              {[
                { icon: Briefcase, number: "50+", label: "Projects" },
                { icon: Award, number: "6+", label: "Years" },
                { icon: Users, number: "30+", label: "Clients" },
              ].map(({ icon: Icon, number, label }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex p-1.5 sm:p-2 md:p-3 rounded-lg bg-white dark:bg-slate-800 border border-sky-200 dark:border-sky-800 mb-1 sm:mb-2">
                    <Icon className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-sky-600 dark:text-sky-400" />
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-0.5">
                    {number}
                  </div>
                  <div className="text-[10px] sm:text-xs md:text-sm text-slate-600 dark:text-slate-400 font-semibold">
                    {label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Big Moving Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative flex items-center justify-center h-[200px] sm:h-[280px] md:h-[350px] lg:h-[400px] xl:h-[500px] order-1 lg:order-2 mb-6 sm:mb-8 lg:mb-0"
          >
            {/* Main Big Circle */}
            <motion.div
              className="relative w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] md:w-[300px] md:h-[300px] lg:w-[360px] lg:h-[360px] xl:w-[400px] xl:h-[400px] rounded-full"
              animate={{
                x: [0, 20, -20, 0],
                y: [0, -30, 30, 0],
                rotate: [0, 360],
              }}
              transition={{
                x: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                y: {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
              style={{
                x: windowWidth > 1024 ? mousePosition.x * 0.5 : 0,
                y: windowWidth > 1024 ? mousePosition.y * 0.5 : 0,
              }}
            >
              {/* Outer gradient ring */}
              <div className="absolute inset-0 rounded-full gradient-primary opacity-20 blur-2xl" />

              {/* Main circle with gradient */}
              <div className="absolute inset-0 rounded-full gradient-primary shadow-2xl" />

              {/* Inner circle */}
              <div className="absolute inset-2 sm:inset-3 md:inset-4 lg:inset-6 xl:inset-8 rounded-full bg-white dark:bg-slate-900 border-2 sm:border-4 border-sky-200 dark:border-sky-800" />

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="text-center"
                >
                  <Code className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 text-sky-600 dark:text-cyan-400 mx-auto mb-1 sm:mb-2" />
                  <div className="text-[8px] sm:text-xs md:text-sm lg:text-base font-bold text-slate-700 dark:text-slate-300">
                    Developer
                  </div>
                </motion.div>
              </div>

              {/* Floating elements around the circle */}
              {[
                { text: "Next.js", angle: 0 },
                { text: "React", angle: 90 },
                { text: "TypeScript", angle: 180 },
                { text: "Node.js", angle: 270 },
              ].map(({ text, angle }, index) => {
                const radian = (angle * Math.PI) / 180;
                const radius = badgeRadius;
                const x = Math.cos(radian) * radius;
                const y = Math.sin(radian) * radius;

                return (
                  <motion.div
                    key={text}
                    className="absolute"
                    style={{
                      left: "50%",
                      top: "50%",
                      x:
                        x -
                        (windowWidth < 640 ? 20 : windowWidth < 768 ? 25 : 30),
                      y:
                        y -
                        (windowWidth < 640 ? 8 : windowWidth < 768 ? 10 : 15),
                    }}
                    animate={{
                      rotate: [0, -360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      rotate: {
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      scale: {
                        duration: 2 + index * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  >
                    <div className="px-2 py-1 sm:px-2.5 sm:py-1.5 md:px-3 md:py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-sky-200 dark:border-sky-800 shadow-lg">
                      <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-semibold text-sky-600 dark:text-cyan-400 whitespace-nowrap">
                        {text}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Secondary smaller circles */}
            <motion.div
              className="absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full bg-cyan-500/30 dark:bg-cyan-500/20 blur-xl"
              animate={{
                x: [0, 15, -15, 0],
                y: [0, -20, 20, 0],
                scale: [1, 1.2, 0.8, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 lg:w-28 lg:h-28 rounded-full bg-teal-500/30 dark:bg-teal-500/20 blur-xl"
              animate={{
                x: [0, -20, 20, 0],
                y: [0, 15, -15, 0],
                scale: [1, 1.3, 0.9, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
