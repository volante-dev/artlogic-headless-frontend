import {test,expect} from "@playwright/test";
import {instagramImages,scrollStrip,stripFixture} from "./instagram-strip-helpers";
test.skip(process.env.E2E_INSTAGRAM_STRIP!=="true","Requires isolated Instagram fixtures.");
test("confirmed loss of account authority removes every occurrence on one page refresh",async({page,context})=>{
 await instagramImages(context);await page.setViewportSize({width:1440,height:900});await page.goto("/");const strip=await scrollStrip(page);await expect(strip.locator("a")).toHaveCount(15);await expect(strip.locator("[data-instagram-ring]")).toHaveAttribute("data-instagram-ring","true");
 // Read the actual synthetic placement before simulating a page resume.
 const backend=stripFixture().backendOrigin!;const core=await page.request.get(backend+"/v1/public/presentation?pageKey=home&locale=fr");expect(core.ok()).toBeTruthy();const releaseId=(await core.json()).releaseId;
 const response=await page.request.get(backend+"/v1/public/presentation/instagram?"+new URLSearchParams({releaseId,pageKey:"home",locale:"fr"}));expect(response.ok()).toBeTruthy();const projection=await response.json();projection.feed={state:"suspended",sourceEpoch:null,revision:null,verifiedAt:null,validUntil:null,items:[]};
 let requests=0;await page.route("**/api/presentation/instagram?*",route=>{requests++;return route.fulfill({json:{schemaVersion:1,requestedReleaseId:releaseId,projection}});});
 await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent("pageshow",{persisted:true})));await expect(page.locator("[data-instagram-strip]")).toHaveCount(0);expect(requests).toBe(1);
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
