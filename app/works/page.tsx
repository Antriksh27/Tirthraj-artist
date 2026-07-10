import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { getAllSeries } from '@/lib/data/queries';
import { ParallaxImage } from '@/components/motion/ParallaxImage';

export default function WorksIndex() {
  const seriesList = getAllSeries();

  return (
    <div className="py-16 md:py-32">
      <Container>
        <header className="mb-16 md:mb-32">
          <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl text-foreground mb-6">Works</h1>
          <p className="text-ink-muted text-base md:text-lg max-w-xl leading-relaxed">
            Organized by body of work. Each series maps an inherited lineage through specific symbols and color fields.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-16 md:gap-y-32 items-start">
          {seriesList.map((series, index) => {
            // Create an asymmetric editorial grid:
            // Even indexes span 7 columns. Odd indexes span 5 columns and are pushed down and to the right.
            const isEven = index % 2 === 0;
            const spanClass = isEven ? "md:col-span-7" : "md:col-span-5 md:col-start-8 md:mt-32";
            const aspectClass = isEven ? "aspect-[4/5]" : "aspect-[3/4]";

            return (
              <div key={series.slug} className={`col-span-1 ${spanClass}`}>
                <Link href={`/works/${series.slug}`} className="group block">
                  <ParallaxImage 
                    src={series.heroImage}
                    alt={series.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    containerClassName={`relative w-full bg-ink-muted/10 mb-8 ${aspectClass}`}
                    imageClassName="transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                  
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4 gap-2">
                    <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                      {series.title}
                    </h2>
                    <span className="text-ink-muted text-sm font-sans tracking-widest uppercase">
                      {series.yearRange}
                    </span>
                  </div>
                  
                  <p className="text-ink-muted leading-relaxed text-base max-w-md mb-8">
                    {/* Extract a brief one-line excerpt for the listing */}
                    {series.symbolismNote.split('.')[0]}.
                  </p>
                  
                  <div className="text-xs tracking-widest uppercase text-foreground group-hover:text-ink-muted transition-colors">
                    Explore Series &rarr;
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
