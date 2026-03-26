'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export function MobileBookingCTA() {
  const pathname = usePathname();

  if (pathname === '/booking') {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-xl">
        <Link href="/booking">Reservation</Link>
      </Button>
    </div>
  );
}
