import {test,expect} from "@playwright/test";

for(const width of [1440,390])test("Instagram strip has compact spacing and an icon-only control on the images at "+width,async({page},info)=>{
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=sections-instagramstrip--complete&viewMode=story&globals=locale:fr;width:"+width);
 const strip=page.locator("[data-instagram-strip]"),track=strip.locator("[data-instagram-track]"),button=strip.locator("[data-instagram-control]");
 await expect(track).toHaveAttribute("data-instagram-ring","true");
 await expect(track).toHaveCSS("column-gap",width<768?"8px":"2px");
 await expect(track).toHaveCSS("row-gap",width<768?"8px":"2px");
 await expect(button).toHaveAccessibleName(/pause/i);
 await expect(button).toHaveText("");
 const bounds=(await track.boundingBox())!,control=(await button.boundingBox())!;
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
