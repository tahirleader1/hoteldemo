'use client';

import { UtensilsCrossed, ShieldCheck, Wifi, Zap, PartyPopper, CarFront, Snowflake } from 'lucide-react';

export function Amenities() {
  const amenities = [
    {
      icon: ShieldCheck,
      title: 'Securite 24h/24',
      description: 'Equipe de securite disponible jour et nuit.'
    },
    {
      icon: Wifi,
      title: 'Internet satellite',
      description: 'Connexion stable pour le travail et le divertissement.'
    },
    {
      icon: Snowflake,
      title: 'Chambres climatisees',
      description: 'Confort thermique adapte a toutes les saisons.'
    },
    {
      icon: Zap,
      title: 'Groupe electrogene',
      description: "Alimentation electrique continue en toute circonstance."
    },
    {
      icon: UtensilsCrossed,
      title: 'Restaurant & Bar',
      description: 'Cuisine et boissons dans un cadre convivial.'
    },
    {
      icon: PartyPopper,
      title: 'Salle de fete',
      description: 'Espace adapte pour vos ceremonies et evenements.'
    },
    {
      icon: CarFront,
      title: 'Parking securise',
      description: 'Stationnement pratique et surveille sur place.'
    },
  ];

  return (
    <section id="amenities" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-16 text-foreground">
          Commodites
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-6">
                  <Icon className="w-10 h-10 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-lg font-bold mb-3 text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/70">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
