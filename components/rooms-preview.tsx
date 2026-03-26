'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { hotelRooms } from '@/lib/hotel-data';
import Image from 'next/image';
import Link from 'next/link';

export function RoomsPreview() {
  return (
    <section id="rooms" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-16 text-foreground">
          Nos chambres
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hotelRooms.map((room) => (
            <Card key={room.slug} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative h-64 w-full">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-3 text-foreground">
                  {room.name}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {room.description}
                </p>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-sm text-foreground/70">
                    A partir de ${room.priceFromUsd}/nuit
                  </p>
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <Link href={`/rooms/${room.slug}`}>Voir les details</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
