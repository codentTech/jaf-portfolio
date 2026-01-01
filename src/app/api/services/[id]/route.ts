import { NextRequest, NextResponse } from 'next/server';
import { createApiClient } from '@/lib/supabase/api';
import { generateSlug } from '@/lib/utils';

// GET - Fetch single service
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createApiClient();

    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('id', params.id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    return NextResponse.json({ service: data });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch service' },
      { status: 500 }
    );
  }
}

// PUT - Update service
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    
    // Get current service to check if title changed
    const { data: currentService } = await supabase
      .from('services')
      .select('title, slug')
      .eq('id', params.id)
      .single();

    // Auto-generate slug from title on server side
    let serviceSlug = generateSlug(title);
    
    // Only update slug if title changed
    if (currentService && currentService.title !== title) {
      // Check if slug already exists for another service
      const { data: existing } = await supabase
        .from('services')
        .select('id')
        .eq('slug', serviceSlug)
        .neq('id', params.id)
        .single();

      if (existing) {
        // If slug exists, append a number
        let counter = 1;
        let newSlug = `${serviceSlug}-${counter}`;
        while (true) {
          const { data: checkExisting } = await supabase
            .from('services')
            .select('id')
            .eq('slug', newSlug)
            .neq('id', params.id)
            .single();
          
          if (!checkExisting) break;
          counter++;
          newSlug = `${serviceSlug}-${counter}`;
        }
        serviceSlug = newSlug;
      }
    } else {
      // Keep existing slug if title didn't change
      serviceSlug = currentService?.slug || generateSlug(title);
    }

    const updateData: any = {
      title,
      description,
      content,
      icon,
      features: features || [],
      image: image || null,
      featured: featured || false,
    };

    // Only update slug if title changed
    if (currentService && currentService.title !== title) {
      updateData.slug = serviceSlug;
    }

    const { data, error } = await supabase
      .from('services')
      .update(updateData)
      .eq('id', params.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ service: data });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update service' },
      { status: 500 }
    );
  }
}

// DELETE - Delete service
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createApiClient();

    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', params.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete service' },
      { status: 500 }
    );
  }
}

