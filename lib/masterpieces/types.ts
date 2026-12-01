import type { GalleryExperience } from "../artworks/types";
import type { ArtworkAddress } from "../artworks/addresses";
export const copyKeys = [
  "title",
  "navLabel",
  "heading",
  "introduction",
  "seoDescription",
  "exploreLabel",
  "yearIndexLabel",
  "undatedLabel",
  "viewLabel",
  "similarLabel",
  "similarSubject",
  "similarMessage",
] as const;
export type MasterpiecesCopy = Partial<
  Record<(typeof copyKeys)[number], string>
>;
export interface MasterpieceItem {
  id: string;
  slug: string;
  passageYear: number | null;
  position: number;
  title: string | null;
  artist: string | null;
  year: string | null;
  medium: string | null;
  dimensions: string | null;
  description: string | null;
  provenance: string | null;
  exhibitions: string | null;
  bibliography: string | null;
  media: GalleryExperience["artwork"]["media"];
  publicAddress: ArtworkAddress;
}
export interface MasterpiecesFeed {
  version: 1;
  locale: string;
  configuration: {
    showInNavigation: boolean;
    heroId: string | null;
    translations: Record<string, MasterpiecesCopy>;
  };
  items: MasterpieceItem[];
}
export interface MasterpieceDetail extends MasterpieceItem {
  experience: GalleryExperience;
  copy: MasterpiecesCopy;
}
export function masterpieceCopy(feed: MasterpiecesFeed, defaultLocale: string) {
  return {
    ...feed.configuration.translations[defaultLocale],
    ...feed.configuration.translations[feed.locale],
  };
}
