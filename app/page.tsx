import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { getAllSeries, getAllExhibitions } from '@/lib/data/queries';
import { representation } from '@/lib/data/representation';
import { HeroReveal } from '@/components/motion/HeroReveal';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export default function Home() {
  const allSeries = getAllSeries();
  const heroSeries = allSeries[0]; // Highest ordered series
  const entrySeries = allSeries.slice(0, 3); // 2-3 current series
  
  const latestExhibition = getAllExhibitions()[0];
  const primaryRep = representation[0];

  return (
    <div className="flex flex-col space-y-16 md:space-y-32 mb-16 md:mb-32">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[calc(100vh-6rem)] min-h-[600px] flex items-end pb-24">
        {heroSeries && (
          <div className="absolute inset-0 z-0 overflow-hidden bg-[#1A1815]">
            <Image 
              src="/images/hero-bg.jpg"
              alt="Artist Hero Background"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-80" // slight opacity for text readability
            />
          </div>
        )}
        <Container className="relative z-10" fullBleed={false}>
          <div className="max-w-4xl">
            <HeroReveal>
              <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-background leading-tight">
                {/* AWAITING REAL COPY FROM CLIENT — do not ship placeholder tagline */}
                {/* Using a confirmed artist quote from the PRD as the temporary positioning copy */}
                &quot;Inspiration is out there, all you have to do is look.&quot;
              </h1>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* 2. Entry Section into Series */}
      <section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            {entrySeries.map((series) => (
              <ScrollReveal key={series.slug}>
                <Link href={`/works/${series.slug}`} className="group block">
                  <div className="aspect-[4/5] relative mb-8 overflow-hidden bg-ink-muted/10">
                    <Image 
                      src={series.heroImage}
                      alt={series.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                  </div>
                  <h2 className="font-serif text-3xl text-foreground mb-4">{series.title}</h2>
                  <p className="text-ink-muted text-base leading-relaxed max-w-md">
                    {/* Extract one line from the symbolism note for brevity */}
                    {series.symbolismNote.split('.')[0]}.
                  </p>
                  <div className="mt-6 text-xs tracking-widest uppercase text-foreground group-hover:text-ink-muted transition-colors">
                    Explore Body of Work &rarr;
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Representation / Credibility */}
      <section>
        <Container>
          <ScrollReveal>
            <div className="border-t border-border-hairline pt-16 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-8">
              {primaryRep && (
                <p className="font-serif text-2xl text-foreground">
                  Represented by <a href={primaryRep.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink-muted transition-colors underline decoration-border-hairline underline-offset-8">{primaryRep.galleryName}</a>
                </p>
              )}
              
              {latestExhibition && (
                <p className="text-ink-muted text-sm md:text-right max-w-xs leading-relaxed">
                  Recent Exhibition: <br/>
                  <span className="text-foreground">{latestExhibition.title}</span><br />
                  {latestExhibition.galleryName}, {latestExhibition.location}
                </p>
              )}
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
