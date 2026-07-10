import { Container } from '@/components/layout/Container';
import { getAllExhibitions } from '@/lib/data/queries';
import { representation } from '@/lib/data/representation';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export default function ExhibitionsPage() {
  const exhibitions = getAllExhibitions();
  const primaryRep = representation[0];

  return (
    <div className="py-16 md:py-32">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Header & Representation Credit */}
          <header className="mb-16 md:mb-24">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl text-foreground mb-6 md:mb-8">
              Exhibitions
            </h1>
            {primaryRep && (
              <p className="text-ink-muted text-lg font-sans">
                Represented by{' '}
                <a 
                  href={primaryRep.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-foreground hover:text-ink-muted transition-colors underline decoration-border-hairline underline-offset-4"
                >
                  {primaryRep.galleryName}
                </a>
              </p>
            )}
          </header>

          {/* Chronological List (Timeline Layout) */}
          <div className="space-y-16 md:space-y-24 border-t border-border-hairline pt-12 md:pt-16">
            {exhibitions.map((exh) => (
              <ScrollReveal key={exh.slug}>
                <article className="flex flex-col md:flex-row gap-6 md:gap-16 items-start">
                  
                  {/* Timeline / Date Column */}
                  <div className="md:w-1/4 shrink-0">
                    <p className="font-sans text-sm tracking-widest uppercase text-ink-muted md:sticky md:top-32">
                      {exh.dateRange}
                    </p>
                  </div>

                  {/* Content Column */}
                  <div className="md:w-3/4">
                    <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                      {exh.title}
                    </h2>
                    <div className="font-sans text-base text-foreground mb-6 space-y-1">
                      <p>{exh.galleryName}, {exh.location}</p>
                      {exh.curator && <p className="text-ink-muted">Curated by {exh.curator}</p>}
                    </div>
                    
                    <p className="text-ink-muted leading-relaxed max-w-2xl mb-8">
                      {exh.description}
                    </p>

                    {/* Outbound Press Links */}
                    {exh.pressLinks && exh.pressLinks.length > 0 && (
                      <div className="space-y-4 mt-8 pt-8 border-t border-border-hairline/50">
                        <h3 className="font-sans text-xs tracking-widest uppercase text-ink-muted">
                          Selected Press
                        </h3>
                        <ul className="space-y-2">
                          {exh.pressLinks.map((link, idx) => (
                            <li key={idx}>
                              <a 
                                href={link.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="font-sans text-sm text-foreground hover:text-ink-muted transition-colors underline decoration-border-hairline underline-offset-4"
                              >
                                {link.label} ↗
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            ))}

            {exhibitions.length === 0 && (
              <p className="text-ink-muted font-sans text-sm">No exhibition history is currently available.</p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
