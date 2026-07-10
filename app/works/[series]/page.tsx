import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { getAllSeries, getSeriesBySlug, getArtworksBySeries } from '@/lib/data/queries';
import { PageTransition } from '@/components/motion/PageTransition';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { AmbientTint } from '@/components/motion/AmbientTint';

export async function generateStaticParams() {
  const seriesList = getAllSeries();
  return seriesList.map((s) => ({
    series: s.slug,
  }));
}

export default async function SeriesPage({ params }: { params: Promise<{ series: string }> }) {
  const resolvedParams = await params;
  const seriesData = getSeriesBySlug(resolvedParams.series);
  
  if (!seriesData) {
    notFound();
  }

  const artworks = getArtworksBySeries(resolvedParams.series);

  // Map the color tag to Tailwind's arbitrary opacity syntax for a background tint
  // 5% opacity ensures it's a "whisper" of color, not a painted page.
  let tintClass = "";
  if (seriesData.colorTag === "indigo") tintClass = "bg-series-indigo/5";
  else if (seriesData.colorTag === "red") tintClass = "bg-series-red/5";
  else if (seriesData.colorTag === "electric-blue") tintClass = "bg-series-electric-blue/5";

  return (
    <PageTransition>
      {/* Subtle Ambient Background Tint */}
      {tintClass && <AmbientTint colorClass={tintClass} />}

      <div className="py-16 md:py-32">
        <Container>
          {/* 1. Series Header */}
          <header className="mb-16 md:mb-32 max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-foreground mb-8">
              {seriesData.title}
            </h1>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed md:leading-loose">
              {seriesData.symbolismNote}
            </p>
          </header>

          {/* 2. Grid of Artworks */}
          {artworks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 md:gap-y-24">
              {artworks.map((artwork) => (
                <Link key={artwork.slug} href={`/works/${seriesData.slug}/${artwork.slug}`} className="group block">
                  <div className="mb-6">
                    {artwork.images.length > 0 && (
                      <ParallaxImage 
                        src={artwork.images[0]}
                        alt={artwork.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        containerClassName="aspect-[3/4] relative overflow-hidden bg-ink-muted/10"
                        imageClassName="transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <h2 className="font-serif text-2xl text-foreground mb-2">{artwork.title}</h2>
                  <div className="text-ink-muted text-sm space-y-1">
                    <p>{artwork.medium}</p>
                    <p>{artwork.year}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center text-ink-muted py-24 border-t border-border-hairline">
              <p>No artworks are currently listed for this series.</p>
            </div>
          )}
        </Container>
      </div>
    </PageTransition>
  );
}
