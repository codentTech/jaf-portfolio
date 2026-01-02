import { NextRequest, NextResponse } from 'next/server';
import { createApiClient } from '@/lib/supabase/api';
import { generateSlug } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// GET - Fetch all services
export async function GET() {
  try {
    const supabase = createApiClient();

    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { services: data || [] },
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
      { error: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}

// POST - Create new service
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, content, icon, features, image, featured } = body;

    if (!title || !description || !content || !icon) {
      return NextResponse.json(
        { error: 'Title, description, content, and icon are required' },
        { status: 400 }
      );
    }

    const supabase = createApiClient();
    // Auto-generate slug from title on server side
    const slug = generateSlug(title);

    // Check if slug already exists
    const { data: existing } = await supabase
      .from('services')
      .select('id')
      .eq('slug', slug)
      .single();

    if (existing) {
      // If slug exists, append a number
      let counter = 1;
      let newSlug = `${slug}-${counter}`;
      while (true) {
        const { data: checkExisting } = await supabase
          .from('services')
          .select('id')
          .eq('slug', newSlug)
          .single();
        
        if (!checkExisting) break;
        counter++;
        newSlug = `${slug}-${counter}`;
      }
      const finalSlug = newSlug;
      
      const { data, error } = await supabase
        .from('services')
        .insert({
          title,
          slug: finalSlug,
          description,
          content,
          icon,
          features: features || [],
          image: image || null,
          featured: featured || false,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ service: data }, { status: 201 });
    }

    const { data, error } = await supabase
      .from('services')
      .insert({
        title,
        slug,
        description,
        content,
        icon,
        features: features || [],
        image: image || null,
        featured: featured || false,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ service: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create service' },
      { status: 500 }
    );
  }
}

