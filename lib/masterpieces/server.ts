import "server-only";
import { cache } from "react";
import {loadConfig} from "../config/env";
import { publicJson, publicFetch, PublicApiError } from "../api/client";
import { parseMasterpiecesFeed, parseMasterpieceDetail } from "./validate";
function requireMasterpieces(){if(loadConfig().MASTERPIECES_RENDER_ENABLED!=="true")throw new PublicApiError(404,"not_found");}
export const loadMasterpieces = cache(async (locale: string) => {
  requireMasterpieces();
  return parseMasterpiecesFeed(
    await publicJson(
      "/v1/public/masterpieces?" + new URLSearchParams({ locale }),
    ),
    locale,
  );
});
export const loadMasterpiece = cache(
  async (reference: string, locale: string) => {
    requireMasterpieces();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(reference) || reference.length > 80)
      throw new PublicApiError(404, "not_found");
    return parseMasterpieceDetail(
      await publicJson(
        "/v1/public/masterpieces/" +
          reference +
          "?" +
          new URLSearchParams({ locale }),
      ),
      locale,
    );
  },
);
export const loadMasterpiecesLink = cache(
  async (locale: string, defaultLocale: string) => {
    if(loadConfig().MASTERPIECES_RENDER_ENABLED!=="true")return null;
    try {
      const response = await publicFetch(
        "/v1/public/masterpieces/capabilities",
      );
      if (!response.ok) {
        await response.body?.cancel();
        return null;
      }
      const c = await response.json();
      if (
        c?.version !== 1 ||
        c.supported !== true ||
        c.published !== true ||
        c.showInNavigation !== true
      )
        return null;
      const label = c.labels?.[locale] ?? c.labels?.[defaultLocale];
      return typeof label === "string" && label.trim() && label.length <= 240
        ? {
            href:
              (locale === defaultLocale ? "" : "/" + locale) + "/masterpieces",
            label,
          }
        : null;
    } catch {
      return null;
    }
  },
);
