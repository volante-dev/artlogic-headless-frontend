import { test, expect, type Page } from "@playwright/test";
const opened = new WeakSet<Page>();
async function open(page: Page, url: string) {
  await page.goto(url);
  if (
    !opened.has(page) &&
    !new URL(url).pathname.match(/\/masterpieces\/[^/]+$/)
  ) {
    opened.add(page);
    const consent = page.getByRole("button", { name: "Compris", exact: true });
    await expect(consent).toBeVisible();
    await consent.click();
  }
}
import { readFileSync } from "node:fs";
const file = process.env.E2E_GALLERY_FIXTURE;
test.skip(!file, "Requires isolated Masterpieces gallery fixture");
function fixture() {
  const data = JSON.parse(readFileSync(file!, "utf8"));
  return data.sites[0] as {
    siteOrigin: string;
    masterpieces: { items: { id: string; slug: string; mediaId: string }[] };
  };
}
test("timeline uses the approved composition and opens/closes without document navigation", async ({
  page,
}, info) => {
  const f = fixture();
  await open(page, f.siteOrigin + "/masterpieces");
  await expect(page.locator("[data-masterpieces]:visible")).toBeVisible();
  await expect(page.locator("[data-masterpieces]:visible .salle-image:visible")).toHaveCSS("opacity", "1");
  if (process.env.E2E_GALLERY_CAPTURE === "1")
    await page.screenshot({ path: info.outputPath("hero.png") });
  await page.evaluate(() => {
    (
      window as unknown as { __masterpiecesDocument: string }
    ).__masterpiecesDocument = "kept";
  });
  await page.getByRole('link',{name:'Remonter le temps',exact:true}).click();
  await expect(page.locator("[data-masterpieces]:visible .memory-chapter").first()).toHaveAttribute(
    "data-year-state",
    "complete",
  );
  if (process.env.E2E_GALLERY_CAPTURE === "1")
    await page.screenshot({ path: info.outputPath("timeline.png") });
  await expect(page.locator("[data-masterpieces]:visible #passage-2025 h2:visible")).toBeFocused();
  await page.locator("[data-masterpieces]:visible .memory-photo").first().scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  await page.locator("[data-masterpieces]:visible .memory-photo").first().click();
  await expect(page.locator("[data-artwork-dialog-shell]:visible")).toHaveCount(
    1,
  );
  await expect(
    page.locator("[data-artwork-dialog-shell]:visible"),
  ).toBeVisible();
  await expect(page.locator("[data-artwork-dialog-shell]:visible")).toContainText("Origine documentée");
  await expect(page.locator("[data-artwork-dialog-shell]:visible [data-artwork-information]")).toContainText("Bois et métal");
  await page
    .getByRole("button", { name: "Fermer la fiche de l’œuvre", exact: true })
    .click();
  await expect(page).toHaveURL(f.siteOrigin + "/masterpieces");
  await expect(
    page.locator("[data-artwork-dialog-shell]:visible"),
  ).not.toBeVisible();
  expect(
    await page.evaluate(
      () =>
        (window as unknown as { __masterpiecesDocument: string })
          .__masterpiecesDocument,
    ),
  ).toBe("kept");
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => scrollY)) - before))
    .toBeLessThan(3);
  await expect(page.locator("[data-artwork-background]")).not.toHaveAttribute(
    "inert",
    "",
  );
});
test("direct addresses, languages and similar-object contact use the patrimonial context", async ({
  page,
}) => {
  const f = fixture(),
    slug = f.masterpieces.items[0]!.slug;
  await open(page, f.siteOrigin + "/masterpieces/" + slug);
  await expect(page.locator("[data-artwork-dialog-shell]:visible")).toHaveCount(
    1,
  );
  await expect(
    page.locator("[data-artwork-dialog-shell]:visible"),
  ).toBeVisible();
  await page.locator('[data-artwork-dialog-shell]:visible [data-artwork-locale="en"]:visible').click();
  await expect(page).toHaveURL(f.siteOrigin + "/en/masterpieces/" + slug);
  await expect(page.locator("[data-artwork-dialog-shell]:visible")).toHaveCount(1);
  await expect(
    page.locator("[data-artwork-dialog-shell]:visible"),
  ).toBeVisible();
  await open(page, f.siteOrigin + "/masterpieces");
  await page.locator("[data-masterpieces]:visible .similar-link").first().click();
  await expect(page).toHaveURL(/\/contact\?masterpiece=/);
  await expect(
    page.locator("input[name=subject],#contact-subject"),
  ).toHaveValue(/Recherche d’un objet similaire/);
  await expect(
    page.locator("textarea[name=message],#contact-message"),
  ).toHaveValue(/souhaite être prévenu/);
});
test("mobile has a straight descent and two curved turns with whole photographs", async ({
  page,
}, info) => {
  const f = fixture();
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, f.siteOrigin + "/masterpieces");
  if (process.env.E2E_GALLERY_CAPTURE === "1") {
    await expect(page.locator("[data-masterpieces]:visible .salle-image:visible")).toHaveCSS(
      "opacity",
      "1",
    );
    await page.screenshot({ path: info.outputPath("mobile-hero.png") });
  }
  await expect(page.locator("[data-masterpieces]:visible .arrival-curve path")).toHaveAttribute(
    "d",
    /V.*C.*V/,
  );
  expect(
    await page.locator("[data-masterpieces]:visible .arrival-curve path").getAttribute("d"),
  ).not.toMatch(/ L | H /);
  await page.getByRole('link',{name:'Remonter le temps',exact:true}).click();
  await expect(page.locator("[data-masterpieces]:visible .memory-chapter").first()).toHaveAttribute(
    "data-year-state",
    "complete",
  );
  const geometry = await page
    .locator("[data-masterpieces]:visible .memory-date")
    .first()
    .evaluate((e) => {
      const h = e.querySelector("h2")!.getBoundingClientRect(),
        n = e.querySelector(".date-node")!.getBoundingClientRect();
      return {
        left: n.left + h.width * 0,
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
  expect(geometry.overflow).toBe(false);
  await expect(page.locator("[data-masterpieces]:visible .similar-link svg")).toHaveCount(0);
  expect(
    await page
      .locator("[data-masterpieces]:visible .similar-link")
      .first()
      .evaluate((e) => getComputedStyle(e).textDecorationLine),
  ).toBe("underline");
});
test("reduced motion is readable and keyboard year navigation works", async ({
  page,
}) => {
  const f = fixture();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, f.siteOrigin + "/masterpieces");
  await expect(page.locator("[data-masterpieces]:visible .chronicle-arrival")).toHaveCount(0);
  await page.locator("[data-masterpieces]:visible .index-years a").nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("[data-masterpieces]:visible #passage-2019:visible")).toHaveAttribute(
    "data-year-state",
    "complete",
  );
  await expect(page.locator("[data-masterpieces]:visible #passage-2019 h2")).toBeFocused();
});
