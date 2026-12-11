import {test,expect,type Page} from "@playwright/test";
const header=(p:Page)=>p.locator("header");
const state=(p:Page,value:string)=>expect(header(p)).toHaveAttribute("data-header-scroll-state",value);
async function visit(page:Page,width=1440,height=844,story="scroll-reveal"){
 await page.setViewportSize({width,height});
 await page.goto("/iframe.html?id=components-siteheader--"+story+"&viewMode=story&globals=locale:fr;width:"+width);
 await expect(page.locator("[data-catalog-ready]")).toBeVisible({timeout:15000});await expect(header(page)).toHaveCount(1);await state(page,"natural");
}
async function position(page:Page,y:number){await page.evaluate(y=>scrollTo(0,y),y);await expect.poll(()=>page.evaluate(y=>Math.abs(scrollY-y),y)).toBeLessThanOrEqual(1);}
async function wheel(page:Page,dy:number){
 const before=await page.evaluate(()=>scrollY);
 await page.mouse.move(80,Math.floor((await page.viewportSize())!.height*.65));
 await page.mouse.wheel(0,dy);
 await expect.poll(()=>page.evaluate(()=>scrollY)).not.toBe(before);
}
async function top(page:Page){return header(page).evaluate(n=>n.getBoundingClientRect().top);}
for(const [width,height] of [[1440,844],[1024,844],[320,844],[375,844],[390,844],[844,390]]){
 test("direction, reading position and single header at "+width+"x"+height,async({page})=>{
  await visit(page,width,height);const h=header(page),node=await h.elementHandle();
  const original=(await h.boundingBox())!;await wheel(page,30);await state(page,"natural");expect(await top(page)).toBeLessThan(0);
  await position(page,900);await state(page,"parked");expect(await h.evaluate(n=>n.getBoundingClientRect().bottom)).toBeLessThanOrEqual(1);expect(await h.evaluate(n=>n.contains(document.elementFromPoint(30,10)))).toBe(false);
  const marker=page.locator("[data-scroll-demo-landmark]"),at=await marker.evaluate(n=>n.getBoundingClientRect().top+scrollY);
  await wheel(page,-24);await state(page,"floating");expect(await top(page)).toBeCloseTo(0,0);expect(await h.evaluate(n=>n.contains(document.elementFromPoint(30,10)))).toBe(true);
  expect(await marker.evaluate(n=>n.getBoundingClientRect().top+scrollY)).toBeCloseTo(at,0);
  expect(await h.evaluate((n,old)=>n===old,node)).toBe(true);
  await page.waitForTimeout(200);await state(page,"floating");
  await wheel(page,24);await state(page,"parked");
  expect(await h.evaluate(n=>getComputedStyle(n).pointerEvents)).toBe("none");
  await position(page,0);await state(page,"natural");expect((await h.boundingBox())!.height).toBeCloseTo(original.height,0);
 });
}
test("tiny jitter, automatic scroll, idle and interruption do not cause spurious reveal",async({page})=>{
 await visit(page);await position(page,1200);await state(page,"parked");
 for(let i=0;i<5;i++){await page.mouse.wheel(0,3);await page.waitForTimeout(35);await page.mouse.wheel(0,-3);await page.waitForTimeout(35);}
 await state(page,"parked");await position(page,800);await state(page,"parked");
 await wheel(page,-24);await state(page,"entering");await wheel(page,40);await state(page,"parked");
 await wheel(page,-30);await state(page,"floating");await page.waitForTimeout(10000);await state(page,"floating");
 await position(page,600);await state(page,"floating");await wheel(page,30);await state(page,"parked");
});
test("partial origin, top alignment and resize preserve the real natural box",async({page})=>{
 await visit(page);const h=header(page),height=(await h.boundingBox())!.height;await position(page,height/2);await state(page,"natural");
 await position(page,height+150);await state(page,"parked");await wheel(page,-20);await state(page,"entering");
 await wheel(page,-400);await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0);await state(page,"natural");expect(await top(page)).toBeCloseTo(0,0);
 await position(page,900);await state(page,"parked");await wheel(page,-25);await state(page,"floating");
 await page.setViewportSize({width:390,height:844});await state(page,"floating");
 const marker=page.locator("[data-scroll-demo-landmark]"),before=await marker.evaluate(n=>n.getBoundingClientRect().top+scrollY);
 await position(page,0);await state(page,"natural");expect(await marker.evaluate(n=>n.getBoundingClientRect().top+scrollY)).toBeCloseTo(before,0);
});
test("immersive home keeps its original hero and returns from standard floating appearance",async({page})=>{
 await visit(page,390,844,"scroll-reveal-immersive");await expect(header(page)).toHaveAttribute("data-header-appearance","immersive");
 await position(page,950);await state(page,"parked");await wheel(page,-25);await state(page,"floating");await expect(header(page)).toHaveAttribute("data-header-appearance","standard");
 await position(page,0);await state(page,"natural");await expect(header(page)).toHaveAttribute("data-header-appearance","immersive");
});
test("short page remains natural",async({page})=>{await visit(page,390,844,"scroll-reveal-short");await state(page,"natural");});
test("focus and reduced motion: immediate visibility without jumping to the origin",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await visit(page,390,844);await position(page,900);await state(page,"parked");
 await page.locator("a.skip").evaluate((a:HTMLElement)=>a.focus({preventScroll:true}));await page.keyboard.press("Tab");await expect.poll(()=>header(page).evaluate(n=>n.contains(document.activeElement))).toBe(true);
 await state(page,"floating");expect(await page.evaluate(()=>scrollY)).toBe(900);
 await page.locator("main").focus();await wheel(page,40);await state(page,"parked");
});
test("compact menu remains viewport-relative when opened from floating header",async({page})=>{
 await visit(page,390,844);await position(page,900);await state(page,"parked");await wheel(page,-30);await state(page,"floating");
 const toggle=header(page).locator("button[aria-controls=site-navigation]");await toggle.click();await expect(toggle).toHaveAttribute("aria-expanded","true");await expect(header(page)).toHaveCSS("transform","none");await expect(header(page)).toHaveAttribute("data-menu-state","open");await expect(header(page).locator("[data-menu-surface]")).toBeVisible();
 await page.keyboard.press("Escape");await expect(toggle).toHaveAttribute("aria-expanded","false");await expect(header(page)).toHaveAttribute("data-menu-state","closed");expect(await page.evaluate(()=>scrollY)).toBeGreaterThan(800);
});
test("successive small wheel steps accumulate and 20 top handoffs keep one header",async({page})=>{
 await visit(page);await position(page,1000);await state(page,"parked");
 for(let i=0;i<5;i++){await wheel(page,-5);}await state(page,"floating");
 const node=await header(page).elementHandle();
 for(let i=0;i<20;i++){await position(page,0);await state(page,"natural");await position(page,180);await state(page,"parked");await wheel(page,-25);await state(page,"floating");}
 expect(await header(page).evaluate((n,old)=>n===old,node)).toBe(true);
});
for(const width of [1440,390])test("consent dialog owns header until final visual exit at "+width,async({page})=>{
 await visit(page,width);const trigger=page.locator("[data-open-consent]");await trigger.scrollIntoViewIfNeeded();await state(page,"parked");await wheel(page,-25);await state(page,"floating");
 const y=await page.evaluate(()=>scrollY);await trigger.evaluate((el:HTMLElement)=>el.click());await expect(page.getByRole("dialog")).toBeVisible();await expect(header(page)).toHaveAttribute("data-header-scroll-priority","surface");await expect(header(page).locator("[data-header-glass-layer]").first()).toBeHidden();
 await page.mouse.wheel(0,-100);await page.keyboard.press("Escape");await expect(page.getByRole("dialog")).toHaveCount(0);await state(page,"floating");await expect(header(page)).toHaveAttribute("data-header-scroll-priority","none");expect(await page.evaluate(()=>scrollY)).toBeCloseTo(y,0);
});
test("actual Chromium touch input reveals and hides header",async({browser,browserName})=>{
 test.skip(browserName!=="chromium","CDP touch input is Chromium-only; native WebKit needs physical/injected touch.");
 const context=await browser.newContext({baseURL:process.env.STORYBOOK_TEST_ORIGIN,viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{const page=await context.newPage();await visit(page,390,844);await position(page,1000);await state(page,"parked");
 const cdp=await context.newCDPSession(page);
 async function swipe(from:number,to:number){
  // A touch fling can settle at a different document offset on each engine.
  // Start in the main's side gutter so the second gesture cannot land in the
  // fixture's nested scroller (which must not change root header intent).
  const x=await page.locator("main").evaluate(n=>Math.round(n.getBoundingClientRect().left+8));
  expect(await page.evaluate(({x,y})=>Boolean(document.elementFromPoint(x,y)?.closest("[data-scroll-demo-inner],[data-scroll-demo-horizontal]")),{x,y:from})).toBe(false);
  const initial=await page.evaluate(()=>scrollY);
  await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y:from}]});for(let i=1;i<=8;i++){await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:from+(to-from)*i/8}]});await page.waitForTimeout(25);}await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
  await expect.poll(()=>page.evaluate(()=>scrollY).then(y=>(y-initial)*Math.sign(from-to))).toBeGreaterThanOrEqual(16);
 }
 await swipe(300,480);await state(page,"floating");await page.waitForTimeout(500);await swipe(480,300);await state(page,"parked");
 }finally{await context.close();}
});
for(const [story,selector] of [["with-author-dialog","button[aria-haspopup=dialog]"],["with-image-zoom","[data-editorial-image-zoom]"]])test("editorial priority holds during "+story,async({page})=>{
 await visit(page,390,844,story);const trigger=page.locator(selector).first();await trigger.scrollIntoViewIfNeeded();await state(page,"parked");await expect(trigger).toBeEnabled();
 await trigger.click();await expect(page.getByRole("dialog")).toBeVisible();await expect(header(page)).toHaveAttribute("data-header-scroll-priority","surface");await expect(header(page).locator("[data-header-glass-layer]").first()).toBeHidden();await page.keyboard.press("Escape");await expect(page.getByRole("dialog")).toHaveCount(0);await state(page,"parked");await expect(header(page)).toHaveAttribute("data-header-scroll-priority","none");
});
test("keyboard scroll and nested areas do not confuse the root intent",async({page})=>{
 await visit(page);const inner=page.locator("[data-scroll-demo-inner]");await inner.scrollIntoViewIfNeeded();await state(page,"parked");
 const y=await page.evaluate(()=>scrollY);await inner.hover();await page.mouse.wheel(0,90);await expect.poll(()=>inner.evaluate(n=>n.scrollTop)).toBeGreaterThan(20);await page.mouse.wheel(0,-60);await state(page,"parked");expect(await page.evaluate(()=>scrollY)).toBeCloseTo(y,0);
 const horizontal=page.locator("[data-scroll-demo-horizontal]");await horizontal.hover();await page.mouse.wheel(90,0);await state(page,"parked");
 await position(page,1600);await state(page,"parked");await page.locator("main").evaluate((n:HTMLElement)=>n.focus({preventScroll:true}));await page.keyboard.press("PageUp");await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(1550);await state(page,"floating");
 await page.keyboard.press("PageDown");await state(page,"parked");
});
test("near-top reversals and live reduced motion settle immediately",async({page})=>{
 await visit(page);await position(page,140);await state(page,"parked");
 const node=await header(page).elementHandle();for(let i=0;i<4;i++){
  await wheel(page,-20);await state(page,"entering");await wheel(page,-300);await state(page,"natural");expect(await top(page)).toBeCloseTo(0,0);
  await position(page,160);await state(page,"parked");
 }
 await wheel(page,-20);await state(page,"entering");await page.emulateMedia({reducedMotion:"reduce"});await state(page,"floating");await expect(header(page)).toHaveCSS("transform","none");await wheel(page,30);await state(page,"parked");
 expect(await header(page).evaluate((n,old)=>n===old,node)).toBe(true);
});
test("nested author and consent dialogs keep the header suspended until both close",async({page})=>{
 await visit(page,390,844,"with-author-dialog");const author=page.getByRole("button",{name:"Auteur de recette"});await author.scrollIntoViewIfNeeded();await state(page,"parked");await author.click();await expect(header(page)).toHaveAttribute("data-header-scroll-priority","surface");await expect(header(page).locator("[data-header-glass-layer]").first()).toBeHidden();
 await page.locator("[data-open-consent]").evaluate((e:HTMLElement)=>e.click());await expect(page.locator("#privacy-preferences-title")).toBeVisible();
 await page.keyboard.press("Escape");await expect(page.locator("#privacy-preferences-title")).toHaveCount(0);await expect(page.getByRole("dialog")).toBeVisible();await expect(header(page)).toHaveAttribute("data-header-scroll-priority","surface");await expect(header(page).locator("[data-header-glass-layer]").first()).toBeHidden();
 await page.keyboard.press("Escape");await expect(page.getByRole("dialog")).toHaveCount(0);await expect(header(page)).toHaveAttribute("data-header-scroll-priority","none");await state(page,"parked");
});
test("real scroll thresholds start and complete motion within its timing budget",async({page})=>{
 await visit(page);await position(page,1000);await state(page,"parked");
 for(const [dy,desired] of [[-32,"floating"],[32,"parked"]] as const){
  await page.evaluate(({desired})=>{
   const initial=scrollY,h=document.querySelector("header")!;const timing={cross:-1,start:-1,end:-1};Reflect.set(window,"header044Timing",timing);
   const tick=(now:number)=>{if(timing.cross<0&&Math.abs(scrollY-initial)>=16)timing.cross=now;if(timing.cross>=0&&timing.start<0&&["entering","leaving",desired].includes(h.dataset.headerScrollState!))timing.start=now;
    if(timing.start>=0&&h.dataset.headerScrollState===desired){timing.end=now;return;}requestAnimationFrame(tick);};requestAnimationFrame(tick);
  },{desired});
  await wheel(page,dy);await state(page,desired);await expect.poll(()=>page.evaluate(()=>Reflect.get(window,"header044Timing").end)).toBeGreaterThan(0);
  const timing=await page.evaluate(()=>Reflect.get(window,"header044Timing")) as {cross:number;start:number;end:number};expect(timing.start-timing.cross).toBeLessThanOrEqual(100);expect(timing.end-timing.start).toBeLessThanOrEqual(350);
 }
});
test("ten interrupted reversals and two returns while leaving preserve origin geometry",async({page})=>{
 await visit(page);const h=header(page),marker=page.locator("[data-scroll-demo-landmark]"),original=await marker.evaluate(n=>n.getBoundingClientRect().top+scrollY);
 await position(page,180);await state(page,"parked");
 await marker.evaluate(n=>{const metrics={active:true,frames:0,maxDelta:0},baseline=n.getBoundingClientRect().top+scrollY;Reflect.set(window,"header044RaccordMetrics",metrics);const sample=()=>{if(!metrics.active)return;metrics.frames++;metrics.maxDelta=Math.max(metrics.maxDelta,Math.abs(n.getBoundingClientRect().top+scrollY-baseline));requestAnimationFrame(sample);};requestAnimationFrame(sample);});
 for(let i=0;i<10;i++){
  await wheel(page,-25);await state(page,"entering");await wheel(page,25);await state(page,"parked");
  expect(await marker.evaluate(n=>n.getBoundingClientRect().top+scrollY)).toBeCloseTo(original,0);
 }
 for(let i=0;i<2;i++){
  await wheel(page,-25);await state(page,"floating");await wheel(page,25);await state(page,"leaving");await wheel(page,-450);await state(page,"natural");expect(await top(page)).toBeCloseTo(0,0);
  expect(await marker.evaluate(n=>n.getBoundingClientRect().top+scrollY)).toBeCloseTo(original,0);await position(page,180);await state(page,"parked");
 }
 expect(await h.count()).toBe(1);
 const metrics=await page.evaluate(()=>{const m=Reflect.get(window,"header044RaccordMetrics") as {active:boolean;frames:number;maxDelta:number};m.active=false;return m;});expect(metrics.frames).toBeGreaterThan(50);expect(metrics.maxDelta).toBeLessThanOrEqual(1);
});
test("same-document anchors reset visibility even when the hash is repeated",async({page})=>{
 await visit(page);await position(page,1000);await state(page,"parked");await wheel(page,-25);await state(page,"floating");
 const link=page.locator('main a[href="#content-link"]');await link.evaluate((n:HTMLElement)=>n.click());await expect(page).toHaveURL(/#content-link$/);await state(page,"parked");
 const y=await page.evaluate(()=>scrollY);await wheel(page,-25);await state(page,"floating");await link.evaluate((n:HTMLElement)=>n.click());await expect.poll(()=>page.evaluate(()=>scrollY)).toBeCloseTo(y,0);await state(page,"parked");
});
test("late identity resize keeps the measured reservation in parked and floating modes",async({page})=>{
 await visit(page,1440,844);await page.setViewportSize({width:390,height:844});
 const h=header(page),origin=page.locator("[data-header-scroll-origin]"),change=page.locator("[data-resize-header]");
 const tell=()=>page.evaluate(()=>{const h=document.querySelector("header")!,slot=document.querySelector("[data-header-scroll-origin]")!;return {height:h.getBoundingClientRect().height,reserved:slot.getBoundingClientRect().height,width:h.getBoundingClientRect().width,left:h.getBoundingClientRect().left};});
 await position(page,1000);await state(page,"parked");await wheel(page,-25);await state(page,"entering");await page.setViewportSize({width:844,height:390});await state(page,"floating");
 await expect.poll(async()=>Math.abs((await tell()).width-844)).toBeLessThanOrEqual(1);
 await change.evaluate((n:HTMLElement)=>n.click());await expect.poll(async()=>{const v=await tell();return Math.abs(v.height-v.reserved)}).toBeLessThanOrEqual(1);
 await wheel(page,40);await state(page,"parked");await page.setViewportSize({width:320,height:844});await change.evaluate((n:HTMLElement)=>n.click());await expect.poll(async()=>{const v=await tell();return Math.abs(v.height-v.reserved)}).toBeLessThanOrEqual(1);
 const parked=await tell();await position(page,0);await state(page,"natural");expect((await tell()).height).toBeCloseTo(parked.height,0);expect((await tell()).reserved).toBe(0);await expect(origin).toHaveCount(1);
 expect(await h.count()).toBe(1);
});
test("pinch-scale visual viewport change stays bounded and retains one header",async({browser,browserName})=>{
 test.skip(browserName!=="chromium","CDP pinch-scale emulation only; not a native WebKit gesture proof.");
 const context=await browser.newContext({baseURL:process.env.STORYBOOK_TEST_ORIGIN,viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const page=await context.newPage();await visit(page,390,844);await position(page,1000);await state(page,"parked");
  const devtools=await context.newCDPSession(page);await devtools.send("Emulation.setPageScaleFactor",{pageScaleFactor:1.4});await expect.poll(()=>page.evaluate(()=>visualViewport?.scale??1)).toBeGreaterThan(1.1);
  await state(page,"parked");await devtools.send("Emulation.setPageScaleFactor",{pageScaleFactor:1});await expect.poll(()=>page.evaluate(()=>visualViewport?.scale??1)).toBeCloseTo(1,1);
  await position(page,0);await state(page,"natural");await expect(header(page)).toHaveCount(1);
 }finally{await context.close();}
});
for(const width of [1440,390])test("floating header contrast remains adequate above light and dark content at "+width,async({page})=>{
 await visit(page,width,844);
 for(const depth of [500,1150]){
  await position(page,depth);await state(page,"parked");await wheel(page,-25);await state(page,"floating");
  const ratios=await header(page).evaluate(node=>{
   const color=(value:string)=>{const parts=value.match(/[\d.]+/g)?.map(Number);if(!parts||parts.length<3)throw Error("Unsupported resolved color "+value);return parts;};
   const luminance=(parts:number[])=>{const rgb=parts.slice(0,3).map(v=>{const c=v/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;});return .2126*rgb[0]!+.7152*rgb[1]!+.0722*rgb[2]!;};
   const bgColor=color(getComputedStyle(document.body).backgroundColor),alpha=.60;
   // Bound contrast over any image by compositing the veil over black and white.
   const backgrounds=[0,255].map(v=>luminance(bgColor.slice(0,3).map(ch=>ch*alpha+v*(1-alpha))));
   const ratio=(el:Element)=>{const fg=luminance(color(getComputedStyle(el).color));return Math.min(...backgrounds.map(bg=>(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)));};
   const links=[...node.querySelectorAll("a[href]")].filter(n=>n.getClientRects().length&&getComputedStyle(n).visibility==="visible");
   const toggle=node.querySelector("button[aria-controls=site-navigation]");
   return {text:Math.min(...links.map(ratio)),icon:toggle&&toggle.getClientRects().length?ratio(toggle):null};
  });
  expect(ratios.text).toBeGreaterThanOrEqual(4.5);if(ratios.icon!==null)expect(ratios.icon).toBeGreaterThanOrEqual(3);
  await wheel(page,25);await state(page,"parked");
 }
});

test("frosted surface is confined to the revealed header, not the natural header or mobile menu containing block",async({page})=>{
 await visit(page,390,844);const h=header(page);
 const layer=h.locator("[data-header-glass-layer]").first();
 await expect(layer).toBeHidden();
 await position(page,900);await state(page,"parked");await expect(layer).toBeHidden();
 await wheel(page,-30);await state(page,"floating");
 await expect(h).toHaveCSS("backdrop-filter","none");await expect(layer).toBeVisible();await expect(layer).toHaveCSS("backdrop-filter","blur(3px)");
 await h.locator("button[aria-controls=site-navigation]").click();await expect(h).toHaveAttribute("data-menu-state","open");
 const menu=await h.locator("[data-menu-surface]").boundingBox();expect(menu?.height).toBeGreaterThan(700);
 await page.keyboard.press("Escape");await expect(h).toHaveAttribute("data-menu-state","closed");
 await page.locator("main").focus();await position(page,0);await state(page,"natural");await expect(layer).toBeHidden();
});

test("floating decoration disappears with the header without affecting natural flow",async({page})=>{
 await visit(page,390,844);const h=header(page),layer=h.locator("[data-header-glass-layer]").first();
 await expect(layer).toBeHidden();
 await position(page,900);await state(page,"parked");await expect(layer).toBeHidden();
 await wheel(page,-30);await state(page,"floating");await expect(layer).toBeVisible();
 await wheel(page,30);await state(page,"parked");await expect(layer).toBeHidden();
 await position(page,0);await state(page,"natural");await expect(layer).toBeHidden();
});
