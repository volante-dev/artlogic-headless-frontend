import {expect,test} from "@playwright/test";

for(const width of [390,768,1440])test("expertise steps have responsive spacing at "+width,async({page})=>{
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=sections-editorialcards--expertise-steps&viewMode=story&globals=locale:fr;width:"+width);
 const list=page.locator("main section ul"),cards=list.locator("li");await expect(cards).toHaveCount(5);
 const layout=await list.evaluate(node=>{const style=getComputedStyle(node);return {row:parseFloat(style.rowGap),column:parseFloat(style.columnGap),columns:style.gridTemplateColumns.split(" ").length};});
 expect(layout.row).toBeGreaterThanOrEqual(28);expect(layout.column).toBeGreaterThanOrEqual(28);expect(layout.columns).toBe(width>950?3:width>500?2:1);
 const first=(await cards.nth(0).boundingBox())!,nextRow=(await cards.nth(layout.columns).boundingBox())!;
 expect(nextRow.y-first.y-first.height).toBeGreaterThanOrEqual(27);
 if(layout.columns>1){const next=(await cards.nth(1).boundingBox())!;expect(next.x-first.x-first.width).toBeGreaterThanOrEqual(27);}
 await page.goto("/iframe.html?id=sections-editorialcards--grid&viewMode=story&globals=locale:fr;width:"+width);
 await expect(page.locator("main section ul")).toHaveCSS("gap","2px");
});
