import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-24 text-center">
      <h2 className="font-serif text-4xl mb-4 text-foreground">Not Found</h2>
      <p className="text-ink-muted mb-8 text-lg">The page you are looking for does not exist.</p>
      <Link href="/" className="text-xs uppercase tracking-widest text-foreground hover:text-ink-muted underline decoration-border-hairline underline-offset-4">
        Return to Gallery &rarr;
      </Link>
    </div>
  );
}
