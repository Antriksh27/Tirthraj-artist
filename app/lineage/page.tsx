import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { siteSettings } from '@/lib/data/site';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export default function LineagePage() {
  // Split the seeded statement into paragraphs for rendering
  const statementParagraphs = siteSettings.artistStatement
    .split('\n')
    .filter(p => p.trim() !== '');

  return (
    <div className="py-16 md:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 lg:gap-24 items-start">
          
          {/* 1. Thoughtfully Placed Portrait Column */}
          {/* Sticky positioning allows the portrait to float beside the long-form reading content */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            {siteSettings.artistPortrait ? (
              <div className="relative aspect-square md:aspect-[3/4] w-full overflow-hidden bg-ink-muted/10 group">
                <Image 
                  src={siteSettings.artistPortrait} 
                  alt="Tirthraj Sinh Zala" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center filter grayscale contrast-125"
                  priority
                />
              </div>
            ) : (
              // Clean typographic placeholder if no image exists—no fake "artist in studio" stock imagery
              <div className="relative aspect-square md:aspect-[3/4] w-full bg-ink-muted/5 flex flex-col justify-end p-8 border-l-4 border-border-hairline">
                <span className="font-sans text-xs tracking-widest uppercase text-ink-muted">
                  [ Portrait Placement ]
                </span>
                <span className="font-serif text-3xl text-foreground mt-4 opacity-50 leading-tight">
                  Awaiting actual<br/>artist photography
                </span>
              </div>
            )}
          </div>

          {/* 2. Editorial Reading Content */}
          <div className="lg:col-span-7 lg:pt-12">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl text-foreground mb-8 md:mb-16">
              Lineage
            </h1>
            
            {/* max-w-[70ch] ensures 65-75 character lines for optimal reading comfort */}
            <div className="max-w-[70ch] text-lg text-foreground font-sans leading-relaxed space-y-8">
              {statementParagraphs.length > 0 ? (
                <>
                  <ScrollReveal>
                    {/* Extracting a pull-quote using the serif font */}
                    <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground leading-snug my-12 md:my-16 border-l-4 border-foreground pl-6 md:pl-8 opacity-90">
                      &quot;{statementParagraphs[0].split('.')[0]}.&quot;
                    </blockquote>
                  </ScrollReveal>
                  
                  {statementParagraphs.map((paragraph, index) => (
                    <ScrollReveal key={index}>
                      <p>{paragraph}</p>
                    </ScrollReveal>
                  ))}
                  
                </>
              ) : null}
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
