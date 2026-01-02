'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/jafferali', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/jafferali', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/jafferali', label: 'Twitter' },
  { icon: Mail, href: 'mailto:contact@jafferali.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f0f23] border-t border-[#2a2a5e] py-6 sm:py-8 lg:py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-xs sm:text-sm text-[#a0a0d0] text-center sm:text-left">
            © {new Date().getFullYear()} Jaffer Ali. All rights reserved.
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-11 rounded-lg bg-[#1a1a3e] border border-[#2a2a5e] flex items-center justify-center text-[#a0a0d0] hover:text-purple-400 hover:border-purple-500/50 transition-all"
                aria-label={label}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
