'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.jpeg"
                alt="Mont Himalaya Hotel"
                width={52}
                height={52}
                className="h-12 w-12 rounded-md object-cover"
              />
              <h3 className="font-serif text-xl font-bold">
                Mont Himalaya Hotel
              </h3>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Securite, confort et accueil chaleureux pour vos sejours professionnels et familiaux.
            </p>
          </div>
          <div>
            <h4 className="font-serif font-bold mb-4 text-lg">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link href="#rooms" className="hover:text-background transition-colors">Chambres</Link></li>
              <li><Link href="#amenities" className="hover:text-background transition-colors">Services</Link></li>
              <li><Link href="#testimonials" className="hover:text-background transition-colors">Avis</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold mb-4 text-lg">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(+235) 61 55 33 83 / 97 82 64 80</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>reservation@monthimalayahotel.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>N'Djamena, Tchad</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold mb-4 text-lg">
              Informations legales
            </h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link href="#" className="hover:text-background transition-colors">Politique de confidentialite</Link></li>
              <li><Link href="#" className="hover:text-background transition-colors">Conditions d'utilisation</Link></li>
              <li><Link href="#" className="hover:text-background transition-colors">Politique d'annulation</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background/20 pt-8 text-center text-sm text-background/60">
          <p>&copy; {currentYear} Mont Himalaya Hotel. Tous droits reserves.</p>
        </div>
      </div>
    </footer>
  );
}
