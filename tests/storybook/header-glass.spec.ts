import {test,expect,type Page} from "@playwright/test";
async function visit(page:Page,width:number,story="glass-pattern"){
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=components-siteheader--"+story+"&viewMode=story&globals=locale:fr;width:"+width);
 await expect(page.locator("header")).toHaveAttribute("data-header-scroll-state","natural");
}
async function float(page:Page){
 await page.evaluate(()=>scrollTo(0,900));
 await expect(page.locator("header")).toHaveAttribute("data-header-scroll-state","parked");
 await page.mouse.move(80,600);await page.mouse.wheel(0,-50);
 await expect(page.locator("header")).toHaveAttribute("data-header-scroll-state","floating");
}
for(const width of [390,1440])test("progressive decoration and natural geometry "+width,async({page})=>{
 await visit(page,width);
 const header=page.locator("header"),layers=header.locator("[data-header-glass-layer]");
 await expect(layers).toHaveCount(4);
 await expect(layers.first()).toBeHidden();
 await expect(header).toHaveCSS("border-bottom-color","rgba(0, 0, 0, 0)");
 const initial=await header.boundingBox();
 await float(page);
 await expect(layers.first()).toBeVisible();
 for(const layer of await layers.all()){await expect(layer).toHaveCSS("pointer-events","none");await expect(layer).toHaveAttribute("aria-hidden","true");}
 expect((await header.boundingBox())?.height).toBe(initial?.height);
 await page.mouse.wheel(0,100);await expect(header).toHaveAttribute("data-header-scroll-state","parked");
 await expect(layers.first()).toBeHidden();
 await page.evaluate(()=>scrollTo(0,0));await expect(header).toHaveAttribute("data-header-scroll-state","natural");
});
for(const story of ["scroll-reveal","scroll-reveal-immersive"])test("menu appearance stays frozen through closing and reopen "+story,async({page})=>{
 await visit(page,390,story);
 const h=page.locator("header"),toggle=h.locator("button[aria-controls=site-navigation]");
 const tone=story.endsWith("immersive")?"immersive":"standard";
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance",tone);
 await expect(h.locator("[data-header-glass-layer]").first()).toBeHidden();
 await expect(h).toHaveAttribute("data-menu-motion","open");
 await toggle.click();await expect(h).toHaveAttribute("data-menu-state","closing");
 await expect(h).toHaveAttribute("data-header-menu-appearance",tone);
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance",tone);
 await expect(h).toHaveAttribute("data-menu-motion","open");
 await page.keyboard.press("Escape");await expect(h).toHaveAttribute("data-menu-state","closed");
 await expect(h).not.toHaveAttribute("data-header-menu-appearance",/./);
 await page.locator("main").focus();await float(page);await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance","standard");
 await expect(h).toHaveCSS("transform","none");
});
test("external consent surface removes glass",async({page})=>{
 await visit(page,390,"scroll-reveal");await float(page);
 const h=page.locator("header");
 await page.locator("[data-open-consent]").evaluate((el:HTMLElement)=>el.click());
 await expect(h).toHaveAttribute("data-header-scroll-priority","surface");
 await expect(h.locator("[data-header-glass-layer]").first()).toBeHidden();
 await page.keyboard.press("Escape");await expect(h).toHaveAttribute("data-header-scroll-priority","none");
});
test("latch overrides route appearance and logo while a compact menu is open",async({page})=>{
 await visit(page,390,"route-transition");
 const h=page.locator("header"),toggle=h.locator("button[aria-controls=site-navigation]");
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance","immersive");
 await expect(h).toHaveAttribute("data-menu-motion","open");
 const color=await h.evaluate(n=>getComputedStyle(n).color);
 await page.getByRole("button",{name:"Changer de page"}).evaluate((n:HTMLElement)=>n.click());
 await expect(h).toHaveAttribute("data-header-appearance","standard");
 await expect(h).toHaveAttribute("data-header-menu-appearance","immersive");
 await expect(h).toHaveCSS("color",color);
 await expect(h.locator('[data-logo-tone="light"]')).toHaveCSS("opacity","1");
 await toggle.click();await expect(h).toHaveAttribute("data-menu-state","closed");
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance","standard");
 await expect(h.locator('[data-logo-tone="dark"]')).toHaveCSS("opacity","1");
});
for(const story of ["scroll-reveal","scroll-reveal-immersive"])test("floating header retains its glass during the full compact menu cycle "+story,async({page})=>{
 await visit(page,390,story);await float(page);
 const h=page.locator("header"),toggle=h.locator("button[aria-controls=site-navigation]"),layer=h.locator("[data-header-glass-layer]").first();
 await expect(h).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
 await expect(layer).toBeVisible();
 const mask=await layer.evaluate(n=>getComputedStyle(n).maskImage);
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance","standard");
 await expect(h).toHaveAttribute("data-menu-motion","open");
 await expect(h).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
 await expect(layer).toBeVisible();await expect(layer).toHaveCSS("mask-image",mask);
 await toggle.click();await expect(h).toHaveAttribute("data-menu-state","closing");
 await expect(h).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
 await expect(layer).toBeVisible();
 await toggle.click();await expect(h).toHaveAttribute("data-menu-motion","open");
 await expect(layer).toBeVisible();
 await page.keyboard.press("Escape");await expect(h).toHaveAttribute("data-menu-state","closed");
 await expect(h).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
 await expect(layer).toBeVisible();
});
