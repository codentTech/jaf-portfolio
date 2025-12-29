import { redirect } from 'next/navigation'

// Redirect /work/[slug] to /portfolio/[slug] for consistency
export default function WorkSlugPage({ params }: { params: { slug: string } }) {
  redirect(`/portfolio/${params.slug}`)
}
