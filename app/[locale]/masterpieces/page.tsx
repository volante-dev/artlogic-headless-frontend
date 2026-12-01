import { Suspense } from "react";
import type { Metadata } from "next";
import { randomUUID } from "node:crypto";
import { loadMasterpieces } from "@/lib/masterpieces/server";
import { masterpieceCopy } from "@/lib/masterpieces/types";
import { loadSiteContent } from "@/lib/i18n/load-site-content";
import { loadHeaderRouteContext } from "@/lib/header/load-route-context";
import { HeaderRouteCommit } from "@/components/header/HeaderRouteCommit";
import { OriginFreshnessBeacon } from "@/components/artworks/OriginFreshnessBeacon";
import { Masterpieces } from "@/components/masterpieces/Masterpieces";
import { SiteLoading } from "@/components/SiteLoading";
import { PublicApiError } from "@/lib/api/client";
async function Content() {
  const site = await loadSiteContent();
  let feed;
  try {
    feed = await loadMasterpieces(site.locale);
  } catch (error) {
    if (
      !(error instanceof PublicApiError) ||
      ![404, 503].includes(error.status)
    )
      throw error;
  }
  const snapshot = await loadHeaderRouteContext();
  if (!feed)
    return (
      <section>
        <h1>{site.messages["catalog.unavailableTitle"]}</h1>
        <p>{site.messages["catalog.errorMessage"]}</p>
        <HeaderRouteCommit snapshot={snapshot} />
      </section>
    );
  return (
    <>
      <Masterpieces feed={feed} />
      <OriginFreshnessBeacon nonce={randomUUID()} />
      <HeaderRouteCommit snapshot={snapshot} />
    </>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<SiteLoading />}>
      <Content />
    </Suspense>
  );
}
export async function generateMetadata(): Promise<Metadata> {
  const site = await loadSiteContent();
  try {
    const feed = await loadMasterpieces(site.locale),
      copy = masterpieceCopy(feed, site.policy.defaultLocale),
      path =
        (site.locale === site.policy.defaultLocale ? "" : "/" + site.locale) +
        "/masterpieces";
    return {
      title: copy.title + " | " + site.siteName,
      description: copy.seoDescription || copy.introduction || site.description,
      alternates: {
        canonical: new URL(path, site.siteOrigin).href,
        languages: Object.fromEntries(
          site.policy.locales.map(({ code }) => [
            code,
            new URL(
              (code === site.policy.defaultLocale ? "" : "/" + code) +
                "/masterpieces",
              site.siteOrigin,
            ).href,
          ]),
        ),
      },
    };
  } catch {
    return { robots: { index: false, follow: false } };
  }
}
