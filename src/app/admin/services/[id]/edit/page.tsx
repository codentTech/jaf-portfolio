'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Plus, X } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import RichTextEditor from '@/components/ui/RichTextEditor';
import toast from 'react-hot-toast';

const iconOptions = ['Code', 'Zap', 'BarChart', 'ShoppingCart', 'TrendingUp', 'Database', 'Cloud', 'Smartphone', 'Globe', 'Shield'];

export default function EditServicePage() {
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const supabase = createClient();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    icon: 'Code',
    features: [] as string[],
    image: '',
    featured: false,
  });

  const [newFeature, setNewFeature] = useState('');

  useEffect(() => {
    checkAuth();
    fetchService();
  }, [id]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/admin/login');
      return;
    }
    setUser(user);
  };

  const fetchService = async () => {
    try {
      const response = await fetch(`/api/services/${id}`);
      const data = await response.json();

      if (response.ok && data.service) {
        const service = data.service;
        setFormData({
          title: service.title || '',
          description: service.description || '',
          content: service.content || '',
          icon: service.icon || 'Code',
          features: service.features || [],
          image: service.image || '',
          featured: service.featured || false,
        });
      } else {
        toast.error('Failed to load service');
      }
    } catch (error) {
      console.error('Error fetching service:', error);
      toast.error('Failed to load service');
    } finally {
      setLoading(false);
    }
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Service updated successfully!');
        router.push('/admin/services');
      } else {
        toast.error(data.error || 'Failed to update service');
      }
    } catch (error) {
      console.error('Error updating service:', error);
      toast.error('Failed to update service. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f23]">
        <div className="text-[#a0a0d0]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f23] pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-2 text-sm text-[#a0a0d0] hover:text-purple-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>

        <Card className="p-5 lg:p-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 gradient-text">Edit Service</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white focus:border-purple-500/50 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                Short Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                required
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                Content * (Rich Text)
              </label>
              <RichTextEditor
                value={formData.content}
                onChange={(value) => setFormData(prev => ({ ...prev, content: value }))}
                placeholder="Enter service content..."
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                Icon *
              </label>
              <select
                value={formData.icon}
                onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white focus:border-purple-500/50 focus:outline-none transition-colors"
              >
                {iconOptions.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                Features
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                  placeholder="Feature name"
                  className="flex-1 px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none transition-colors"
                />
                <Button type="button" size="sm" onClick={addFeature} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.features.map((feature, index) => (
                  <span key={index} className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0f0f23] border border-[#2a2a5e] rounded-md text-xs text-[#a0a0d0]">
                    {feature}
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5">
                Image URL
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="w-4 h-4 rounded border-[#2a2a5e] bg-[#1a1a3e] text-purple-500 focus:ring-purple-500"
              />
              <label htmlFor="featured" className="text-xs sm:text-sm font-medium text-white">
                Featured (show on homepage)
              </label>
            </div>

            <div className="flex gap-3">
              <Button type="submit" size="md" disabled={saving}>
                <Save className="w-4 h-4 mr-1.5" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button type="button" size="md" variant="outline" asChild>
                <Link href="/admin/services">Cancel</Link>
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

