import {expect,type Locator,type Page} from "@playwright/test";
/** Open a visible real card without Playwright's implicit scrolling at click time. */
export async function activateVisibleArtwork(page:Page,floating:boolean){
 function visiblePoint(){
  const header=document.querySelector("header"),top=Math.max(0,header?.getBoundingClientRect().bottom??0);
  for(const fy of [.5,.35,.65,.2,.8])for(const fx of [.5,.25,.75,.15,.85]){
   const x=innerWidth*fx,y=top+(innerHeight-top)*fy;
   const hit=document.elementFromPoint(x,y);
   if(hit?.closest("[data-artwork-card] a[href]"))return {x,y};
  }
  return null;
 }
 await expect.poll(()=>page.evaluate(visiblePoint),{timeout:10000}).not.toBeNull();
 const point=(await page.evaluate(visiblePoint))!;
 await page.mouse.move(point.x,point.y);
 await expect.poll(()=>page.evaluate(({x,y})=>Boolean(document.elementFromPoint(x,y)?.closest("[data-artwork-card] a[href]")),point)).toBe(true);
 await page.evaluate(()=>{
  Reflect.set(window,"header044ArtworkOrigin",null);
  window.addEventListener("click",e=>{if(e.target instanceof Element){const link=e.target.closest<HTMLAnchorElement>("[data-artwork-card] a[href]");if(link)Reflect.set(window,"header044ArtworkOrigin",{y:scrollY,state:document.querySelector("header")?.dataset.headerScrollState,href:link.getAttribute("href")});}},{capture:true,once:true});
 });
 await page.mouse.click(point.x,point.y);
 await expect.poll(()=>page.evaluate(()=>Reflect.get(window,"header044ArtworkOrigin"))).not.toBeNull();
 const observed=await page.evaluate(()=>Reflect.get(window,"header044ArtworkOrigin")) as {y:number;state:string;href:string}|undefined;
 expect(observed).toBeDefined();expect(observed!.state).toBe(floating?"floating":"parked");
 return observed!.y;
}
export async function verifyArtworkOrigin(page:Page,header:Locator,y:number,floating:boolean){
 await expect(page).toHaveURL(/\/artworks(?:\?|$)/);await expect(page.locator('main[data-header-state="ready"]')).toBeVisible({timeout:15000});
 await expect(header).toHaveAttribute("data-header-scroll-priority","none");
 await expect.poll(()=>page.evaluate(y=>Math.abs(scrollY-y),y),{timeout:15000}).toBeLessThanOrEqual(1);
 await expect(header).toHaveAttribute("data-header-scroll-state",floating?"floating":"parked");
 const layers=header.locator("[data-header-glass-layer]");await expect(layers).toHaveCount(4);
 if(floating)await expect(layers.first()).toBeVisible();else await expect(layers.first()).toBeHidden();
 const href=await page.evaluate(()=>Reflect.get(window,"header044ArtworkOrigin")?.href);
 expect(href).toBeTruthy();await expect.poll(()=>page.evaluate(()=>document.activeElement?.closest("a[href]")?.getAttribute("href"))).toBe(href);
}
export async function verifyModalKeepsRoot(page:Page,header:Locator){
 await expect(header.locator("[data-header-glass-layer]").first()).toBeHidden();
 const dialog=page.getByRole("dialog").filter({visible:true});await expect(dialog).toHaveCount(1);
 const origin=await page.evaluate(()=>scrollY),rect=await dialog.boundingBox();expect(rect).not.toBeNull();
 await page.mouse.move(rect!.x+rect!.width*.55,rect!.y+rect!.height*.55);await page.mouse.wheel(0,200);
 await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 expect(Math.abs(await page.evaluate(()=>scrollY)-origin)).toBeLessThanOrEqual(1);await expect(header).toHaveAttribute("data-header-scroll-priority","surface");
}
