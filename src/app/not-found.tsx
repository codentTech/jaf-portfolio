import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#0f0f23] pt-14 sm:pt-16">
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-4">
          <span className="gradient-text">
            404
          </span>
        </h1>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-4 lg:mb-6">
          Page Not Found
        </h2>
        <p className="text-sm sm:text-base lg:text-lg text-[#a0a0d0] mb-6 lg:mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button size="md" asChild>
          <Link href="/">Go Back Home</Link>
        </Button>
      </div>
    </div>
  );
}
