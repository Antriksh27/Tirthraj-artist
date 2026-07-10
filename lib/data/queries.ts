import { series } from "./series";
import { artworks } from "./artworks";
import { exhibitions } from "./exhibitions";

export function getAllSeries() {
  return series.slice().sort((a, b) => a.order - b.order);
}

export function getSeriesBySlug(slug: string) {
  return series.find((s) => s.slug === slug);
}

export function getArtworksBySeries(seriesSlug: string) {
  return artworks.filter((a) => a.seriesSlug === seriesSlug);
}

export function getArtworkBySlug(slug: string) {
  const artwork = artworks.find((a) => a.slug === slug);
  if (!artwork) return null;

  return {
    ...artwork,
    series: getSeriesBySlug(artwork.seriesSlug),
    exhibitions: artwork.exhibitionSlugs
      ? artwork.exhibitionSlugs.map((exSlug) =>
          exhibitions.find((e) => e.slug === exSlug)
        )
      : [],
  };
}

export function getAllExhibitions() {
  // Simple reverse order or sorting by date string if needed, 
  // currently we just reverse the array as a quick proxy for most recent first
  return exhibitions.slice().reverse();
}
