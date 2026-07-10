export interface Series {
  slug: string;
  title: string;
  symbolismNote: string;
  colorTag: "indigo" | "red" | "electric-blue" | "none";
  yearRange: string;
  heroImage: string;
  order: number;
}

export interface Artwork {
  slug: string;
  title: string;
  seriesSlug: string;
  medium: string;
  dimensions: string;
  year: string;
  story: string;
  images: string[];
  exhibitionSlugs?: string[];
  priceOnRequest: boolean;
}

export interface Exhibition {
  slug: string;
  title: string;
  galleryName: string;
  location: string;
  dateRange: string;
  curator?: string;
  description: string;
  pressLinks?: { label: string; url: string }[];
}

export interface Representation {
  galleryName: string;
  logo?: string;
  url: string;
}

export interface SiteSettings {
  artistStatement: string;
  artistPortrait?: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: { platform: string; url: string }[];
}
