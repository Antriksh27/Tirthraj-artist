"use client";

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Artwork } from '@/lib/data/types';

export function InquiryForm({ artworks }: { artworks: Artwork[] }) {
  const searchParams = useSearchParams();
  const prefilledSlug = searchParams.get('artwork');
  const prefilledArtwork = artworks.find(a => a.slug === prefilledSlug);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setHasSubmitted(true);
    setStatus('submitting');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      artworkRef: formData.get('artworkRef'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to send inquiry');

      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('There was a problem sending your inquiry. Please try again later.');
    }
  }

  // Graceful confirmation state—calm and on-brand, not a SaaS toast
  if (status === 'success') {
    return (
      <div className="py-16 border-t border-border-hairline">
        <h2 className="font-serif text-3xl text-foreground mb-4">Thank you.</h2>
        <p className="text-ink-muted text-lg">I have received your message and will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      onInvalid={() => setHasSubmitted(true)}
      className={`space-y-12 border-t border-border-hairline pt-16 ${hasSubmitted ? '[&_input:invalid]:border-series-red [&_input:invalid]:text-series-red [&_textarea:invalid]:border-series-red [&_textarea:invalid]:text-series-red' : ''}`}
    >
      {status === 'error' && (
        <div className="p-6 border-l-2 border-series-red bg-series-red/5 text-series-red text-sm">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col space-y-3">
          <label htmlFor="name" className="text-xs tracking-widest uppercase text-foreground">Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required
            disabled={status === 'submitting'}
            className="border-b border-border-hairline bg-transparent py-3 px-0 focus:outline-none focus:border-foreground transition-colors disabled:opacity-50 text-foreground text-lg"
          />
        </div>
        
        <div className="flex flex-col space-y-3">
          <label htmlFor="email" className="text-xs tracking-widest uppercase text-foreground">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required
            disabled={status === 'submitting'}
            className="border-b border-border-hairline bg-transparent py-3 px-0 focus:outline-none focus:border-foreground transition-colors disabled:opacity-50 text-foreground text-lg"
          />
        </div>
      </div>

      <div className="flex flex-col space-y-3">
        <label htmlFor="artworkRef" className="text-xs tracking-widest uppercase text-foreground">Artwork Reference</label>
        {prefilledArtwork ? (
          <>
            <input type="hidden" name="artworkRef" value={prefilledArtwork.slug} />
            <input 
              type="text"
              value={prefilledArtwork.title}
              readOnly
              className="border-b border-border-hairline bg-ink-muted/5 py-3 px-4 text-ink-muted focus:outline-none cursor-not-allowed text-lg"
            />
          </>
        ) : (
          <select 
            id="artworkRef"
            name="artworkRef"
            defaultValue=""
            disabled={status === 'submitting'}
            className="border-b border-border-hairline bg-transparent py-3 px-0 focus:outline-none focus:border-foreground transition-colors disabled:opacity-50 text-foreground appearance-none rounded-none text-lg"
          >
            <option value="" className="text-ink-muted">General Inquiry (No specific artwork)</option>
            {artworks.map(a => (
              <option key={a.slug} value={a.slug} className="text-foreground bg-background">
                {a.title}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="flex flex-col space-y-3">
        <label htmlFor="message" className="text-xs tracking-widest uppercase text-foreground">Message</label>
        <textarea 
          id="message" 
          name="message" 
          rows={6}
          required
          disabled={status === 'submitting'}
          className="border border-border-hairline bg-transparent p-6 focus:outline-none focus:border-foreground transition-colors disabled:opacity-50 text-foreground resize-none text-lg leading-relaxed"
        />
      </div>

      <button 
        type="submit" 
        disabled={status === 'submitting'}
        className="inline-block px-12 py-5 bg-foreground text-background text-sm tracking-widest uppercase hover:bg-ink-muted transition-colors disabled:opacity-50 mt-4"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}
