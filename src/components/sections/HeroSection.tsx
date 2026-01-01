'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Github, Linkedin, Twitter, Mail, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

const socialLinks = [
  { icon: Github, href: 'https://github.com/jafferali', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/jafferali', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/jafferali', label: 'Twitter' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#0f0f23] pt-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Content */}
          <div className="grid md:grid-cols-[1fr,320px] lg:grid-cols-[1fr,380px] gap-8 lg:gap-12 items-start mb-12">
            {/* Left - Text */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm font-medium text-purple-400 mb-6 lg:mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                Available for work
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-white mb-4 lg:mb-6 leading-tight">
                Full-Stack Developer
                <br />
                <span className="gradient-text">Building Modern Web</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-[#a0a0d0] mb-6 lg:mb-8 max-w-3xl leading-relaxed">
                I create exceptional digital experiences using Next.js, React, and TypeScript. 
                Specialized in building scalable, performant web applications.
              </p>

              <div className="flex flex-wrap gap-3 mb-6 lg:mb-8">
                <Button size="md" asChild>
                  <Link href="/portfolio">
                    View Work
                    <ArrowRight className="ml-1.5 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="md" variant="outline" asChild>
                  <Link href="/contact">
                    <Mail className="mr-1.5 w-4 h-4" />
                    Contact
                  </Link>
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#1a1a3e] border border-[#2a2a5e] flex items-center justify-center text-[#a0a0d0] hover:text-purple-400 hover:border-purple-500/50 transition-all"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative">
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-[#2a2a5e] bg-[#1a1a3e] shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=800&fit=crop&q=80"
                  alt="Jaffer Ali"
                  fill
                  className="object-cover"
                  priority
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f23]/80 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6">
            {[
              { label: 'Projects', value: '50+' },
              { label: 'Experience', value: '5+ Years' },
              { label: 'Clients', value: '30+' },
              { label: 'Technologies', value: '20+' },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="p-4 lg:p-5 rounded-xl bg-[#1a1a3e]/80 backdrop-blur-sm border border-[#2a2a5e] hover:border-purple-500/50 transition-all"
              >
                <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold gradient-text mb-1">{value}</div>
                <div className="text-xs sm:text-sm lg:text-base xl:text-lg text-[#a0a0d0]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
