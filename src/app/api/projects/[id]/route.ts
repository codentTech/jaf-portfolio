import { NextRequest, NextResponse } from "next/server";
import { createApiClient } from "@/lib/supabase/api";
import { generateSlug } from "@/lib/utils";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// GET - Fetch single project
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createApiClient();

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", params.id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json(
      { project: data },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0',
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

// PUT - Update project
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      longDescription,
      image,
      images,
      video,
      techStack,
      liveUrl,
      githubUrl,
      problem,
      solution,
      result,
      featured,
    } = body;

    if (
      !title ||
      !description ||
      !longDescription ||
      !image ||
      !problem ||
      !solution ||
      !result
    ) {
      return NextResponse.json(
        {
          error:
            "Title, description, longDescription, image, problem, solution, and result are required",
        },
        { status: 400 }
      );
    }

    const supabase = createApiClient();

    // Get current project to check if title changed
    const { data: currentProject } = await supabase
      .from("projects")
      .select("title, slug")
      .eq("id", params.id)
      .single();

    // Auto-generate slug from title on server side
    let projectSlug = generateSlug(title);
    
    // Only update slug if title changed
    if (currentProject && currentProject.title !== title) {
      // Check if slug already exists for another project
      const { data: existing } = await supabase
        .from("projects")
        .select("id")
        .eq("slug", projectSlug)
        .neq("id", params.id)
        .single();

      if (existing) {
        // If slug exists, append a number
        let counter = 1;
        let newSlug = `${projectSlug}-${counter}`;
        while (true) {
          const { data: checkExisting } = await supabase
            .from("projects")
            .select("id")
            .eq("slug", newSlug)
            .neq("id", params.id)
            .single();
          
          if (!checkExisting) break;
          counter++;
          newSlug = `${projectSlug}-${counter}`;
        }
        projectSlug = newSlug;
      }
    } else {
      // Keep existing slug if title didn't change
      projectSlug = currentProject?.slug || generateSlug(title);
    }

    const updateData: any = {
      title,
      description,
      long_description: longDescription,
      image,
      video: video || null,
      tech_stack: techStack || [],
      live_url: liveUrl || null,
      github_url: githubUrl || null,
      problem,
      solution,
      result,
      featured: featured || false,
    };
    
    // Only include images if provided
    if (images !== undefined) {
      updateData.images = images || [];
    }

    // Only update slug if title changed
    if (currentProject && currentProject.title !== title) {
      updateData.slug = projectSlug;
    }

    const { data, error } = await supabase
      .from("projects")
      .update(updateData)
      .eq("id", params.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ project: data });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

// DELETE - Delete project
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createApiClient();

    // First, verify the project exists
    const { data: existingProject, error: fetchError } = await supabase
      .from("projects")
      .select("id")
      .eq("id", params.id)
      .single();

    if (fetchError || !existingProject) {
      console.error('Project not found:', params.id, fetchError);
      return NextResponse.json(
        { error: "Project not found" },
        {
          status: 404,
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
          },
        }
      );
    }

    // Delete the project
    const { data, error } = await supabase
      .from("projects")
      .delete()
      .eq("id", params.id)
      .select();

    if (error) {
      console.error('Delete error:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      return NextResponse.json(
        { error: error.message || "Failed to delete project", details: error },
        {
          status: 500,
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
          },
        }
      );
    }

    // Verify deletion
    if (!data || data.length === 0) {
      console.warn('Delete returned no data, but no error occurred');
    }

    return NextResponse.json(
      { success: true, deleted: data },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0',
        },
      }
    );
  } catch (error: any) {
    console.error('Unexpected error during delete:', error);
    return NextResponse.json(
      { error: "Failed to delete project", details: error?.message },
      { status: 500 }
    );
  }
}
