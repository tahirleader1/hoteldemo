'use client';

import Image from 'next/image';

export function Gallery() {
  const images = [
    { src: '/gallery-1.jpg', alt: 'Hall elegant avec sol en marbre' },
    { src: '/gallery-2.jpg', alt: 'Coucher de soleil depuis la terrasse rooftop' },
    { src: '/gallery-3.jpg', alt: 'Restaurant a lumiere tamisee' },
    { src: '/gallery-4.jpg', alt: 'Cabine de soin du spa' },
    { src: '/gallery-5.jpg', alt: 'Suite avec literie haut de gamme' },
    { src: '/gallery-6.jpg', alt: 'Couloir aux eclairages artistiques' }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-center mb-16 text-foreground">
          Galerie
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div key={index} className="relative h-64 overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
