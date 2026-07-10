import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { PageTransition } from '@/components/motion/PageTransition';

export default function StudioPage() {
  const studioImages = [
    {
      url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1200',
      alt: 'Art Studio Work Space'
    },
    {
      url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=1200',
      alt: 'Palette and Brushes'
    },
    {
      url: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=1200',
      alt: 'Painting Detail'
    }
  ];

  return (
    <PageTransition>
      <div className="py-24 md:py-32">
        <Container>
          <div className="max-w-4xl mx-auto">
            <header className="mb-24 text-center">
              <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-8">
                Studio & Process
              </h1>
              <p className="text-ink-muted text-lg leading-relaxed max-w-2xl mx-auto">
                A glimpse into the daily rhythm of the studio.
              </p>
            </header>

            <div className="space-y-16">
              {studioImages.map((image, index) => (
                <ScrollReveal key={index}>
                  <div className="relative w-full aspect-[4/3] md:aspect-video bg-ink-muted/10 overflow-hidden">
                    <Image 
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-cover object-center filter sepia-[.2] contrast-125"
                    />
                    {/* REPRESENTATION PURPOSE OVERLAY */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6 text-center pointer-events-none">
                      <span className="text-white font-sans text-xs tracking-[0.2em] uppercase leading-relaxed font-semibold border border-white/30 px-4 py-2 backdrop-blur-sm shadow-xl">
                        For Representation Purpose Only
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </PageTransition>
  );
}
