import { Suspense } from 'react';
import { Container } from '@/components/layout/Container';
import { artworks } from '@/lib/data/artworks';
import { InquiryForm } from '@/components/ui/InquiryForm';

export default function InquirePage() {
  return (
    <div className="py-24 md:py-32">
      <Container>
        <div className="max-w-3xl mx-auto">
          <header className="mb-16">
            <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-8">Inquire</h1>
            <p className="text-ink-muted text-lg leading-relaxed max-w-xl">
              For pricing, availability, and representation inquiries, please reach out using the form below. I typically reply to all messages within a few days.
            </p>
          </header>

          {/* Suspense boundary is required by Next.js 14 when utilizing useSearchParams in child client components */}
          <Suspense fallback={
            <div className="h-64 flex items-center justify-center border-t border-border-hairline mt-16 pt-16">
              <span className="text-ink-muted font-sans text-xs tracking-widest uppercase">Loading form...</span>
            </div>
          }>
            <InquiryForm artworks={artworks} />
          </Suspense>
        </div>
      </Container>
    </div>
  );
}
