import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
const file=process.env.E2E_GALLERY_FIXTURE;
test.skip(!file,'Requires isolated Masterpieces gallery fixture');
test('reverses and replays years, dots, arrival and hero over repeated mobile and desktop visits',async({page})=>{
 test.setTimeout(90000);
 const fixture=JSON.parse(readFileSync(file!,'utf8')).sites[0];let first=true;
 for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
  await page.setViewportSize(viewport);await page.goto(fixture.siteOrigin+'/masterpieces');
  await page.locator('[data-masterpieces]:visible .node-drawing').first().waitFor({state:'attached'});
  if(first){await page.getByRole('button',{name:'Compris',exact:true}).click();first=false;}
  const chapter=page.locator('[data-masterpieces]:visible .memory-chapter').first();
  for(let cycle=0;cycle<2;cycle++){
   await page.locator('[data-masterpieces]:visible').evaluate(root=>{const node=root.querySelector('.date-node')!.getBoundingClientRect();scrollTo(0,node.top+node.height/2+scrollY-innerHeight*.68+2);});
   await expect(chapter).toHaveAttribute('data-year-state','complete');
   await expect(chapter).toHaveAttribute('data-year-reached','true');
   await expect(page.locator('[data-masterpieces]:visible .index-years a').first()).toHaveClass(/is-reached/);
   await page.evaluate(()=>scrollTo(0,0));
   await expect(chapter).toHaveAttribute('data-year-state','waiting');
   await expect(chapter).toHaveAttribute('data-year-reached','false');
   await expect(page.locator('[data-masterpieces]:visible .index-years a').first()).not.toHaveClass(/is-reached/);
   await expect(page.locator('[data-masterpieces]:visible .salle-light')).toHaveCSS('opacity','0');
   await expect(page.locator('[data-masterpieces]:visible .salle-object-motion')).toHaveCSS('opacity','1');
   expect(await chapter.locator('.year-stroke').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).opacity==='0'))).toBe(true);
   expect(await chapter.locator('.year-nib').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).opacity==='0'))).toBe(true);
   expect(await page.locator('[data-masterpieces]:visible .chronicle-progress').evaluate(n=>new DOMMatrixReadOnly(getComputedStyle(n).transform).m22)).toBe(0);
  }
 }
});
