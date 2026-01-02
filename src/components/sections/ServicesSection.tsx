'use client';

import { useEffect, useState } from 'react';
import { Code, Zap, BarChart, ShoppingCart, TrendingUp, Database, Cloud, Smartphone, Globe, Shield } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { Service } from '@/types';

const iconMap: Record<string, any> = {
  Code,
  Zap,
  BarChart,
  ShoppingCart,
  TrendingUp,
  Database,
  Cloud,
  Smartphone,
  Globe,
  Shield,
};

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch('/api/services', {
        cache: 'no-store',
        next: { revalidate: 0 }
      });
      const data = await response.json();
      if (response.ok) {
        // Get featured services or limit to 6
        const featuredServices = (data.services || []).filter((s: Service) => s.featured).slice(0, 6);
        setServices(featuredServices.length > 0 ? featuredServices : (data.services || []).slice(0, 6));
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || services.length === 0) {
    return null;
  }

  return (
    <Section
      title="Services"
      subtitle="What I can help you build"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || Code;
          return (
            <Card key={service.id} className="p-4 sm:p-5 lg:p-6 group">
              <div className="inline-flex p-2 sm:p-2.5 lg:p-3 rounded-md bg-purple-500/10 border border-purple-500/20 mb-3 sm:mb-4">
                <Icon className="w-5 h-5 sm:w-6 lg:h-6 text-purple-400" />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-2 sm:mb-3 group-hover:text-purple-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-[#a0a0d0] mb-3 sm:mb-4 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-1.5">
                {service.features.slice(0, 3).map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-1.5 text-xs sm:text-sm text-[#a0a0d0]">
                    <div className="w-1 h-1 rounded-full bg-purple-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
