import { Card } from '@/components/ui/card';
import { Clock3, MapPin, Plane, ShieldCheck } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-6 text-foreground">
          Infos sejour
        </h2>
        <p className="text-center text-foreground/70 mb-14 max-w-3xl mx-auto">
          Toutes les informations utiles pour organiser votre reservation au Mont Himalaya Hotel.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="p-8 border border-border">
            <h3 className="font-serif text-2xl font-bold mb-5 text-foreground">Contact direct</h3>
            <ul className="space-y-4 text-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-accent" />
                <span>Mont Himalaya Hotel, N'Djamena, Tchad</span>
              </li>
              <li className="flex items-start gap-3">
                <Plane className="w-5 h-5 mt-0.5 text-accent" />
                <span>Tel: (+235) 61 55 33 83</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock3 className="w-5 h-5 mt-0.5 text-accent" />
                <span>Tel: (+235) 97 82 64 80</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 border border-border">
            <h3 className="font-serif text-2xl font-bold mb-5 text-foreground">Conditions</h3>
            <ul className="space-y-4 text-foreground/80">
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 mt-0.5 text-accent" />
                <span>Arrivee: 15h00, Depart: 12h00</span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 mt-0.5 text-accent" />
                <span>Reservation conseillee pour garantir la disponibilite</span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 mt-0.5 text-accent" />
                <span>Securite 24h/24 et parking securise sur place</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
