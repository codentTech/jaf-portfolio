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
      const response = await fetch('/api/services');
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
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || Code;
          return (
            <Card key={service.id} className="p-4 lg:p-5 group">
              <div className="inline-flex p-2.5 lg:p-3 rounded-md bg-purple-500/10 border border-purple-500/20 mb-3 lg:mb-4">
                <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-purple-400" />
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-semibold text-white mb-2 lg:mb-3 group-hover:text-purple-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm lg:text-base xl:text-lg 2xl:text-xl text-[#a0a0d0] leading-relaxed mb-3 lg:mb-4">
                {service.description}
              </p>
              <ul className="space-y-1.5">
                {service.features.slice(0, 3).map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-1.5 text-xs sm:text-sm lg:text-base xl:text-lg text-[#a0a0d0]">
                    <div className="w-1 h-1 rounded-full bg-purple-500" />
                    {feature}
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
