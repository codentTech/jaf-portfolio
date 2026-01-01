'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Clock, MessageSquare, CheckCircle } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@jafferali.dev',
    href: 'mailto:hello@jafferali.dev',
    description: 'Send me an email anytime',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (234) 567-890',
    href: 'tel:+1234567890',
    description: 'Call me for urgent matters',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Available Worldwide',
    href: '#',
    description: 'Remote work available',
  },
];

const availability = {
  status: 'Available',
  responseTime: 'Within 24 hours',
  workingHours: 'Monday - Friday, 9 AM - 6 PM EST',
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Message sent successfully!');
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12 lg:mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-4 lg:mb-6">
            <span className="gradient-text">Get In Touch</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-[#a0a0d0] leading-relaxed mb-6 lg:mb-8 max-w-4xl mx-auto">
            Have a project in mind? Let&apos;s discuss how we can bring your ideas to life. 
            I&apos;m always open to new opportunities and collaborations.
          </p>
          
          {/* Availability Status */}
          <Card className="p-4 lg:p-5 inline-block mb-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-purple-500/30 animate-ping" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">{availability.status} for new projects</div>
                <div className="text-xs text-[#a0a0d0]">{availability.responseTime}</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mb-12 lg:mb-16">
            {/* Contact Methods */}
            <div className="lg:col-span-1 space-y-4">
              {contactMethods.map(({ icon: Icon, label, value, href, description }) => (
                <Card key={label} className="p-4 lg:p-5 group">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors">
                      <Icon className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs sm:text-sm font-medium text-white mb-1">{label}</h4>
                      {href !== '#' ? (
                        <a
                          href={href}
                          className="text-sm sm:text-base text-purple-400 hover:underline block mb-1"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base text-purple-400 mb-1">{value}</p>
                      )}
                      <p className="text-xs text-[#a0a0d0]">{description}</p>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Working Hours */}
              <Card className="p-4 lg:p-5">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <Clock className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-medium text-white mb-2">Working Hours</h4>
                    <p className="text-xs sm:text-sm text-[#a0a0d0] leading-relaxed">
                      {availability.workingHours}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-5 lg:p-6">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="inline-flex p-4 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
                      <CheckCircle className="w-8 h-8 text-purple-400" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Message Sent!</h3>
                    <p className="text-sm text-[#a0a0d0]">
                      Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-4 lg:mb-6">
                      <MessageSquare className="w-5 h-5 text-purple-400" />
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white">Send a Message</h3>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                            Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none transition-colors"
                            placeholder="Your name"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                            Email *
                          </label>
                          <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none transition-colors"
                            placeholder="your.email@example.com"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="subject" className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                          Subject *
                        </label>
                        <input
                          type="text"
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none transition-colors"
                          placeholder="What's this about?"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={6}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none resize-none transition-colors"
                          placeholder="Tell me about your project..."
                          required
                        />
                      </div>
                      <Button 
                        type="submit" 
                        size="md" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>Sending...</>
                        ) : (
                          <>
                            <Send className="mr-1.5 w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </Card>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            <Card className="p-4 lg:p-5">
              <h4 className="text-sm font-semibold text-white mb-2">Response Time</h4>
              <p className="text-xs sm:text-sm text-[#a0a0d0]">
                I typically respond within 24 hours during business days.
              </p>
            </Card>
            <Card className="p-4 lg:p-5">
              <h4 className="text-sm font-semibold text-white mb-2">Project Types</h4>
              <p className="text-xs sm:text-sm text-[#a0a0d0]">
                Web applications, SaaS platforms, e-commerce, and custom solutions.
              </p>
            </Card>
            <Card className="p-4 lg:p-5">
              <h4 className="text-sm font-semibold text-white mb-2">Collaboration</h4>
              <p className="text-xs sm:text-sm text-[#a0a0d0]">
                Open to both short-term projects and long-term partnerships.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
