import {test,expect} from "@playwright/test";
import {firstStrip,instagramImages,scrollStrip,stripFixture} from "./instagram-strip-helpers";
test.skip(process.env.E2E_INSTAGRAM_STRIP!=="true","Requires isolated Instagram fixtures.");
test.beforeEach(async({context})=>{await instagramImages(context);});
test("native original destinations, fifteen recent unique identities, no Meta resource before click",async({page,context})=>{
 const external:string[]=[];page.on("request",r=>{if(/https:\/\/(?:[^/]+\.)?(?:instagram\.com|facebook\.com|fbcdn\.net)\//.test(r.url()))external.push(r.url());});
 await page.setViewportSize({width:1440,height:900});await page.goto("/");const strip=await scrollStrip(page),links=strip.locator("[data-instagram-post]");
 await expect(links).toHaveCount(15);
 const ids=await links.evaluateAll(nodes=>nodes.map(n=>n.getAttribute("data-instagram-post")));expect(new Set(ids).size).toBe(15);
 const expected=stripFixture().stripPosts;expect(expected?.length).toBeGreaterThanOrEqual(15);expect(ids).toEqual(expected!.slice(0,15));
 const attrs=await links.evaluateAll(nodes=>nodes.map(n=>({href:n.getAttribute("href"),target:n.getAttribute("target"),rel:n.getAttribute("rel"),label:n.getAttribute("aria-label")})));
 expect(attrs.every(x=>/^https:\/\/www\.instagram\.com\/(p|reel|tv)\/[A-Za-z0-9_-]+\/$/.test(x.href??"")&&x.target==="_blank"&&x.rel?.includes("noopener")&&x.label)).toBe(true);
 await expect(strip.locator("iframe,video")).toHaveCount(0);expect(external).toEqual([]);
 await links.nth(12).focus();await expect(links.nth(12)).toBeFocused();const frame=await strip.locator("[data-instagram-track]").boundingBox(),box=await links.nth(12).boundingBox();expect(box!.x).toBeGreaterThanOrEqual(frame!.x-1);expect(box!.x+box!.width).toBeLessThanOrEqual(frame!.x+frame!.width+1);
 await context.route("https://www.instagram.com/**",r=>r.fulfill({contentType:"text/html",body:"Synthetic destination"}));const popup=page.waitForEvent("popup");await links.nth(12).press("Enter");const next=await popup;await expect(next).toHaveURL(attrs[12]!.href!);await next.close();
});
test("desktop full bleed and one slow ring; pause retains phase",async({page})=>{
 for(const width of [768,1440,1920]){
  await page.setViewportSize({width,height:900});await page.goto("/");const strip=await scrollStrip(page),track=strip.locator("[data-instagram-track]");
  await expect(track).toHaveAttribute("data-instagram-ring","true");await expect(strip.locator("[data-instagram-entrance]")).toHaveAttribute("data-instagram-entrance","complete");const b=await track.boundingBox();expect(b!.width).toBeCloseTo(width,0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const item=track.locator("[data-instagram-item]").first(),start=await item.boundingBox();expect(start!.width/start!.height).toBeCloseTo(.8,2);await page.waitForTimeout(750);const end=await item.boundingBox();expect(start!.x-end!.x).toBeGreaterThan(start!.width*.025);expect(start!.x-end!.x).toBeLessThan(start!.width*.085);
  const pause=strip.locator("[data-instagram-control]");await pause.click();await page.mouse.move(1,1);const frozen=await item.boundingBox();await page.waitForTimeout(500);expect((await item.boundingBox())!.x).toBeCloseTo(frozen!.x,0);
 }
});
test("without JavaScript and reduced movement, native manual links remain available",async({page,browser,baseURL})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");const track=firstStrip(page).locator("[data-instagram-track]");await expect(track).toHaveAttribute("data-instagram-ring","false");await expect(track.locator("a")).toHaveCount(15);await track.locator("a").last().focus();await expect(track.locator("a").last()).toBeFocused();
 const context=await browser.newContext({javaScriptEnabled:false});try{await instagramImages(context);const nojs=await context.newPage();await nojs.goto(baseURL+"/");await expect(firstStrip(nojs).locator("a")).toHaveCount(15);await expect(firstStrip(nojs).locator("[data-instagram-track]")).toHaveAttribute("data-instagram-ring","false");}finally{await context.close();}
});
test("locale transport keeps the old response closed and negotiates the scoped extension alone",async({request})=>{
 const url="/api/site-locale?pageKey=home&locale=en",headers={"X-Artwork-Address-Contract":"1","X-Footer-Location-Contract":"1","X-Presentation-Team":"1"};
 const old=await request.get(url,{headers});expect(old.status()).toBe(200);const oldPayload=await old.json();expect(oldPayload.presentation).not.toHaveProperty("instagramExtension");
 const next=await request.get(url,{headers:{...headers,"X-Presentation-Instagram":"1"}});expect(next.status()).toBe(200);const newer=await next.json(),projection=newer.presentation.instagramExtension;
 expect(projection).toMatchObject({scope:"public",locale:"en",pageKey:"home",releaseId:newer.presentation.releaseId});expect(projection.placements).toHaveLength(2);expect(projection.feed.items).toHaveLength(15);expect(projection).not.toHaveProperty("source");
 const unsupported=await request.get(url,{headers:{...headers,"X-Presentation-Instagram":"2"}});expect(unsupported.status()).toBe(400);
 const noPlacement=await request.get("/api/presentation/instagram?pageKey=expertise&locale=en&releaseId="+projection.releaseId);expect(noPlacement.status()).toBe(200);expect(await noPlacement.json()).toMatchObject({schemaVersion:1,requestedReleaseId:projection.releaseId,projection:{placements:[],feed:null,resolvedTeamPlacement:null}});
});
