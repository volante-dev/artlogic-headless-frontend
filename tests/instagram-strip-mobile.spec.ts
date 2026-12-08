import {test,expect} from "@playwright/test";
import {instagramImages,scrollStrip} from "./instagram-strip-helpers";
test.skip(process.env.E2E_INSTAGRAM_STRIP!=="true","Requires isolated Instagram fixtures.");
test.beforeEach(async({context})=>{await instagramImages(context);});
for(const width of [320,375,390,430])test("two offset, non-overlapping rows at "+width,async({page},info)=>{
 await page.setViewportSize({width,height:844});await page.goto("/");const strip=await scrollStrip(page),track=strip.locator("[data-instagram-track]");await expect(track).toHaveAttribute("data-instagram-ring","true");await expect(strip.locator("[data-instagram-entrance]")).toHaveAttribute("data-instagram-entrance","complete");
 const box=await track.boundingBox();expect(box!.width).toBeCloseTo(width,0);expect(box!.height/844).toBeGreaterThanOrEqual(.60);expect(box!.height/844).toBeLessThanOrEqual(.70);
 const read=()=>track.locator("[data-instagram-item]").evaluateAll(nodes=>nodes.map(n=>{const b=n.getBoundingClientRect();return {x:b.x,y:b.y,width:b.width,height:b.height,row:Number((n as HTMLElement).dataset.instagramRow)};}));
 const b=await read();expect(new Set(b.map(n=>n.y)).size).toBe(2);
 for(const item of b)expect(item.width/item.height).toBeCloseTo(.8,2);
 expect(Math.max(...b.map(n=>n.y))-Math.min(...b.map(n=>n.y))).toBeCloseTo(b[0]!.height+8,0);
 const pitch=b[0]!.width+8,delta=Math.abs(b.find(v=>v.row===0)!.x-b.find(v=>v.row===1)!.x)%pitch;expect(delta/b[0]!.width).toBeGreaterThanOrEqual(.4);expect(delta/b[0]!.width).toBeLessThanOrEqual(.6);
 for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){const a=b[i]!,c=b[j]!;expect(Math.min(a.x+a.width,c.x+c.width)-Math.max(a.x,c.x)>1&&Math.min(a.y+a.height,c.y+c.height)-Math.max(a.y,c.y)>1).toBe(false);}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await strip.locator("[data-instagram-control]").click();await page.mouse.move(1,1);const focal=strip.locator("a").nth(9);await focal.focus();await expect(focal).toBeFocused();
 await strip.screenshot({path:info.outputPath("instagram-mobile.png")});
 await page.setViewportSize({width:844,height:390});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("intentional horizontal dragging does not navigate; vertical scroll stays native",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/");const strip=await scrollStrip(page),track=strip.locator("[data-instagram-track]");await expect(track).toHaveAttribute("data-instagram-ring","true");await expect(strip.locator("[data-instagram-entrance]")).toHaveAttribute("data-instagram-entrance","complete");
 const b=await track.boundingBox();let popups=0;page.on("popup",()=>popups++);
 const before=await track.locator("[data-instagram-item]").first().boundingBox();await page.mouse.move(b!.x+b!.width*.7,b!.y+80);await page.mouse.down();await page.mouse.move(b!.x+b!.width*.15,b!.y+80,{steps:10});await page.mouse.up();expect(popups).toBe(0);
 const after=await track.locator("[data-instagram-item]").first().boundingBox();expect(Math.abs(after!.x-before!.x)).toBeGreaterThan(30);
 const y=await page.evaluate(()=>scrollY);await page.mouse.move(b!.x+b!.width*.5,b!.y+100);await page.mouse.wheel(0,400);await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(y);
});
