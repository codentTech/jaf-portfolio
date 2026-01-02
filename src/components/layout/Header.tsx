"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 border-b transition-all",
        isScrolled
          ? "bg-[#0f0f23]/95 backdrop-blur-xl border-[#2a2a5e]"
          : "bg-transparent border-transparent"
      )}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          <button
            onClick={() => router.push("/")}
            className="text-label font-bold gradient-text cursor-pointer"
          >
            JAFFER ALI
          </button>

          <div className="hidden md:flex items-center gap-1 h-full py-4">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                className={cn(
                  "px-3 sm:px-4 py-1.5 text-label-sm font-medium rounded-lg transition-colors h-full flex items-center cursor-pointer",
                  pathname === item.href
                    ? "text-purple-400 bg-purple-500/10 border border-purple-500/30"
                    : "text-[#a0a0d0] hover:text-white hover:bg-white/5"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-[#a0a0d0] hover:text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0f0f23]/95 backdrop-blur-xl border-t border-[#2a2a5e]">
          <div className="container mx-auto px-4 py-2 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  router.push(item.href);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "block w-full text-left px-3 py-2 text-label-sm font-medium rounded-lg cursor-pointer",
                  pathname === item.href
                    ? "text-purple-400 bg-purple-500/10 border border-purple-500/30"
                    : "text-[#a0a0d0] hover:text-white hover:bg-white/5"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
