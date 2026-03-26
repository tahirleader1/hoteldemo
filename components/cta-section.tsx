'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CTASection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 text-foreground">
          Pret pour un sejour inoubliable ?
        </h2>
        <p className="text-lg text-foreground/70 mb-10 leading-relaxed">
          Et si vous vous faisiez plaisir des ce soir ? Reservez en quelques secondes.
        </p>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-10 py-7">
          <Link href="/booking">Reservation</Link>
        </Button>
      </div>
    </section>
  );
}
