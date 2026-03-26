'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { label: 'Chambres', href: '/#rooms' },
    { label: 'Services', href: '/#amenities' },
    { label: 'Sejour', href: '/#experience' },
    { label: 'Avis', href: '/#testimonials' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.jpeg"
              alt="Mont Himalaya Hotel"
              width={48}
              height={48}
              className="h-12 w-12 rounded-md object-cover"
              priority
            />
            <span className="font-serif text-lg sm:text-2xl font-bold text-foreground">
              Mont Himalaya
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="hidden md:block">
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/booking">Reservation</Link>
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
        {isOpen && (
          <div className="md:hidden pb-5">
            <div className="border-t border-border pt-4 flex flex-col gap-4">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-foreground/80 hover:text-foreground transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/booking" onClick={() => setIsOpen(false)}>
                  Reservation
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
