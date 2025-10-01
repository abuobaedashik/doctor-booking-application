import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Chrome as Home, CircleAlert as AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-20">
      <Card className="max-w-2xl mx-auto text-center p-12">
        <AlertCircle className="h-24 w-24 text-red-500 mx-auto mb-6" />
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 text-lg">
          The page you are looking for does not exist or has been moved. Please check the URL or
          return to the homepage.
        </p>
        <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
          <Link href="/">
            <Home className="h-5 w-5 mr-2" />
            Back to Homepage
          </Link>
        </Button>
      </Card>
    </div>
  );
}
