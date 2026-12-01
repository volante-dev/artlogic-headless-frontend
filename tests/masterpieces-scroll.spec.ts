import {test,expect,type Page} from '@playwright/test';
import {readFileSync} from 'node:fs';
const file=process.env.E2E_GALLERY_FIXTURE;
test.skip(!file,'Requires isolated Masterpieces gallery fixture');
async function open(page:Page){
 const fixture=JSON.parse(readFileSync(file!,'utf8')).sites[0];
 await page.goto(fixture.siteOrigin+'/masterpieces');
 await page.locator('[data-masterpieces] .node-drawing').first().waitFor({state:'attached'});
 await page.getByRole('button',{name:'Compris',exact:true}).click();
}
async function startSamples(page:Page){
 await page.evaluate(()=>{
  const state=window as unknown as {scrollSamples:{y:number;t:number}[]};state.scrollSamples=[];
  const start=performance.now();function frame(t:number){state.scrollSamples.push({y:scrollY,t});if(t-start<1600)requestAnimationFrame(frame);}requestAnimationFrame(frame);
 });
}
async function result(page:Page,ceiling:number){
 await expect.poll(()=>page.evaluate(()=>(window as unknown as {scrollSamples:unknown[]}).scrollSamples.length)).toBeGreaterThan(30);
 await page.waitForTimeout(1000);
 const samples=await page.evaluate(()=>(window as unknown as {scrollSamples:{y:number;t:number}[]}).scrollSamples);
 const distance=samples.at(-1)!.y-samples[0]!.y;
 expect(distance).toBeGreaterThan(100);expect(distance).toBeLessThan(700);
 for(let i=1;i<samples.length;i++){
  const dt=samples[i]!.t-samples[i-1]!.t,dy=samples[i]!.y-samples[i-1]!.y;
  expect(Math.abs(dy)).toBeLessThanOrEqual(ceiling*dt/1000+3);
 }
 return distance;
}
test('caps a large desktop wheel gesture and keeps reversal, zoom and keyboard native',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});await open(page);
 await page.mouse.move(1000,600);await startSamples(page);await page.mouse.wheel(0,8000);await result(page,450);
 const before=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,-2000);await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(before-50);
 expect(await page.locator('[data-masterpieces]').evaluate(root=>{
  const event=new WheelEvent('wheel',{deltaY:100,ctrlKey:true,cancelable:true,bubbles:true});root.dispatchEvent(event);return event.defaultPrevented;
 })).toBe(false);
 await page.keyboard.press('End');await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(2000);
});
test('caps a fast real touch swipe and preserves the timeline link',async({browser},info)=>{
 test.skip(info.project.name!=='chromium','CDP touch gesture uses Chromium');
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const page=await context.newPage();await open(page);await startSamples(page);
  const cdp=await context.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:200,y:700}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:200,y:80}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await result(page,379.8);
  await page.keyboard.press('Home');await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(2);
  await page.getByRole('link',{name:'Remonter le temps',exact:true}).tap();
  await expect(page.locator('[data-masterpieces] .memory-chapter').first()).toHaveAttribute('data-year-reached','true');
 }finally{await context.close();}
});
test('leaves reduced-motion scrolling native',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:1000});await open(page);
 expect(await page.locator('[data-masterpieces]').evaluate(n=>n.style.touchAction)).toBe('');
 await page.mouse.move(1000,600);await page.mouse.wheel(0,2000);await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(1500);
});
