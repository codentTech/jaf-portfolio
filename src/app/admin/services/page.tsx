'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus, Edit, Trash2, LogOut, Eye } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ConfirmModal from '@/components/ui/ConfirmModal';
import AdminNav from '@/components/admin/AdminNav';
import { Service } from '@/types';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    service: Service | null;
  }>({
    isOpen: false,
    service: null,
  });
  const router = useRouter();
  const supabase = createClient();
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    checkAuth();
    fetchServices();
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push('/admin/login');
        return;
      }
      setUser(user);
    } catch (error) {
      console.error('Auth error:', error);
      router.push('/admin/login');
    }
  }, [router, supabase]);

  const fetchServices = useCallback(async (cacheBust = false) => {
    try {
      const url = cacheBust 
        ? `/api/services?t=${Date.now()}`
        : '/api/services';
      
      const response = await fetch(url, {
        headers: {
          'Cache-Control': 'no-cache',
        },
      });
      const data = await response.json();
      if (response.ok) {
        setServices(data.services || []);
      } else {
        toast.error(data.error || 'Failed to fetch services');
      }
    } catch (error) {
      console.error('Error fetching services:', error);
      toast.error('Failed to fetch services');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteClick = useCallback((service: Service) => {
    if (!service || !service.id) {
      console.error('Invalid service passed to handleDeleteClick:', service);
      toast.error('Invalid service data');
      return;
    }
    setDeleteModal({ isOpen: true, service });
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    const serviceToDelete = deleteModal.service;
    
    if (!serviceToDelete || !serviceToDelete.id) {
      console.error('No service selected for deletion');
      toast.error('No service selected');
      setDeleteModal({ isOpen: false, service: null });
      return;
    }

    const serviceId = serviceToDelete.id;

    // Close modal immediately to prevent double-closing
    setDeleteModal({ isOpen: false, service: null });

    try {
      const response = await fetch(`/api/services/${serviceId}`, {
        method: 'DELETE',
        headers: {
          'Cache-Control': 'no-cache',
        },
      });

      if (response.ok) {
        toast.success('Service deleted successfully');
        // Optimistically remove from state immediately
        setServices((prev) => prev.filter((s) => s.id !== serviceId));
        // Wait a bit for DB to commit, then refetch with cache busting
        setTimeout(() => {
          fetchServices(true);
        }, 300);
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to delete service');
      }
    } catch (error) {
      console.error('Error deleting service:', error);
      toast.error('Failed to delete service');
    }
  }, [deleteModal.service, fetchServices]);

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    toast.success('Logged out successfully');
    router.push('/admin/login');
  }, [supabase, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f23]">
        <div className="text-[#a0a0d0]">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-[#0f0f23] pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-h2 font-bold mb-2 gradient-text">
                Services Management
              </h1>
              <p className="text-body-sm text-[#a0a0d0]">
                Manage your services
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              <Button size="sm" onClick={() => router.push("/admin/services/new")}>
                <Plus className="w-4 h-4 mr-2" />
                New Service
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <AdminNav />

          {/* Services List */}
          {services?.length === 0 ? (
            <Card className="p-8 sm:p-12 text-center">
              <p className="text-body text-[#a0a0d0] mb-6">
                No services yet. Create your first service!
              </p>
              <Button size="sm" onClick={() => router.push("/admin/services/new")}>
                <Plus className="w-4 h-4 mr-2" />
                Create First Service
              </Button>
            </Card>
          ) : (
            <div className="grid gap-4">
              {services.map((service) => (
                <Card key={service.id} className="p-4 lg:p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-h4 font-semibold text-white">
                          {service.title}
                        </h3>
                        {service.featured && (
                          <span className="px-2 py-1 text-body-xs font-medium rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-body-sm text-[#a0a0d0] mb-3 line-clamp-2">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-4 text-body-xs text-[#a0a0d0]">
                        <span>{formatDate(service.createdAt)}</span>
                        <span>•</span>
                        <span>{service.features?.length || 0} features</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/services/${service.slug}`} target="_blank">
                          <Eye className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/admin/services/${service.id}/edit`)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteClick(service)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, service: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete Service"
        message={`Are you sure you want to delete "${deleteModal.service?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </>
  );
}

