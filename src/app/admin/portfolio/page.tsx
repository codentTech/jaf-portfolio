"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Edit, Trash2, LogOut, Eye } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmModal from "@/components/ui/ConfirmModal";
import AdminNav from "@/components/admin/AdminNav";
import { Project } from "@/types";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminPortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    project: Project | null;
  }>({
    isOpen: false,
    project: null,
  });
  const router = useRouter();
  const supabase = createClient();
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    checkAuth();
    fetchProjects();
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/admin/login");
        return;
      }
      setUser(user);
    } catch (error) {
      console.error("Auth error:", error);
      router.push("/admin/login");
    }
  }, [router, supabase]);

  const fetchProjects = useCallback(async (cacheBust = false) => {
    try {
      const url = cacheBust 
        ? `/api/projects?t=${Date.now()}`
        : "/api/projects";
      
      const response = await fetch(url, {
        headers: {
          'Cache-Control': 'no-cache',
        },
      });
      const data = await response.json();
      if (response.ok) {
        // Transform Supabase data to match Project interface
        const transformedProjects = (data.projects || []).map(
          (project: any) => {
            if (!project.id) {
              console.warn('Project missing ID:', project);
            }
            return {
              id: project.id,
              title: project.title,
              slug: project.slug,
              description: project.description,
              longDescription: project.long_description,
              image: project.image,
              images: project.images || [],
              video: project.video,
              techStack: project.tech_stack || [],
              liveUrl: project.live_url,
              githubUrl: project.github_url,
              problem: project.problem,
              solution: project.solution,
              result: project.result,
              featured: project.featured || false,
              createdAt: project.created_at,
            };
          }
        ).filter((project: Project) => project.id); // Filter out any projects without IDs
        setProjects(transformedProjects);
      } else {
        toast.error(data.error || "Failed to fetch projects");
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      toast.error("Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteClick = useCallback((project: Project) => {
    if (!project || !project.id) {
      console.error('Invalid project passed to handleDeleteClick:', project);
      toast.error('Invalid project data');
      return;
    }
    setDeleteModal({ isOpen: true, project });
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    // Capture project data immediately before modal can close
    const projectToDelete = deleteModal.project;
    
    if (!projectToDelete) {
      console.error('No project selected for deletion');
      toast.error('No project selected');
      setDeleteModal({ isOpen: false, project: null });
      return;
    }

    const projectId = projectToDelete.id;

    if (!projectId) {
      console.error('Project ID is missing:', projectToDelete);
      console.error('Full project object:', JSON.stringify(projectToDelete, null, 2));
      toast.error('Invalid project ID');
      setDeleteModal({ isOpen: false, project: null });
      return;
    }

    console.log('Deleting project with ID:', projectId);

    // Close modal immediately to prevent double-closing
    setDeleteModal({ isOpen: false, project: null });

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: "DELETE",
        headers: {
          'Cache-Control': 'no-cache',
        },
      });

      if (response.ok) {
        toast.success("Project deleted successfully");
        // Optimistically remove from state immediately
        setProjects((prev) => prev.filter((p) => p.id !== projectId));
        // Wait a bit for DB to commit, then refetch with cache busting
        setTimeout(() => {
          fetchProjects(true);
        }, 300);
      } else {
        const data = await response.json();
        console.error('Delete failed:', data);
        toast.error(data.error || "Failed to delete project");
      }
    } catch (error) {
      console.error("Error deleting project:", error);
      toast.error("Failed to delete project");
    }
  }, [deleteModal.project, fetchProjects]);

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    router.push("/admin/login");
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
                Portfolio Management
              </h1>
              <p className="text-body-sm text-[#a0a0d0]">
                Manage your portfolio projects
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              <Button size="sm" onClick={() => router.push("/admin/portfolio/new")}>
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <AdminNav />

          {/* Projects List */}
          {projects?.length === 0 ? (
            <Card className="p-8 sm:p-12 text-center">
              <p className="text-body text-[#a0a0d0] mb-6">
                No projects yet. Create your first project!
              </p>
              <Button size="sm" onClick={() => router.push("/admin/portfolio/new")}>
                <Plus className="w-4 h-4 mr-2" />
                Create First Project
              </Button>
            </Card>
          ) : (
            <div className="grid gap-4">
              {projects.map((project) => (
                <Card key={project.id} className="p-4 lg:p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-h4 font-semibold text-white">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <span className="px-2 py-1 text-body-xs font-medium rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-body-sm text-[#a0a0d0] mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-4 text-body-xs text-[#a0a0d0]">
                        <span>{formatDate(project.createdAt)}</span>
                        <span>•</span>
                        <span>
                          {project.techStack?.length || 0} technologies
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link
                          href={`/portfolio/${project.slug}`}
                          target="_blank"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/admin/portfolio/${project.id}/edit`)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteClick(project)}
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
        onClose={() => setDeleteModal({ isOpen: false, project: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteModal.project?.title || 'this project'}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </>
  );
}
