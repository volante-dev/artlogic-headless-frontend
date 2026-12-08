import {test,expect} from "@playwright/test";
for(const width of [1440,390])test("public catalog scroll reveals the same navigation at "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.goto("/artworks");const h=page.locator("header");await expect(h).toHaveAttribute("data-header-scroll-state","natural");await expect(page.getByTestId("artwork-card").first()).toBeVisible({timeout:15000});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollHeight-innerHeight)).toBeGreaterThan(200);
 const original=await h.elementHandle(),hrefs=await h.locator("a[href]").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("href")));await page.evaluate(()=>scrollTo(0,Math.min(900,document.documentElement.scrollHeight-innerHeight)));await expect(h).toHaveAttribute("data-header-scroll-state","parked");
 const before=await page.evaluate(()=>scrollY);await page.mouse.move(50,400);await page.mouse.wheel(0,-32);await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(before-16);await expect(h).toHaveAttribute("data-header-scroll-state","floating");expect(await h.evaluate((n,old)=>n===old,original)).toBe(true);expect((await h.boundingBox())!.y).toBeCloseTo(0,0);
 await page.waitForTimeout(200);await expect(h).toHaveAttribute("data-header-scroll-state","floating");await page.mouse.wheel(0,32);await expect(h).toHaveAttribute("data-header-scroll-state","parked");await page.mouse.wheel(0,-32);await expect(h).toHaveAttribute("data-header-scroll-state","floating");expect(await h.locator("a[href]").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("href")))).toEqual(hrefs);
});

for(const width of [1440,390]) test("a floating header accepts navigation and returns to the same document at "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.goto("/artworks");const header=page.locator("header[data-header-scroll-state]");
 await expect(page.getByTestId("artwork-card").first()).toBeVisible({timeout:15000});
 const notice=page.getByRole("button",{name:"Compris",exact:true});if(await notice.isVisible()){await notice.evaluate((element:HTMLElement)=>element.click());await expect(notice).toBeHidden();}
 await page.evaluate(()=>scrollTo(0,Math.min(900,document.documentElement.scrollHeight-innerHeight)));
 await expect(header).toHaveAttribute("data-header-scroll-state","parked");await page.mouse.move(50,400);await page.mouse.wheel(0,-40);await expect(header).toHaveAttribute("data-header-scroll-state","floating");
 const original=await header.elementHandle();await page.evaluate(()=>Reflect.set(window,"header044Document",true));
 if(width<1100)await header.getByRole("button",{name:"Ouvrir le menu"}).click();
 await header.getByRole("link",{name:"Contact",exact:true}).click();await expect(page).toHaveURL(/\/contact$/);await expect(page.locator('main[data-header-state="ready"]')).toBeVisible();
 expect(await page.evaluate(()=>Reflect.get(window,"header044Document"))).toBe(true);expect(await header.evaluate((n,old)=>n===old,original)).toBe(true);
 await expect(header).toHaveAttribute("data-header-scroll-state","natural");await expect(header.locator('a[aria-current="page"]')).toHaveText("Contact");
 await page.goBack();await expect(page).toHaveURL(/\/artworks$/);await expect(page.getByTestId("artwork-card").first()).toBeAttached();
 expect(await header.evaluate((n,old)=>n===old,original)).toBe(true);
 await expect.poll(()=>header.evaluate(n=>n.dataset.headerScrollState)).toMatch(/natural|parked/);
});

test("SSR without JavaScript keeps natural navigation and readable links",async({browser,baseURL})=>{
 const context=await browser.newContext({baseURL,javaScriptEnabled:false,viewport:{width:1440,height:844}});
 try{const page=await context.newPage();await page.goto("/artworks");const header=page.locator("header");await expect(header.getByRole("link",{name:"Contact",exact:true})).toBeVisible({timeout:15000});
 await expect(header).not.toHaveAttribute("data-header-scroll-fixed","true");await header.getByRole("link",{name:"Contact",exact:true}).click();await expect(page).toHaveURL(/\/contact$/);
 }finally{await context.close();}
});

test("language change from a floating header keeps the document and settles at the new context",async({page})=>{
 await page.setViewportSize({width:1440,height:844});await page.goto("/artworks");const header=page.locator("header[data-header-scroll-state]");await expect(page.getByTestId("artwork-card").first()).toBeVisible();
 await page.evaluate(()=>scrollTo(0,900));await expect(header).toHaveAttribute("data-header-scroll-state","parked");await page.mouse.move(50,400);await page.mouse.wheel(0,-32);await expect(header).toHaveAttribute("data-header-scroll-state","floating");
 const node=await header.elementHandle();await page.evaluate(()=>Reflect.set(window,"header044LocaleDocument",true));
 await header.getByRole("link",{name:"English",exact:true}).click();await expect(page.locator("html")).toHaveAttribute("lang","en",{timeout:15000});await expect(page).toHaveURL(/\/en\/artworks$/);
 expect(await page.evaluate(()=>Reflect.get(window,"header044LocaleDocument"))).toBe(true);expect(await header.evaluate((n,old)=>n===old,node)).toBe(true);
 await expect(header).not.toHaveAttribute("data-header-scroll-priority","navigation");await expect(header).toHaveAttribute("data-header-scroll-state",/natural|parked|floating/);
});
