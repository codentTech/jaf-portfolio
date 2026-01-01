'use client';

import Image from 'next/image';
import { Star } from 'lucide-react';
import Card from '@/components/ui/Card';
import Section from '@/components/ui/Section';
import { testimonials } from '@/data/testimonials';

export default function TestimonialsSection() {
  return (
    <Section
      title="Client Testimonials"
      subtitle="What clients say about working with me"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-4 lg:p-5 h-full flex flex-col">
              {/* Stars Rating */}
              <div className="flex gap-1 mb-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-sm sm:text-base text-[#a0a0d0] mb-4 flex-grow leading-relaxed">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#2a2a5e]">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-purple-500/50"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-white mb-0.5">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#a0a0d0]">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
