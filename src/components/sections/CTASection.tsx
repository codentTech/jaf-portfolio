"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <Section className="bg-black py-3">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-6 sm:mb-8">
          Ready to Start Your Next Project?
        </h2>
        <p className="text-xl text-white/90 mb-10 sm:mb-12 max-w-2xl mx-auto">
          Let&apos;s discuss how I can help bring your ideas to life with modern
          web technologies.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">
              <Mail className="mr-2 w-5 h-5" />
              Get In Touch
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-white text-white hover:bg-white/10"
          >
            <Link href="/portfolio">View Portfolio</Link>
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
