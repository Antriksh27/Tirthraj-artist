import React from 'react';
import { Container } from './Container';
import { siteSettings } from '@/lib/data/site';
import { representation } from '@/lib/data/representation';

export function Footer() {
  return (
    <footer className="border-t border-border-hairline mt-16 md:mt-32 py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg mb-4 text-foreground">Inquiries</h3>
            <div className="text-ink-muted text-sm space-y-2">
              <p>
                <a href={`mailto:${siteSettings.contactEmail}`} className="hover:text-foreground transition-colors">
                  {siteSettings.contactEmail}
                </a>
              </p>
              <p>
                <a href={`tel:${siteSettings.contactPhone.replace(/\s+/g, '')}`} className="hover:text-foreground transition-colors">
                  {siteSettings.contactPhone}
                </a>
              </p>
            </div>
          </div>
          
          {/* Social */}
          <div>
            <h3 className="font-serif text-lg mb-4 text-foreground">Follow</h3>
            <div className="text-ink-muted text-sm space-y-2">
              {siteSettings.socialLinks.map((link) => (
                <p key={link.platform}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                    {link.platform}
                  </a>
                </p>
              ))}
            </div>
          </div>

          {/* Representation */}
          <div>
            <h3 className="font-serif text-lg mb-4 text-foreground">Representation</h3>
            <div className="text-ink-muted text-sm space-y-2">
              {representation.map((rep) => (
                <p key={rep.galleryName}>
                  <a href={rep.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                    {rep.galleryName}
                  </a>
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
