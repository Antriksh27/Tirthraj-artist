import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { getArtworkBySlug } from '@/lib/data/queries';
import { artworks } from '@/lib/data/artworks';
import { ZoomViewer } from '@/components/ui/ZoomViewer';

export async function generateStaticParams() {
  return artworks.map((a) => ({
    series: a.seriesSlug,
    artwork: a.slug,
  }));
}

export default async function ArtworkPage({ params }: { params: Promise<{ series: string; artwork: string }> }) {
  const resolvedParams = await params;
  const artwork = getArtworkBySlug(resolvedParams.artwork);
  
  if (!artwork || artwork.seriesSlug !== resolvedParams.series) {
    notFound();
  }

  // Find primary image
  const primaryImage = artwork.images[0];

  return (
    <div className="py-8 md:py-24">
      <Container fullBleed className="md:px-12 lg:px-24 mb-16">
        {/* High-res pan/zoom viewer */}
        {primaryImage && (
          <div className="w-full shadow-lg border border-border-hairline">
            <ZoomViewer src={primaryImage} alt={artwork.title} />
          </div>
        )}
      </Container>

      <Container>
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Metadata Section */}
          <div className="flex flex-col space-y-8">
            <div>
              <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{artwork.title}</h1>
              <div className="text-ink-muted text-sm space-y-1 font-sans">
                <p>{artwork.medium}</p>
                <p>{artwork.dimensions}</p>
                <p>{artwork.year}</p>
              </div>
            </div>

            {/* Story/Provenance */}
            {artwork.story && (
              <p className="text-foreground leading-relaxed">
                {artwork.story}
              </p>
            )}

            {/* Exhibition History */}
            {artwork.exhibitions && artwork.exhibitions.length > 0 && (
              <div className="pt-8 border-t border-border-hairline">
                <h3 className="text-xs tracking-widest uppercase text-ink-muted mb-4">Exhibition History</h3>
                <div className="space-y-4">
                  {artwork.exhibitions.map((exh) => exh && (
                    <div key={exh.slug} className="text-sm">
                      <p className="font-serif text-lg text-foreground mb-1">{exh.title}</p>
                      <p className="text-ink-muted">{exh.galleryName}, {exh.dateRange}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Section */}
          <div className="flex flex-col items-start md:items-end">
            {artwork.series && (
              <Link 
                href={`/works/${artwork.series.slug}`}
                className="text-sm tracking-widest uppercase text-ink-muted hover:text-foreground transition-colors mb-8 md:mb-12 flex items-center gap-2"
              >
                &larr; Back to {artwork.series.title}
              </Link>
            )}
            
            <Link
              href={`/inquire?artwork=${artwork.slug}`}
              className="inline-block px-8 py-4 bg-foreground text-background text-sm tracking-widest uppercase hover:bg-ink-muted transition-colors"
            >
              Inquire about this piece
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
