import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const file=process.env.E2E_GALLERY_FIXTURE;
test.skip(!file,'Requires isolated Masterpieces gallery fixture');
test('completes the final rail while the last object is visible on mobile and desktop',async({page})=>{
 test.setTimeout(90000);
 const fixture=JSON.parse(readFileSync(file!,'utf8')).sites[0];
 let first=true;
 for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
  await page.setViewportSize(viewport);await page.goto(fixture.siteOrigin+'/masterpieces');
  await expect(page.locator('[data-masterpieces]:visible')).toBeVisible();
  if(first){await page.getByRole('button',{name:'Compris',exact:true}).click();first=false;}
  await page.evaluate(()=>{
   const rail=document.querySelector('[data-masterpieces] .chronicle-axis')!;
   scrollTo(0,rail.getBoundingClientRect().bottom+scrollY-innerHeight+24);
  });
  const rail=page.locator('[data-masterpieces]:visible .chronicle-progress');
  await expect.poll(()=>rail.evaluate(n=>new DOMMatrixReadOnly(getComputedStyle(n).transform).m22)).toBeCloseTo(1,3);
  await expect(page.locator('[data-masterpieces]:visible .memory-chapter').last()).toHaveAttribute('data-year-reached','true');
  await expect(page.locator('[data-masterpieces]:visible .date-node .node-ink')).toHaveCount(3);
  await page.evaluate(()=>scrollBy(0,-160));
  await expect.poll(()=>rail.evaluate(n=>new DOMMatrixReadOnly(getComputedStyle(n).transform).m22)).toBeLessThan(1);
 }
});
