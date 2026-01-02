import { NextRequest, NextResponse } from "next/server";
import { createApiClient } from "@/lib/supabase/api";
import { generateSlug } from "@/lib/utils";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// GET - Fetch all projects
export async function GET() {
  try {
    const supabase = createApiClient();

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { projects: data || [] },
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
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

// POST - Create new project
export async function POST(request: NextRequest) {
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
      featured 
    } = body;

    if (!title || !description || !longDescription || !image || !problem || !solution || !result) {
      return NextResponse.json(
        { error: "Title, description, longDescription, image, problem, solution, and result are required" },
        { status: 400 }
      );
    }

    const supabase = createApiClient();
    // Auto-generate slug from title on server side
    const slug = generateSlug(title);

    // Check if slug already exists
    const { data: existing } = await supabase
      .from("projects")
      .select("id")
      .eq("slug", slug)
      .single();

    if (existing) {
      // If slug exists, append a number
      let counter = 1;
      let newSlug = `${slug}-${counter}`;
      while (true) {
        const { data: checkExisting } = await supabase
          .from("projects")
          .select("id")
          .eq("slug", newSlug)
          .single();
        
        if (!checkExisting) break;
        counter++;
        newSlug = `${slug}-${counter}`;
      }
      const finalSlug = newSlug;
      
      const insertData: any = {
        title,
        slug: finalSlug,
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
      if (images && Array.isArray(images) && images.length > 0) {
        insertData.images = images;
      }

      const { data, error } = await supabase
        .from("projects")
        .insert(insertData)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ project: data }, { status: 201 });
    }

    const insertData: any = {
      title,
      slug,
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
    if (images && Array.isArray(images) && images.length > 0) {
      insertData.images = images;
    }

    const { data, error } = await supabase
      .from("projects")
      .insert(insertData)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ project: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
