import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { hotelRooms } from '@/lib/hotel-data';

type BookingPageProps = {
  searchParams: Promise<{ room?: string }>;
};

export const metadata: Metadata = {
  title: 'Reservation | Mont Himalaya Hotel',
  description: 'Reservez votre chambre au Mont Himalaya Hotel avec confirmation rapide.',
};

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const { room } = await searchParams;
  const selectedRoom = hotelRooms.find((item) => item.slug === room)?.slug ?? hotelRooms[0].slug;

  return (
    <main className="min-h-screen bg-muted/30 pt-28 pb-24 sm:pb-16">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">Reservez votre sejour</h1>
        <p className="text-foreground/70 mb-10">
          Renseignez les informations pour lancer votre demande de reservation.
        </p>

        <form className="bg-background rounded-xl border border-border p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="flex flex-col gap-2">
            <span className="text-sm text-foreground/80">Arrivee</span>
            <input type="date" className="h-11 rounded-md border border-input bg-background px-3" required />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm text-foreground/80">Depart</span>
            <input type="date" className="h-11 rounded-md border border-input bg-background px-3" required />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm text-foreground/80">Voyageurs</span>
            <select className="h-11 rounded-md border border-input bg-background px-3" defaultValue="2">
              <option value="1">1 voyageur</option>
              <option value="2">2 voyageurs</option>
              <option value="3">3 voyageurs</option>
              <option value="4">4 voyageurs</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm text-foreground/80">Type de chambre</span>
            <select className="h-11 rounded-md border border-input bg-background px-3" defaultValue={selectedRoom}>
              {hotelRooms.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} - a partir de ${item.priceFromUsd}/nuit
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 sm:col-span-2">
            <span className="text-sm text-foreground/80">Code promo (optionnel)</span>
            <input type="text" placeholder="SPRING26" className="h-11 rounded-md border border-input bg-background px-3" />
          </label>
          <Button type="submit" size="lg" className="sm:col-span-2 bg-accent hover:bg-accent/90 text-accent-foreground">
            Verifier les disponibilites
          </Button>
        </form>

        <div className="mt-6">
          <Button asChild variant="link" className="p-0 h-auto">
            <Link href="/">Retour a l'accueil</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
