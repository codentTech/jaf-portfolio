import { NextRequest, NextResponse } from "next/server";
import { createApiClient } from "@/lib/supabase/api";
import { calculateReadingTime, generateSlug } from "@/lib/utils";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// GET - Fetch single blog post
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createApiClient();

    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("id", params.id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "Blog post not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { post: data },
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
      { error: "Failed to fetch blog post" },
      { status: 500 }
    );
  }
}

// PUT - Update blog post
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, excerpt, content, image, author, publishedAt, tags, featured } = body;

    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { error: "Title, excerpt, and content are required" },
        { status: 400 }
      );
    }

    const supabase = createApiClient();
    const readingTime = calculateReadingTime(content);

    // Get current post to check if title changed
    const { data: currentPost } = await supabase
      .from("blog_posts")
      .select("title, slug")
      .eq("id", params.id)
      .single();

    // Auto-generate slug from title on server side
    let postSlug = generateSlug(title);
    
    // Only update slug if title changed
    if (currentPost && currentPost.title !== title) {
      // Check if slug already exists for another post
      const { data: existing } = await supabase
        .from("blog_posts")
        .select("id")
        .eq("slug", postSlug)
        .neq("id", params.id)
        .single();

      if (existing) {
        // If slug exists, append a number
        let counter = 1;
        let newSlug = `${postSlug}-${counter}`;
        while (true) {
          const { data: checkExisting } = await supabase
            .from("blog_posts")
            .select("id")
            .eq("slug", newSlug)
            .neq("id", params.id)
            .single();
          
          if (!checkExisting) break;
          counter++;
          newSlug = `${postSlug}-${counter}`;
        }
        postSlug = newSlug;
      }
    } else {
      // Keep existing slug if title didn't change
      postSlug = currentPost?.slug || generateSlug(title);
    }

    const updateData: any = {
      title,
      excerpt,
      content,
      image: image || null,
      author: author || "Jaffer Ali",
      published_at: publishedAt || new Date().toISOString(),
      reading_time: readingTime,
      tags: tags || [],
      featured: featured || false,
    };

    // Only update slug if title changed
    if (currentPost && currentPost.title !== title) {
      updateData.slug = postSlug;
    }

    const { data, error } = await supabase
      .from("blog_posts")
      .update(updateData)
      .eq("id", params.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ post: data });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update blog post" },
      { status: 500 }
    );
  }
}

// DELETE - Delete blog post
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createApiClient();

    // First, verify the post exists
    const { data: existingPost, error: fetchError } = await supabase
      .from("blog_posts")
      .select("id")
      .eq("id", params.id)
      .single();

    if (fetchError || !existingPost) {
      console.error('Blog post not found:', params.id, fetchError);
      return NextResponse.json(
        { error: "Blog post not found" },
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

    // Delete the post
    const { data, error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", params.id)
      .select();

    if (error) {
      console.error('Delete error:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      return NextResponse.json(
        { error: error.message || "Failed to delete blog post", details: error },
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
      { error: "Failed to delete blog post", details: error?.message },
      { status: 500 }
    );
  }
}
