import {test,expect} from "@playwright/test";
import {activateVisibleArtwork,verifyArtworkOrigin,verifyModalKeepsRoot} from "./header-artwork-origin";
test.skip(!process.env.E2E_GALLERY_FIXTURE,"Requires isolated gallery fixture");
for(const [width,height] of [[1440,844],[390,844],[844,390]])for(const floating of [false,true])test("classic artwork preserves the origin header at "+width+" floating="+floating,async({page})=>{
 test.setTimeout(60000);await page.setViewportSize({width,height});await page.goto("/artworks");
 const consent=page.getByRole("button",{name:"Compris",exact:true});await expect(consent).toBeVisible({timeout:15000});await consent.evaluate((element:HTMLElement)=>element.click());await expect(consent).toBeHidden();
 const header=page.locator("header[data-header-scroll-state]");await expect(header).toHaveAttribute("data-header-scroll-state","natural");
 const cards=page.getByTestId("artwork-card");await expect(cards.first()).toBeVisible();
 const link=cards.nth(Math.floor((await cards.count())*.65)).getByRole("link").first();await link.scrollIntoViewIfNeeded();await expect(header).toHaveAttribute("data-header-scroll-state","parked");
 if(floating){await page.mouse.move(30,Math.floor(height*.65));await page.mouse.wheel(0,-25);await expect(header).toHaveAttribute("data-header-scroll-state","floating");}
 const y=await activateVisibleArtwork(page,floating);await expect(page.getByRole("dialog").getByTestId("artwork-experience")).toBeVisible({timeout:20000});await expect(header).toHaveAttribute("data-header-scroll-priority","surface");await verifyModalKeepsRoot(page,header);
 await page.getByRole("button",{name:"Fermer la fiche de l’œuvre",exact:true}).click();await expect(page.getByRole("dialog")).toHaveCount(0);await verifyArtworkOrigin(page,header,y,floating);
});

test("a direct artwork document closes to a natural header without a fabricated origin",async({page})=>{
 test.setTimeout(60000);await page.goto("/artworks");const href=await page.getByTestId("artwork-card").first().getByRole("link").getAttribute("href");expect(href).toBeTruthy();
 await page.goto(href!);await expect(page.getByRole("dialog").getByTestId("artwork-experience")).toBeVisible({timeout:20000});
 await page.getByRole("button",{name:"Fermer la fiche de l’œuvre",exact:true}).click();const header=page.locator("header[data-header-scroll-state]");
 await expect(page).toHaveURL(/\/artworks$/);await expect(page.locator('main[data-header-state="ready"]')).toBeVisible({timeout:15000});await expect(header).toHaveAttribute("data-header-scroll-priority","none");await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThanOrEqual(1);
 await expect(header).toHaveAttribute("data-header-scroll-state","natural");
});

test("moving between artwork visits keeps the header priority until final return",async({page})=>{
 test.setTimeout(60000);await page.setViewportSize({width:1440,height:844});await page.goto("/artworks");
 const consent=page.getByRole("button",{name:"Compris",exact:true});await expect(consent).toBeVisible();await consent.evaluate((e:HTMLElement)=>e.click());await expect(consent).toBeHidden();
 const header=page.locator("header[data-header-scroll-state]"),cards=page.getByTestId("artwork-card");await expect(cards.first()).toBeVisible();
 const other=await cards.first().getByRole("link").getAttribute("href");await cards.nth(Math.floor((await cards.count())*.65)).scrollIntoViewIfNeeded();
 await expect(header).toHaveAttribute("data-header-scroll-state","parked");await page.mouse.move(30,420);await page.mouse.wheel(0,-32);await expect(header).toHaveAttribute("data-header-scroll-state","floating");
 const y=await activateVisibleArtwork(page,true);await expect(page.getByRole("dialog").getByTestId("artwork-experience")).toBeVisible({timeout:20000});await expect(header).toHaveAttribute("data-header-scroll-priority","surface");const first=new URL(page.url()).pathname;
 expect(first).not.toBe(other);
 await header.evaluate(n=>{const values:string[]=[];Reflect.set(window,"artwork044Handoff",values);new MutationObserver(()=>values.push((n as HTMLElement).dataset.headerScrollPriority??"")).observe(n,{attributes:true,attributeFilter:["data-header-scroll-priority"]});});
 await page.getByRole("dialog").evaluate((node,href)=>{const a=document.createElement("a");a.href=href!;a.textContent="Fiche synthétique suivante";node.append(a);a.click();},other);
 await expect(page).toHaveURL(new RegExp(other!+"$"));await expect(page.getByRole("dialog").getByTestId("artwork-experience")).toBeVisible();await expect(header).toHaveAttribute("data-header-scroll-priority","surface");
 await page.getByRole("button",{name:"Fermer la fiche de l’œuvre",exact:true}).click();await expect(page).toHaveURL(new RegExp(first+"$"));await expect(page.getByRole("dialog").getByTestId("artwork-experience")).toBeVisible();await expect(header).toHaveAttribute("data-header-scroll-priority","surface");
 expect(await page.evaluate(()=>Reflect.get(window,"artwork044Handoff"))).not.toContain("none");
 await page.getByRole("button",{name:"Fermer la fiche de l’œuvre",exact:true}).click();await expect(page.getByRole("dialog")).toHaveCount(0);await verifyArtworkOrigin(page,header,y,true);
});
