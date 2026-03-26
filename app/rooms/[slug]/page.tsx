import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { hotelRoomBySlug, hotelRooms } from '@/lib/hotel-data';

type RoomDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return hotelRooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: RoomDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = hotelRoomBySlug(slug);

  if (!room) {
    return { title: 'Chambre introuvable | Mont Himalaya Hotel' };
  }

  return {
    title: `${room.name} | Mont Himalaya Hotel`,
    description: `${room.longDescription} A partir de $${room.priceFromUsd} par nuit.`,
  };
}

export default async function RoomDetailPage({ params }: RoomDetailPageProps) {
  const { slug } = await params;
  const room = hotelRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pt-24 pb-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="relative h-80 sm:h-96 lg:h-[500px] rounded-xl overflow-hidden border border-border">
            <Image src={room.image} alt={room.name} fill className="object-cover" priority />
          </div>

          <div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">{room.name}</h1>
            <p className="text-foreground/70 leading-relaxed mb-6">{room.longDescription}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm text-foreground/60 mb-1">Surface</p>
                <p className="font-medium">{room.size}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm text-foreground/60 mb-1">Literie</p>
                <p className="font-medium">{room.beds}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm text-foreground/60 mb-1">Capacite</p>
                <p className="font-medium">{room.occupancy}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm text-foreground/60 mb-1">Tarif de depart</p>
                <p className="font-medium">${room.priceFromUsd}/nuit</p>
              </div>
            </div>

            <h2 className="font-serif text-2xl font-bold mb-3">Services inclus</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8 text-foreground/80">
              {room.amenities.map((item) => (
                <li key={item} className="rounded-md border border-border px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href={`/booking?room=${room.slug}`}>Reservation de cette chambre</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/">Retour a l'accueil</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
