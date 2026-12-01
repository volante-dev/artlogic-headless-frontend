import { parseMasterpieceDetail } from "./validate";
import { ArtworkReadError } from "../artworks/browser";
export async function readMasterpieceExperience(
  reference: string,
  locale: string,
  signal: AbortSignal,
) {
  const response = await fetch(
    "/api/masterpieces/" +
      encodeURIComponent(reference) +
      "?" +
      new URLSearchParams({ locale }),
    { signal, cache: "no-store" },
  );
  if (!response.ok) {
    await response.body?.cancel();
    throw new ArtworkReadError(response.status === 404 ? 404 : 503);
  }
  return parseMasterpieceDetail(await response.json(), locale).experience;
}
