import {test,expect,type Locator} from '@playwright/test';

const story=(name:string)=>`/iframe.html?id=editorial-article--${name}&viewMode=story`;
const offset=(copy:Locator)=>copy.evaluate(element=>{const transform=getComputedStyle(element).transform;return transform==='none'?0:new DOMMatrixReadOnly(transform).m42;});

for(const kind of ['publication','exhibition','news'])for(const width of [390,1440])test(`classic ${kind} header has a subtle reversible parallax at ${width}`,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto(story('parallax-'+kind));
 const hero=page.locator('[data-editorial-header-parallax]');
 const copy=hero.locator('[data-editorial-header-copy]');
 await expect(hero).toBeVisible();
 await expect.poll(()=>offset(copy)).toBe(0);
 const before=await hero.evaluate(element=>({height:element.getBoundingClientRect().height,coverTransform:getComputedStyle(element.querySelector('img')!).transform}));
 await page.evaluate(()=>window.scrollTo({top:300,behavior:'instant'}));
 await expect.poll(()=>offset(copy)).toBeGreaterThan(2);
 expect(await offset(copy)).toBeLessThanOrEqual(width<900?24:48);
 expect(await hero.evaluate(element=>({height:element.getBoundingClientRect().height,coverTransform:getComputedStyle(element.querySelector('img')!).transform}))).toEqual(before);
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
 await expect.poll(()=>offset(copy)).toBeLessThan(.1);
});

test('classic headers respect reduced motion even if the preference changes after scrolling',async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 await page.goto(story('parallax-publication'));
 const copy=page.locator('[data-editorial-header-copy]');
 await expect(copy).toBeVisible();
 await page.evaluate(()=>window.scrollTo({top:300,behavior:'instant'}));
 await expect.poll(()=>offset(copy)).toBeGreaterThan(2);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect.poll(()=>offset(copy)).toBe(0);
 await page.evaluate(()=>window.scrollTo({top:450,behavior:'instant'}));
 await expect.poll(()=>offset(copy)).toBe(0);
});

test('coverless classic headers still move subtly, while immersive opening stays untouched',async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 await page.goto(story('without-cover'));
 const copy=page.locator('[data-editorial-header-copy]');
 await expect(copy).toBeVisible();
 await page.evaluate(()=>window.scrollTo({top:200,behavior:'instant'}));
 await expect.poll(()=>offset(copy)).toBeGreaterThan(2);
 await page.goto(story('controlled-immersive'));
 const reader=page.locator('[data-editorial-immersive=true]');
 await expect(reader).toBeVisible();
 await expect(reader.locator('[data-editorial-header-copy]')).toBeVisible();
 await expect(reader.locator('[data-editorial-header-parallax]')).toHaveCount(0);
});
