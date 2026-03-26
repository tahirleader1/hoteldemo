import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { ValueProposition } from '@/components/value-proposition';
import { RoomsPreview } from '@/components/rooms-preview';
import { Amenities } from '@/components/amenities';
import { Experience } from '@/components/experience';
import { Testimonials } from '@/components/testimonials';
import { Gallery } from '@/components/gallery';
import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';
import { MobileBookingCTA } from '@/components/mobile-booking-cta';

export const metadata: Metadata = {
  title: 'Mont Himalaya Hotel | Reservation',
  description:
    'Hotel avec securite 24h/24, internet satellite, chambres climatisees et reservation rapide.',
};

export default function Home() {
  const hotelSchema = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: 'Mont Himalaya Hotel',
    description:
      "Hotel avec securite 24h/24, internet satellite, chambres climatisees, restaurant-bar et parking securise.",
    telephone: '+23561553383',
    email: 'reservation@monthimalayahotel.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Mont Himalaya Hotel',
      addressLocality: "N'Djamena",
      addressCountry: 'TD',
    },
    checkinTime: '15:00',
    checkoutTime: '12:00',
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Securite 24h/24' },
      { '@type': 'LocationFeatureSpecification', name: 'Internet par satellite' },
      { '@type': 'LocationFeatureSpecification', name: 'Chambres climatisees' },
      { '@type': 'LocationFeatureSpecification', name: 'Groupe electrogene' },
      { '@type': 'LocationFeatureSpecification', name: 'Restaurant et bar' },
      { '@type': 'LocationFeatureSpecification', name: 'Salle de fete' },
      { '@type': 'LocationFeatureSpecification', name: 'Parking securise' },
    ],
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
      />
      <Navbar />
      <Hero />
      <ValueProposition />
      <RoomsPreview />
      <Amenities />
      <Experience />
      <Testimonials />
      <Gallery />
      <CTASection />
      <Footer />
      <MobileBookingCTA />
    </main>
  );
}
