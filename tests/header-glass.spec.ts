import {test,expect} from "@playwright/test";
test("shared public navigation keeps one header and menu appearance",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/");
 const h=page.locator("header").filter({has:page.locator("[data-logo-tone]")});
 await expect(h).toHaveCount(1);
 const toggle=h.locator("button[aria-controls=site-navigation]");
 await toggle.click();
 await expect(h).toHaveAttribute("data-header-menu-appearance",/immersive|standard/);
 await expect(h.locator("[data-header-glass-layer]").first()).toBeHidden();
 await h.locator("#site-navigation a[href*='/artworks']").first().click();
 await expect(page).toHaveURL(/\/artworks/);
 await expect(h).toHaveAttribute("data-menu-state","closed");
 await expect(h).not.toHaveAttribute("data-header-menu-appearance",/./);
 await expect(h).toHaveAttribute("data-header-appearance","standard");
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance","standard");
});

for(const path of ["/artworks","/news","/exhibitions","/contact"])test("ordinary natural header "+path,async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 await page.goto(path);
 const h=page.locator("header[data-header-scroll-state]");
 await expect(h).toHaveCount(1);await expect(h).toHaveAttribute("data-header-appearance","standard");
 await expect(h.locator("[data-header-glass-layer]")).toHaveCount(4);
 await expect(h.locator("[data-header-glass-layer]").first()).toBeHidden();await expect(h).toHaveCSS("border-bottom-color","rgba(0, 0, 0, 0)");
 await expect(h.locator('a[aria-current="page"]')).toHaveCount(1);
 for(const link of await h.locator("a[lang]").all()){const box=await link.boundingBox();expect(box?.width).toBeGreaterThanOrEqual(44);expect(box?.height).toBeGreaterThanOrEqual(44);}
});
test("home returns from deep ordinary glass to its original immersive menu",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/");
 const h=page.locator("header[data-header-scroll-state]"),toggle=h.locator("button[aria-controls=site-navigation]");
 await expect(h).toHaveAttribute("data-header-appearance","immersive");
 await page.evaluate(()=>scrollTo(0,900));await expect(h).toHaveAttribute("data-header-scroll-state","parked");
 await page.mouse.move(40,550);await page.mouse.wheel(0,-50);await expect(h).toHaveAttribute("data-header-scroll-state","floating");
 await expect(h).toHaveAttribute("data-header-appearance","standard");
 await expect(h.locator("[data-header-glass-layer]").first()).toBeVisible();
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance","standard");
 await expect(h.locator("[data-header-glass-layer]").first()).toBeVisible();
 await expect(h).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
 await page.keyboard.press("Escape");await expect(h).toHaveAttribute("data-menu-state","closed");
 await page.locator("main").evaluate(n=>{(n as HTMLElement).focus({preventScroll:true});});await page.evaluate(()=>scrollTo(0,0));
 await expect(h).toHaveAttribute("data-header-scroll-state","natural");await expect(h).toHaveAttribute("data-header-appearance","immersive");
 await toggle.click();await expect(h).toHaveAttribute("data-header-menu-appearance","immersive");
});
