import { redirect } from 'next/navigation'

// Redirect /work to /portfolio for consistency
export default function WorkPage() {
  redirect('/portfolio')
}
