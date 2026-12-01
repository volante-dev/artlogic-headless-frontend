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
  await page.locator('[data-masterpieces]:visible .node-drawing').first().waitFor({state:'attached'});
  if(first){await page.getByRole('button',{name:'Compris',exact:true}).click();first=false;}
  if(viewport.width===390){
   const previousHeight=await page.locator('[data-masterpieces]:visible .chronicle-axis').evaluate(n=>(n as HTMLElement).offsetHeight);
   await page.locator('[data-masterpieces]:visible').evaluate(root=>{const card=[...root.querySelectorAll<HTMLElement>('.memory-object')].at(-1)!;card.style.minHeight=(card.offsetHeight+600)+'px';});
   await expect.poll(()=>page.locator('[data-masterpieces]:visible .chronicle-axis').evaluate(n=>(n as HTMLElement).offsetHeight)).toBeGreaterThan(previousHeight+500);
  }
  await page.locator('[data-masterpieces]:visible').evaluate(root=>{
   const rail=root.querySelector('.chronicle-axis')!;
   scrollTo(0,rail.getBoundingClientRect().bottom+scrollY-innerHeight+24);
  });
  const rail=page.locator('[data-masterpieces]:visible .chronicle-progress');
  try{await expect.poll(()=>rail.evaluate(n=>new DOMMatrixReadOnly(getComputedStyle(n).transform).m22)).toBeCloseTo(1,3);}catch(error){console.log(await page.locator('[data-masterpieces]:visible').evaluate(root=>({viewport:innerWidth,scrollY,rootHeight:(root as HTMLElement).offsetHeight,axis:root.querySelector('.chronicle-axis')!.getBoundingClientRect().toJSON(),last:[...root.querySelectorAll('.memory-object')].at(-1)!.getBoundingClientRect().toJSON()})));throw error;}
  if(viewport.width===390)await expect.poll(()=>page.locator('[data-masterpieces]:visible').evaluate(root=>{const axis=root.querySelector('.chronicle-axis')!.getBoundingClientRect(),last=[...root.querySelectorAll('.memory-object')].at(-1)!.getBoundingClientRect();return Math.abs(axis.bottom-last.bottom);})).toBeLessThan(2);
  expect(await page.locator('[data-masterpieces]:visible').evaluate(root=>{const line=root.querySelector('.chronicle-progress')!.getBoundingClientRect(),card=[...root.querySelectorAll('.memory-object')].at(-1)!.getBoundingClientRect();return line.bottom-card.bottom;})).toBeGreaterThanOrEqual(-2);
  await expect(page.locator('[data-masterpieces]:visible .memory-chapter').last()).toHaveAttribute('data-year-reached','true');
  await expect(page.locator('[data-masterpieces]:visible .date-node .node-ink')).toHaveCount(3);
  await page.evaluate(()=>scrollBy(0,-160));
  await expect.poll(()=>rail.evaluate(n=>new DOMMatrixReadOnly(getComputedStyle(n).transform).m22)).toBeLessThan(1);
 }
});
