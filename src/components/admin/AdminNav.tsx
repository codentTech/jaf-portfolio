'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Briefcase, BookOpen, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    href: '/admin/portfolio',
    label: 'Portfolio',
    icon: Briefcase,
  },
  {
    href: '/admin/blog',
    label: 'Blog',
    icon: BookOpen,
  },
  {
    href: '/admin/services',
    label: 'Services',
    icon: Settings,
  },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <div className="flex gap-2 mb-6 pb-4 border-b border-[#2a2a5e]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname.startsWith(item.href);
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
              isActive
                ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                : 'text-[#a0a0d0] hover:text-white hover:bg-white/5 border border-transparent'
            )}
          >
            <Icon className="w-4 h-4" />
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

