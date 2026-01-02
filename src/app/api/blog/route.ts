import { NextRequest, NextResponse } from "next/server";
import { createApiClient } from "@/lib/supabase/api";
import { calculateReadingTime, generateSlug } from "@/lib/utils";
import { randomUUID } from "crypto";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// GET - Fetch all blog posts
export async function GET() {
  try {
    const supabase = createApiClient();

    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("published_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { posts: data || [] },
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
      { error: "Failed to fetch blog posts" },
      { status: 500 }
    );
  }
}

// POST - Create new blog post
export async function POST(request: NextRequest) {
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
    // Auto-generate slug from title on server side
    const slug = generateSlug(title);

    // Check if slug already exists
    const { data: existing } = await supabase
      .from("blog_posts")
      .select("id")
      .eq("slug", slug)
      .single();

    if (existing) {
      // If slug exists, append a number
      let counter = 1;
      let newSlug = `${slug}-${counter}`;
      while (true) {
        const { data: checkExisting } = await supabase
          .from("blog_posts")
          .select("id")
          .eq("slug", newSlug)
          .single();
        
        if (!checkExisting) break;
        counter++;
        newSlug = `${slug}-${counter}`;
      }
      const finalSlug = newSlug;
      
      const readingTime = calculateReadingTime(content);
      
      const { data, error } = await supabase
        .from("blog_posts")
        .insert({
          id: randomUUID(),
          title,
          slug: finalSlug,
          excerpt,
          content,
          image: image || null,
          author: author || "Jaffer Ali",
          published_at: publishedAt || new Date().toISOString(),
          reading_time: readingTime,
          tags: tags || [],
          featured: featured || false,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ post: data }, { status: 201 });
    }

    const readingTime = calculateReadingTime(content);

    const { data, error } = await supabase
      .from("blog_posts")
      .insert({
        id: randomUUID(),
        title,
        slug,
        excerpt,
        content,
        image: image || null,
        author: author || "Jaffer Ali",
        published_at: publishedAt || new Date().toISOString(),
        reading_time: readingTime,
        tags: tags || [],
        featured: featured || false,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ post: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create blog post" },
      { status: 500 }
    );
  }
}
