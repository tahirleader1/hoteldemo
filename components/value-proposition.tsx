'use client';

import { Sparkles, Leaf, Wifi } from 'lucide-react';

export function ValueProposition() {
  const values = [
    {
      icon: Sparkles,
      title: 'Elegance intemporelle',
      description: "Chaque detail est pense pour offrir une atmosphere raffinee, chaleureuse et memorablement confortable."
    },
    {
      icon: Leaf,
      title: 'Luxe durable',
      description: "Nous associons prestige et responsabilite environnementale pour une experience haut de gamme plus consciente."
    },
    {
      icon: Wifi,
      title: 'Confort moderne',
      description: "Des services premium et des technologies de pointe integres avec fluidite a l'art de l'hospitalite."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-16 text-foreground">
          Pourquoi choisir Mont Himalaya
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-6">
                  <Icon className="w-12 h-12 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">
                  {value.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
