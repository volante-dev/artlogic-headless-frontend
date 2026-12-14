import {test,expect} from "@playwright/test";
import {readFileSync} from "node:fs";

const fixture=()=>{
 const file=process.env.E2E_GALLERY_FIXTURE;
 return file?JSON.parse(readFileSync(file,"utf8")).sites[0].document048 as {id:string;href:string;title:string;photos:number}|undefined:undefined;
};
if(process.env.E2E_ARTWORK_DOCUMENT_048==="1"&&!fixture())throw new Error("Missing artwork document 048 fixture");
test.skip(!fixture(),"requires the dedicated --document-048 gallery fixture");

test("direct artwork and strict browser reread use the same public work",async({page})=>{
 const artwork=fixture()!;
 const document=await page.goto(artwork.href);
 expect(document?.status()).toBe(200);
 expect(document?.headers()["x-artwork-document-trace-id"]).toMatch(/^[a-f0-9-]{36}$/);
 const view=page.locator("[data-artwork-document-view]");
 await expect(view.getByRole("heading",{name:artwork.title,exact:true})).toBeVisible();
 const bff=await page.request.get("/api/artwork-documents/"+artwork.id+"?locale=fr");
 expect(bff.status(),(await bff.text()).slice(0,200)).toBe(200);
 expect(await bff.json()).toMatchObject({scope:"public",mode:"fresh",experience:{artwork:{id:artwork.id}}});
});

test("one visible first photo can be read when application scripts are unavailable",async({browser,baseURL})=>{
 const artwork=fixture()!;
 const context=await browser.newContext({javaScriptEnabled:false,baseURL});
 try{
  const page=await context.newPage();
  const response=await page.goto(artwork.href);
  expect(response?.status()).toBe(200);
  const content=page.locator("article").filter({has:page.getByRole("heading",{name:artwork.title,exact:true})});
  await expect(content.getByRole("heading",{name:artwork.title,exact:true})).toBeVisible();
  const firstPhoto=content.locator("img").first();
  await expect(firstPhoto).toBeVisible();
  expect(await firstPhoto.evaluate(photo=>{
   for(let node:Element|null=photo;node;node=node.parentElement){
    if(Number(getComputedStyle(node).opacity)<0.95)return false;
   }
   return true;
  })).toBe(true);
  await expect(content.getByRole("link",{name:/^Vue 2$/i})).toBeVisible();
 }finally{await context.close();}
});

test("a catalogue click opens the document and closing restores the catalogue",async({page})=>{
 const artwork=fixture()!;
 const catalogue="/artworks?q="+encodeURIComponent(artwork.title);
 await page.goto(catalogue);
 const card=page.locator(`[data-artwork-card] a[href="${artwork.href}"],[data-testid="artwork-card"] a[href="${artwork.href}"]`).first();
 await card.click();
 await expect(page.locator("[data-artwork-document-view]").getByRole("heading",{name:artwork.title,exact:true})).toBeVisible();
 await page.locator('[data-artwork-dialog-controls] a[role="button"]').filter({visible:true}).click();
 await expect(page).toHaveURL(url=>url.pathname==="/artworks"&&url.searchParams.get("q")===artwork.title);
 await expect(card).toBeVisible();
});

test("a stalled catalogue click expires and closing discards its late response",async({page})=>{
 const artwork=fixture()!;
 const catalogue="/artworks?q="+encodeURIComponent(artwork.title);
 await page.goto(catalogue);
 const card=page.locator(`[data-artwork-card] a[href="${artwork.href}"],[data-testid="artwork-card"] a[href="${artwork.href}"]`).first();
 await expect(card).toBeVisible();
 let release!:()=>void;
 const gate=new Promise<void>(resolve=>{release=resolve;});
 await page.route(url=>url.pathname===artwork.href,async route=>{
  await gate;
  await route.continue().catch(()=>undefined);
 });
 try{
  await card.click();
  const status=page.locator('[data-artwork-route-state="error"]');
  await expect(page.locator('[data-artwork-route-state="loading"]')).toBeAttached();
  await expect(status).toBeVisible({timeout:10500});
  await expect(page.locator("[data-artwork-document-view]")).toHaveCount(0);
  await page.locator('[data-artwork-dialog-controls] a[role="button"]').filter({visible:true}).click();
  release();
  await expect(page).toHaveURL(url=>url.pathname==="/artworks"&&url.searchParams.get("q")===artwork.title);
  await expect(card).toBeVisible();
  await expect(page.locator("[data-artwork-document-view]")).toHaveCount(0);
 }finally{release();}
});
