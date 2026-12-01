import "server-only";
import { Suspense, cache } from "react";
import type { Metadata } from "next";
import { loadSiteContent } from "../i18n/load-site-content";
import { getPublicPresentation } from "../presentation/client";
import { loadMasterpiece } from "./server";
import { ArtworkRouteFrame } from "../../components/artworks/ArtworkRouteFrame";
import { ArtworkRouteState } from "../../components/artworks/ArtworkRouteState";
import { ArtworkFreshnessBoundary } from "../../components/artworks/ArtworkFreshnessBoundary";
import { PublicApiError } from "../api/client";
const document = cache(async (ref: string, locale: string) => {
  const [detail, presentation] = await Promise.all([
    loadMasterpiece(ref, locale),
    getPublicPresentation("artworkDetail", locale),
  ]);
  return { detail, presentation };
});
type Props = { params: Promise<{ locale: string; masterpieceRef: string }> };
async function Frame({
  params,
  children,
}: Props & { children: React.ReactNode }) {
  const { masterpieceRef } = await params,
    site = await loadSiteContent();
  let address;
  try {
    address = (await document(masterpieceRef, site.locale)).detail
      .publicAddress;
  } catch (error) {
    if (
      !(error instanceof PublicApiError) ||
      ![404, 503].includes(error.status)
    )
      throw error;
  }
  return (
    <ArtworkRouteFrame
      reference={masterpieceRef}
      publicAddress={address}
      locale={site.locale}
      messages={site.messages}
    >
      {children}
    </ArtworkRouteFrame>
  );
}
export function MasterpieceLayout(
  props: Props & { children: React.ReactNode },
) {
  return (
    <Suspense
      fallback={
        <ArtworkRouteFrame>
          <ArtworkRouteState />
        </ArtworkRouteFrame>
      }
    >
      <Frame {...props} />
    </Suspense>
  );
}
async function Content({ params }: Props) {
  const { masterpieceRef } = await params,
    site = await loadSiteContent();
  let data;
  try {
    data = await document(masterpieceRef, site.locale);
  } catch (error) {
    if (!(error instanceof PublicApiError) || error.status !== 404) throw error;
  }
  if (!data) return <ArtworkRouteState status="unavailable" />;
  return (
    <ArtworkFreshnessBoundary
      collection="masterpieces"
      initial={{
        ...data.detail.experience,
        presentationReleaseId: data.presentation.releaseId,
      }}
      presentation={data.presentation}
      siteName={site.siteName}
    />
  );
}

export function MasterpiecePage(props: Props) {
  return (
    <Suspense fallback={<ArtworkRouteState />}>
      <Content {...props} />
    </Suspense>
  );
}
export async function generateMasterpieceMetadata({
  params,
}: Props): Promise<Metadata> {
  const { masterpieceRef } = await params,
    site = await loadSiteContent();
  try {
    const { detail: d } = await document(masterpieceRef, site.locale);
    return {
      title:
        (d.title ?? site.messages["artwork.untitled"]) + " | " + site.siteName,
      description: d.description || d.artist || site.description,
      alternates: {
        canonical: new URL(d.publicAddress.canonicalPath, site.siteOrigin).href,
        languages: Object.fromEntries(
          d.publicAddress.alternates.map((a) => [
            a.locale,
            new URL(a.path, site.siteOrigin).href,
          ]),
        ),
      },
      openGraph: {
        images: d.media[0]
          ? [
              {
                url: "/media/" + d.media[0].id,
                width: d.media[0].width,
                height: d.media[0].height,
              },
            ]
          : [],
      },
    };
  } catch {
    return { robots: { index: false, follow: false } };
  }
}
