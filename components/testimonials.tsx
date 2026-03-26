'use client';

import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Margaret Chen',
      role: 'PDG, Travel Innovations',
      content: "Mont Himalaya a redefini mes attentes du service hotelier. Chaque instant semble compose avec precision et elegance.",
      rating: 5
    },
    {
      name: 'James Mitchell',
      role: 'Architecte',
      content: "Le niveau de detail est remarquable. Du linge a l'eclairage, tout exprime une vraie recherche d'excellence.",
      rating: 5
    },
    {
      name: 'Elena Rodriguez',
      role: 'Autrice',
      content: "Un veritable refuge pour l'esprit. J'ai trouve de l'inspiration a chaque coin. Ce n'est pas seulement un hotel, c'est une experience.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-16 text-foreground">
          Avis clients
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 border border-border">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="font-serif font-bold text-foreground">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-foreground/60">
                  {testimonial.role}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
