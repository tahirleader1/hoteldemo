'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative w-full min-h-[92svh] sm:min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/public-hero.jpg"
          alt="Espace detente au Mont Himalaya Hotel"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/40" />
      </div>
      <div className="relative z-10 text-center text-white max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
          Mont Himalaya Hotel
        </h1>
        <p className="text-base sm:text-xl text-white/90 mb-8 text-balance leading-relaxed">
          Securite 24h/24, chambres climatisees, internet satellite et accueil chaleureux.
        </p>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6">
          <Link href="/booking">Reservation</Link>
        </Button>
      </div>
    </section>
  );
}
