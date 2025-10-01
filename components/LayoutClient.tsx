'use client';

import { usePathname } from 'next/navigation';
import Footer from '@/components/Footer';

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isErrorPage = pathname === '/404' || pathname === '/not-found';

  return (
    <>
      {children}
      {!isErrorPage && <Footer />}
    </>
  );
}
