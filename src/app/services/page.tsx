'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { Code, Zap, BarChart, ShoppingCart, TrendingUp, Database, Cloud, Smartphone, Globe, Shield } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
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

export default function ServicesPage() {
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
        setServices(data.services || []);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
        <Section
          title="Services"
          subtitle="Comprehensive web development solutions tailored to your needs"
        >
          <div className="text-center text-[#a0a0d0]">Loading services...</div>
        </Section>
      </div>
    );
  }

  return (
    <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
      <Section
        title="Services"
        subtitle="Comprehensive web development solutions tailored to your needs"
      >
        {services.length === 0 ? (
          <div className="text-center text-[#a0a0d0]">
            No services available at the moment.
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
              {services.map((service) => {
                const Icon = iconMap[service.icon] || Code;
                return (
                  <Card key={service.id} className="h-full p-4 lg:p-5 group">
                    <div className="inline-flex p-2.5 lg:p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 mb-3 lg:mb-4">
                      <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-purple-400" />
                    </div>
                    <h3 className="text-h4 font-semibold text-white mb-2 lg:mb-3 group-hover:text-purple-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-body-sm text-[#a0a0d0] mb-3 lg:mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-1.5">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-1.5 text-body-sm text-[#a0a0d0]">
                          <div className="w-1 h-1 rounded-full bg-purple-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </Card>
                );
              })}
            </div>
            <div className="text-center">
              <Button size="md" asChild>
                <a href="/contact">Get In Touch</a>
              </Button>
            </div>
          </>
        )}
      </Section>
    </div>
  );
}
