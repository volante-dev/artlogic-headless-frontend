import {test,expect} from "@playwright/test";

for(const width of [1440,390])test("Instagram strip has compact spacing and an icon-only control on the images at "+width,async({page},info)=>{
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=sections-instagramstrip--complete&viewMode=story&globals=locale:fr;width:"+width);
 const strip=page.locator("[data-instagram-strip]"),track=strip.locator("[data-instagram-track]"),button=strip.locator("[data-instagram-control]");
 await expect(track).toHaveAttribute("data-instagram-ring","true");
 await expect(strip.locator("[data-instagram-entrance]")).toHaveAttribute("data-instagram-entrance","complete");
 await expect(track).toHaveCSS("column-gap",width<768?"8px":"2px");
 await expect(track).toHaveCSS("row-gap",width<768?"8px":"2px");
 await expect(button).toHaveAccessibleName(/pause/i);
 await expect(button).toHaveText("");
 await expect(button).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
 await expect(button).toHaveCSS("color","rgb(255, 255, 255)");
 const shade=await button.evaluate(el=>getComputedStyle(el,"::before").backgroundImage);
 expect(shade).toContain("radial-gradient");
 const bounds=(await track.boundingBox())!,control=(await button.boundingBox())!;
 const tiles=await track.locator("[data-instagram-item]").evaluateAll(nodes=>nodes.map(n=>{const b=n.getBoundingClientRect();return {width:b.width,height:b.height,y:b.y};}));
 for(const tile of tiles)expect(tile.width/tile.height).toBeCloseTo(.8,2);
 const rows=[...new Set(tiles.map(t=>t.y))].sort((a,b)=>a-b);
 expect(rows).toHaveLength(width<768?2:1);
 if(width<768){expect(rows[1]!-rows[0]!-tiles[0]!.height).toBeCloseTo(8,0);expect(bounds.height/844).toBeCloseTo(.66,2);}
 expect(control.width).toBe(44);expect(control.height).toBe(44);
 expect(bounds.x+bounds.width-control.x-control.width).toBeCloseTo(12,0);
 expect(bounds.y+bounds.height-control.y-control.height).toBeCloseTo(12,0);
 const item=track.locator("[data-instagram-item]").nth(1);
 async function x(){return (await item.boundingBox())!.x;}
 if(width===1440){
  // The section padding is not part of the hover target.
  await page.mouse.move(bounds.x+100,bounds.y-10);
  const start=await x();await expect.poll(x).toBeLessThan(start-5);
  // Hover a visible image, then leave it for the section's padding.
  await page.mouse.move(bounds.x+100,bounds.y+100);
  await page.waitForTimeout(100);const stopped=await x();
  await page.waitForTimeout(400);expect(await x()).toBeCloseTo(stopped,0);
  await page.mouse.move(bounds.x+100,bounds.y+bounds.height+10);
  await expect.poll(x).toBeLessThan(stopped-5);
 }
 await button.click();await expect(button).toHaveAttribute("aria-pressed","true");
 await expect(button).toHaveText("");
 await expect(button).not.toHaveAccessibleName(/pause/i);
 await page.mouse.move(1,1);
 const paused=await x();await page.waitForTimeout(400);expect(await x()).toBeCloseTo(paused,0);
 await strip.screenshot({path:info.outputPath("instagram-strip-"+width+".png")});
 await button.click();await expect(button).toHaveAttribute("aria-pressed","false");
 await page.mouse.move(1,1);await expect.poll(x).toBeLessThan(paused-5);
});

for(const width of [1440,390])test("Instagram preserves portrait ratio without automatic motion at "+width,async({page})=>{
 await page.setViewportSize({width,height:844});
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/iframe.html?id=sections-instagramstrip--complete&viewMode=story&globals=locale:fr;width:"+width);
 const track=page.locator("[data-instagram-track]");
 await expect(track).toHaveAttribute("data-instagram-ring","false");
 await expect(track.locator("a")).toHaveCount(15);
 const tiles=await track.locator("[data-instagram-item]").evaluateAll(nodes=>nodes.map(n=>{const b=n.getBoundingClientRect();return {width:b.width,height:b.height,y:b.y};}));
 for(const tile of tiles)expect(tile.width/tile.height).toBeCloseTo(.8,2);
 const rows=[...new Set(tiles.map(t=>t.y))].sort((a,b)=>a-b);expect(rows).toHaveLength(width<768?2:1);
 if(width<768)expect(rows[1]!-rows[0]!-tiles[0]!.height).toBeCloseTo(8,0);
});

