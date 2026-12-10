import {test,expect} from "@playwright/test";
import {mkdir,readFile,writeFile} from "node:fs/promises";
import {resolve} from "node:path";

const root=resolve(".runtime/glass047-baseline");
test.skip(process.env.GLASS_BASELINE_CAPTURE!=="true"&&process.env.GLASS_BASELINE_COMPARE!=="true","Explicit reference capture or comparison required.");
for(const width of [390,1440]) {
 test("immersive reference "+width,async({page,browserName})=>{
  await page.setViewportSize({width,height:844});
  await page.goto("/iframe.html?id=components-siteheader--scroll-reveal-immersive&viewMode=story&globals=locale:fr;width:"+width);
  const header=page.locator("header");
  await expect(header).toHaveAttribute("data-header-scroll-state","natural");
  await page.evaluate(()=>document.fonts.ready);
  await mkdir(root,{recursive:true});
  const capture=async(name:string)=>{
   const path=resolve(root,browserName+"-"+width+"-"+name),image=await page.screenshot({animations:"disabled"});
   const geometry=await header.evaluate(h=>({box:h.getBoundingClientRect().toJSON(),color:getComputedStyle(h).color,links:[...h.querySelectorAll("a,button")].filter(e=>e.getBoundingClientRect().height>0).map(e=>({label:e.textContent,box:e.getBoundingClientRect().toJSON()}))}));
   if(process.env.GLASS_BASELINE_COMPARE==="true"){
    expect(geometry).toEqual(JSON.parse(await readFile(path+".json","utf8")));
    expect(image.equals(await readFile(path+".png"))).toBe(true);
   }else{await writeFile(path+".png",image);await writeFile(path+".json",JSON.stringify(geometry,null,2));}
  };
  await capture("closed");
  if(width===390){
   await header.locator("button[aria-controls=site-navigation]").click();
   await expect(header).toHaveAttribute("data-menu-motion","open");
   await page.waitForTimeout(300);
   await capture("open");
  }
 });
}

for(const width of [390,1440])test("V0 ordinary geometry "+width,async({page,browserName})=>{
 test.skip(process.env.GLASS_BASELINE_CAPTURE!=="true","Ordinary V0 reference only; V1 intentionally changes it.");
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=components-siteheader--scroll-reveal&viewMode=story&globals=locale:fr;width:"+width);
 const h=page.locator("header");
 await expect(h).toHaveAttribute("data-header-scroll-state","natural");
 await mkdir(root,{recursive:true});
 const capture=async(name:string)=>{
  const prefix=resolve(root,browserName+"-"+width+"-ordinary-"+name);
  await page.screenshot({path:prefix+".png"});
  const metrics=await h.evaluate(n=>({box:n.getBoundingClientRect().toJSON(),color:getComputedStyle(n).color,background:getComputedStyle(n).backgroundColor,links:[...n.querySelectorAll("a[href],button")].filter(el=>el.checkVisibility()).map(el=>({label:el.textContent,box:el.getBoundingClientRect().toJSON(),color:getComputedStyle(el).color}))}));
  await writeFile(prefix+".json",JSON.stringify(metrics,null,2));
 };
 await capture("natural");
 await page.evaluate(()=>scrollTo(0,900));await expect(h).toHaveAttribute("data-header-scroll-state","parked");await capture("parked");
 await page.mouse.move(80,600);await page.mouse.wheel(0,-50);await expect(h).toHaveAttribute("data-header-scroll-state","floating");await capture("floating");
});
