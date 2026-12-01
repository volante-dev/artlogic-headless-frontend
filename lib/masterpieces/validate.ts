import {
  copyKeys,
  type MasterpiecesCopy,
  type MasterpieceItem,
  type MasterpiecesFeed,
  type MasterpieceDetail,
} from "./types";
import type { ArtworkAddress } from "../artworks/addresses";
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i,
  slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function fail(): never {
  throw new Error("invalid_masterpieces_response");
}
function record(v: unknown): Record<string, unknown> {
  if (!v || typeof v !== "object" || Array.isArray(v)) fail();
  return v as Record<string, unknown>;
}
function copy(v: unknown): MasterpiecesCopy {
  const r = record(v);
  if (
    Object.entries(r).some(
      ([k, v]) =>
        !copyKeys.includes(k as (typeof copyKeys)[number]) ||
        typeof v !== "string" ||
        v.length > 5000,
    )
  )
    fail();
  return r as MasterpiecesCopy;
}
export function parseMasterpieceItem(
  v: unknown,
  locale: string,
): MasterpieceItem {
  const r = record(v);
  if (
    typeof r.id !== "string" ||
    !uuid.test(r.id) ||
    typeof r.slug !== "string" ||
    r.slug.length > 80 ||
    !slug.test(r.slug) ||
    (r.passageYear !== null &&
      (!Number.isInteger(r.passageYear) ||
        Number(r.passageYear) < 1000 ||
        Number(r.passageYear) > 9999)) ||
    !Number.isInteger(r.position)
  )
    fail();
  for (const field of [
    "title",
    "artist",
    "year",
    "medium",
    "dimensions",
    "description",
    "provenance",
    "exhibitions",
    "bibliography",
  ])
    if (
      r[field] !== null &&
      (typeof r[field] !== "string" || r[field].length > 20000)
    )
      fail();
  if (!Array.isArray(r.media) || !r.media.length || r.media.length > 30) fail();
  for (const photo of r.media) {
    const m = record(photo);
    if (
      typeof m.id !== "string" ||
      !uuid.test(m.id) ||
      ![m.width, m.height].every(
        (n) => Number.isInteger(n) && Number(n) > 0 && Number(n) <= 50000,
      ) ||
      (m.alt !== null && typeof m.alt !== "string")
    )
      fail();
  }
  const a = record(r.publicAddress);
  if (
    a.artworkId !== r.id ||
    a.locale !== locale ||
    a.slug !== r.slug ||
    !Array.isArray(a.alternates)
  )
    fail();
  for (const entry of [
    { locale: a.locale, path: a.canonicalPath, slug: a.slug },
    ...a.alternates,
  ]) {
    const e = record(entry);
    if (
      typeof e.locale !== "string" ||
      !/^([a-z]{2,3})(-[a-z0-9]{2,8})*$/.test(e.locale) ||
      e.slug !== r.slug ||
      (e.path !== "/masterpieces/" + r.slug &&
        e.path !== "/" + e.locale + "/masterpieces/" + r.slug)
    )
      fail();
  }
  return {
    ...r,
    publicAddress: a as unknown as ArtworkAddress,
  } as unknown as MasterpieceItem;
}
export function parseMasterpiecesFeed(
  v: unknown,
  locale: string,
): MasterpiecesFeed {
  const r = record(v),
    c = record(r.configuration);
  if (
    r.version !== 1 ||
    r.locale !== locale ||
    !Array.isArray(r.items) ||
    r.items.length > 10000 ||
    typeof c.showInNavigation !== "boolean" ||
    (c.heroId !== null &&
      (typeof c.heroId !== "string" || !uuid.test(c.heroId)))
  )
    fail();
  const translations = Object.fromEntries(
      Object.entries(record(c.translations)).map(([code, text]) => [
        code,
        copy(text),
      ]),
    ),
    items = r.items.map((item) => parseMasterpieceItem(item, locale));
  if (new Set(items.map((i) => i.id)).size !== items.length) fail();
  return {
    version: 1,
    locale,
    configuration: {
      showInNavigation: c.showInNavigation,
      heroId: c.heroId as string | null,
      translations,
    },
    items,
  };
}
export function parseMasterpieceDetail(
  v: unknown,
  locale: string,
): MasterpieceDetail {
  const r = record(v),
    item = parseMasterpieceItem(v, locale),
    e = record(r.experience);
  if (
    e.scope !== "public" ||
    e.locale !== locale ||
    record(e.artwork).id !== item.id ||
    e.availableForSale !== false
  )
    fail();
  return {
    ...item,
    copy: copy(r.copy),
    experience: {
      scope: "public",
      locale,
      artwork: {
        id: item.id,
        slug: item.slug,
        title: item.title,
        artist: item.artist,
        year: item.year,
        medium: item.medium,
        dimensions: item.dimensions,
        media: item.media,
        publicAddress: item.publicAddress,
      },
      description:
        [item.description, item.exhibitions, item.bibliography]
          .filter(Boolean)
          .join("\n\n") || null,
      descriptionLocale: locale,
      presentationReleaseId: null,
      catalogRevision: 0,
      availableForSale: false,
      importedProvenance:
        e.importedProvenance as MasterpieceDetail["experience"]["importedProvenance"],
      importedProvenanceLocale: locale,
      heroFocus: e.heroFocus as MasterpieceDetail["experience"]["heroFocus"],
    },
  };
}