for(const width of [1440,390])test("Instagram reveals the decoded first window on scroll once at "+width,async({page})=>{
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=sections-instagramstrip--scroll-entrance&viewMode=story&globals=locale:fr;width:"+width);
 const viewport=page.locator("[data-instagram-entrance]"),track=page.locator("[data-instagram-track]");
 const first=track.locator("[data-instagram-post]").first();
 await expect(viewport).toHaveAttribute("data-instagram-entrance","pending");
 await expect(first).toHaveCSS("opacity","0");
 await expect(track).toHaveAttribute("data-instagram-ring","false");
 await track.scrollIntoViewIfNeeded();
 await expect(viewport).toHaveAttribute("data-instagram-entrance","running");
 // The entrance targets the link, not the ring-positioned list item.
 const intermediate=await first.evaluate(link=>({opacity:Number(getComputedStyle(link).opacity),imageReady:link.querySelector("img")?.dataset.instagramImageReady,transform:getComputedStyle(link).transform}));
 expect(intermediate.opacity).toBeLessThan(1);expect(intermediate.imageReady).toBe("true");expect(intermediate.transform).not.toBe("none");
 await expect(viewport).toHaveAttribute("data-instagram-entrance","complete");
 await expect(first).toHaveCSS("opacity","1");await expect(first).toHaveCSS("transform","none");
 await expect(track).toHaveAttribute("data-instagram-ring","true");
 await page.evaluate(()=>scrollTo(0,0));await track.scrollIntoViewIfNeeded();
 await expect(viewport).toHaveAttribute("data-instagram-entrance","complete");await expect(first).toHaveCSS("opacity","1");
});
test("Reduced-motion visitors see the scroll story immediately",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/iframe.html?id=sections-instagramstrip--scroll-entrance&viewMode=story&globals=locale:fr;width:390");
 const viewport=page.locator("[data-instagram-entrance]"),track=page.locator("[data-instagram-track]");
 await expect(viewport).toHaveAttribute("data-instagram-entrance","complete");
 await track.scrollIntoViewIfNeeded();await expect(track.locator("a").first()).toHaveCSS("opacity","1");
 await expect(track).toHaveAttribute("data-instagram-ring","false");
});


import {instagramFixture} from "../fixtures/instagram-strip";
for(const story of ["initial-read-recovery","empty-feed-recovery"] as const)test(`recovers ${story} without reloading core content`,async({page})=>{
 let calls=0;await page.route("https://link-bio-images.example.test/**",route=>route.fulfill({path:"public/demo/gallery-mobile/main.webp",contentType:"image/webp"}));
 await page.route("**/api/presentation/instagram?*",route=>{calls++;const projection=instagramFixture();return calls===1?route.fulfill({status:503,json:{error:{code:"instagram_unavailable"}}}):route.fulfill({json:{schemaVersion:1,requestedReleaseId:projection.releaseId,projection}});});
 await page.goto(`/iframe.html?id=sections-instagramstrip--${story}&viewMode=story&globals=locale:fr`);
 const core=page.locator('[id="00000000-0000-4000-8000-000000000099"]');await expect(core).toBeVisible();await core.evaluate(n=>n.setAttribute("data-initial-core","yes"));
 await expect(page.locator("[data-instagram-post]")).toHaveCount(15,{timeout:15000});await expect(core).toHaveAttribute("data-initial-core","yes");expect(calls).toBe(2);
 await expect(page.locator("[data-instagram-strip]")).toBeVisible();
});
test("does not add a previously unknown strip from an incompatible release",async({page})=>{
 let calls=0;await page.route("**/api/presentation/instagram?*",route=>{calls++;const projection=instagramFixture(),requestedReleaseId=projection.releaseId;projection.releaseId="00000000-0000-4000-8000-000000000098";return route.fulfill({json:{schemaVersion:1,requestedReleaseId,projection}});});
 await page.goto("/iframe.html?id=sections-instagramstrip--initial-read-recovery&viewMode=story&globals=locale:fr");
 await expect(page.getByText("Contenu de la page",{exact:true})).toBeVisible();await expect.poll(()=>calls).toBe(1);await page.waitForTimeout(2000);await expect(page.locator("[data-instagram-strip]")).toHaveCount(0);expect(calls).toBe(1);
});

for(const width of [390,1440])test("defers the offscreen Instagram window and progressively warms only the approaching tiles at "+width,async({page})=>{
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=sections-instagramstrip--deferred-below-fold&viewMode=story&globals=locale:fr;width:"+width);
 const strip=page.locator("[data-instagram-strip]"),track=strip.locator("[data-instagram-track]");
 await expect(track.locator("img")).toHaveCount(15);
 await expect(track.locator("img[src]")).toHaveCount(0);
 await page.waitForTimeout(500);await expect(track.locator("img[src]")).toHaveCount(0);
 await track.scrollIntoViewIfNeeded();
 await expect(track).toHaveAttribute("data-instagram-ring","true");
 await expect(strip.locator("[data-instagram-entrance]")).toHaveAttribute("data-instagram-entrance","complete");
 const initial=await track.locator("img[src]").count();expect(initial).toBeGreaterThan(0);expect(initial).toBeLessThan(15);
 await expect.poll(()=>track.locator("img[data-instagram-image-ready=true]").count()).toBeGreaterThanOrEqual(Math.min(initial,2));
 await expect(track.locator("a")).toHaveCount(15);
});
