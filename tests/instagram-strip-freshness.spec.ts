import {test,expect} from "@playwright/test";
import {instagramImages,scrollStrip} from "./instagram-strip-helpers";
test.skip(process.env.E2E_INSTAGRAM_STRIP!=="true","Requires isolated Instagram fixtures.");
test("confirmed loss of account authority removes every occurrence on one page refresh",async({page,context})=>{
 await instagramImages(context);await page.clock.install();await page.setViewportSize({width:1440,height:900});await page.goto("/");const strip=await scrollStrip(page);await expect(strip.locator("a")).toHaveCount(15);
 let requests=0;await page.route("**/api/presentation/instagram?*",async route=>{requests++;const response=await route.fetch();const envelope=await response.json();envelope.projection.feed={state:"suspended",sourceEpoch:null,revision:null,verifiedAt:null,validUntil:null,items:[]};await route.fulfill({json:envelope});});
 await page.clock.fastForward(61000);await expect(page.locator("[data-instagram-strip]")).toHaveCount(0);expect(requests).toBe(1);
});
test("failed recurring read never renews proof; existing content expires locally",async({page,context})=>{
 await instagramImages(context);await page.clock.install();await page.goto("/");const strip=await scrollStrip(page);await expect(strip.locator("a")).toHaveCount(15);
 await page.route("**/api/presentation/instagram?*",route=>route.fulfill({status:503,json:{error:{code:"instagram_unavailable"}}}));
 await page.clock.fastForward(241000);await expect(page.locator("[data-instagram-strip]")).toHaveCount(0);
});
test("failed coherent recovery hides the strip without reloading the page",async({page,context})=>{
 await instagramImages(context);await page.clock.install();await page.goto("/");const strip=await scrollStrip(page);await expect(strip.locator("a")).toHaveCount(15);
 await page.evaluate(()=>{document.body.dataset.instagramSamePage="true";});await page.route("**/api/presentation/instagram?*",route=>route.fulfill({status:409,json:{error:{code:"instagram_release_changed"}}}));
 await page.clock.fastForward(61000);await expect(page.locator("[data-instagram-strip]")).toHaveCount(0);expect(await page.locator("body").getAttribute("data-instagram-same-page")).toBe("true");
});
