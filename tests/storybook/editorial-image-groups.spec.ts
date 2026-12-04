import {test,expect} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
const review='../backend/specs/014-responsive-image-compositions/review';
for(const [name,count] of [['diptych',2],['triptych',3]] as const)for(const suffix of ['', '-reveal', '-zoom-out']){
 test(name+suffix+' renders equal columns and one mobile gallery with accessible controls',async({page},info)=>{
  await page.setViewportSize({width:1440,height:1000});await page.goto('/iframe.html?id=editorial-image-groups-blocks--'+name+suffix+'&viewMode=story');const group=page.locator('[data-editorial-image-group]');await expect(group).toHaveAttribute('data-layout','desktop');await expect(group.locator('img')).toHaveCount(count);await expect(group.locator('img').first()).toHaveCSS('opacity','1');await expect.poll(()=>group.locator("[data-group-motion-frame]").evaluateAll(nodes=>nodes.every(n=>{const style=getComputedStyle(n);return style.opacity==="1"&&["none","matrix(1, 0, 0, 1, 0, 0)"].includes(style.transform);}))).toBe(true);const frames=await group.locator('[data-editorial-media-viewport]').evaluateAll(nodes=>nodes.map(n=>({w:n.clientWidth,h:n.clientHeight})));expect(new Set(frames.map(f=>f.h)).size).toBe(1);await mkdir(review,{recursive:true});await page.screenshot({path:review+'/'+info.project.name+'-'+name+suffix+'-actual-desktop.png'});
  await page.setViewportSize({width:390,height:844});await expect(group).toHaveAttribute('data-layout','mobile');await expect(group.locator('img')).toHaveCount(1);await group.getByRole('button',{name:'Slide suivante',exact:true}).click();await expect(group.locator('[data-editorial-carousel]')).toHaveAttribute('data-editorial-carousel-state','ready');await expect(group.getByRole('button',{name:'Slide 2',exact:true})).toHaveAttribute('aria-current','true');expect(await group.locator('[data-editorial-carousel-navigation]').evaluate(n=>getComputedStyle(n).color)).toBe('rgb(255, 255, 255)');await page.screenshot({path:review+'/'+info.project.name+'-'+name+suffix+'-actual-mobile.png'});
 });
}
test('one or zero survivors never expose useless navigation',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/iframe.html?id=editorial-image-groups-blocks--single-survivor&viewMode=story');await expect(page.locator('[data-editorial-image-group] img')).toHaveCount(1);await expect(page.locator('[data-editorial-carousel-navigation]')).toHaveCount(0);await page.goto('/iframe.html?id=editorial-image-groups-blocks--no-survivors&viewMode=story');await expect(page.locator('[data-editorial-image-group]')).toHaveCount(0);});
test('group engine failure keeps every image readable and releases the page',async({page})=>{await page.goto('/iframe.html?id=editorial-image-groups-reader--engine-failure&viewMode=story');const reader=page.locator('[data-editorial-eligible]');await expect(reader).toHaveAttribute('data-editorial-immersive','true');await reader.getByRole('button',{name:'Section suivante',exact:true}).click();await expect(reader).not.toHaveAttribute('data-editorial-immersive','true');await expect(reader.locator('[data-editorial-image-group] img')).toHaveCount(3);expect(await page.evaluate(()=>getComputedStyle(document.documentElement).overflow)).not.toBe('hidden');});
test('resize during a group appearance cancels the old epoch without leaving a mask',async({page})=>{await page.setViewportSize({width:1440,height:1000});await page.goto('/iframe.html?id=editorial-image-groups-reader--immersive&viewMode=story');const reader=page.locator('[data-editorial-immersive=true]');await expect(reader).toBeVisible();await reader.getByRole('button',{name:'Section suivante',exact:true}).click();await expect(reader).toHaveAttribute('data-reader-state','transitioning');await page.setViewportSize({width:390,height:844});await expect(reader).toHaveAttribute('data-reader-state','ready');await reader.getByRole('navigation',{name:'Parcours de lecture'}).getByRole('button').last().click();await expect(reader).toHaveAttribute('data-reader-state','ready');const active=reader.locator('[data-state=active]');expect(await active.locator('[data-editorial-media-viewport]').first().evaluate(n=>n.clientHeight)).toBeGreaterThan(500);await expect(active.locator('[data-editorial-carousel-navigation]')).toHaveCSS('opacity','1');});
test('long captions remain keyboard-scrollable without advancing the immersive view',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/iframe.html?id=editorial-image-groups-reader--long-caption&viewMode=story');const reader=page.locator('[data-editorial-immersive=true]');await expect(reader).toBeVisible();await reader.getByRole('button',{name:'Section suivante',exact:true}).click();await expect(reader).toHaveAttribute('data-reader-state','ready');const active=reader.locator('[data-state=active]'),id=await active.getAttribute('data-editorial-view-id'),caption=active.locator('figcaption'),details=caption.locator('[data-editorial-caption-details]');await expect(caption).toHaveAttribute('tabindex','0');expect(await details.evaluate(n=>n.scrollHeight>n.clientHeight)).toBe(true);await caption.focus();await page.keyboard.press('ArrowDown');await expect.poll(()=>details.evaluate(n=>n.scrollTop)).toBeGreaterThan(0);await expect(active).toHaveAttribute('data-editorial-view-id',id!);});

for(const width of [390,1980])test('classic portrait media and every block stay bounded at '+width,async({page})=>{await page.setViewportSize({width,height:700});await page.goto('/iframe.html?id=editorial-image-groups-reader--classic-portraits&viewMode=story');const groups=page.locator('[data-editorial-image-group]');await expect(groups).toHaveCount(2);await expect(groups.first()).toHaveAttribute('data-layout',width<900?'mobile':'desktop');const measurements=await groups.first().evaluate(group=>{const parent=group.parentElement!,header=parent.closest('[data-editorial-layout]')?.querySelector('header');return{available:innerHeight-(header?.getBoundingClientRect().height??0),widths:Array.from(parent.children).map(n=>n.getBoundingClientRect().width),heights:Array.from(parent.querySelectorAll('[data-editorial-media-viewport], [data-editorial-media-viewport] img')).map(n=>n.getBoundingClientRect().height)};});for(const w of measurements.widths)expect(w).toBeLessThanOrEqual(1440);for(const h of measurements.heights)expect(h).toBeLessThanOrEqual(measurements.available*.8+2);});
for(const width of [390,1440])test('immersive media and carousel fill the useful screen at '+width,async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width,height:900});await page.goto('/iframe.html?id=editorial-article--controlled-immersive&viewMode=story');const reader=page.locator('[data-editorial-immersive=true]');await expect(reader).toBeVisible();const steps=reader.getByRole('navigation',{name:'Parcours de lecture'}).getByRole('button');for(const index of [2,4]){await steps.nth(index).click();await expect(reader).toHaveAttribute('data-reader-state','ready');const geometry=await reader.evaluate(element=>{const r=element.getBoundingClientRect(),v=element.querySelector('[data-state=active] [data-editorial-media-viewport]')!.getBoundingClientRect();return{dx:v.x-r.x,dy:v.y-r.y,dw:v.width-r.width,dh:v.height-r.height};});expect(Math.abs(geometry.dx)+Math.abs(geometry.dy)+Math.abs(geometry.dw)+Math.abs(geometry.dh)).toBeLessThan(2);}});

for(const width of [390,1440])test('classic contain keeps full photographs and frameless zoom at '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto('/iframe.html?id=editorial-image-groups-reader--classic-contain&viewMode=story&globals=locale:fr');
 const reader=page.locator('[data-editorial-document]');
 await expect(reader).toBeVisible();
 const frames=reader.locator('[data-editorial-media-viewport]:has(img)');
 if(width===1440){await page.waitForTimeout(11000);await expect(reader.getByRole('alert')).toHaveCount(0);}
 await expect(frames.first()).toBeVisible();
 for(const frame of await frames.all()){
  await expect(frame).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
  await expect(frame.locator('img')).toHaveCSS('object-fit','contain');
 }
 const zoom=reader.locator('[data-editorial-image-group]').first().locator('[data-editorial-image-zoom]').first();
 await zoom.scrollIntoViewIfNeeded();
 await expect(zoom).toBeEnabled();
 await expect(zoom).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await expect(zoom).toHaveCSS('color','rgb(255, 255, 255)');
 await expect(zoom).toHaveCSS('box-shadow','none');
 await expect(zoom.locator('svg')).toHaveCSS('filter',/drop-shadow/);
 await expect(zoom.locator('circle')).toHaveCount(0);
 await zoom.click();
 const dialog=page.getByRole('dialog');
 await expect(dialog).toBeVisible();
 await expect(dialog.locator('img')).toHaveCSS('object-fit','contain');
 await page.keyboard.press('Escape');
 await expect(dialog).toHaveCount(0);
 // Safari does not transfer focus on pointer clicks. Verify restoration from the keyboard path.
 await zoom.focus();
 await page.keyboard.press('Enter');
 await expect(dialog).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(dialog).toHaveCount(0);
 await expect(zoom).toBeFocused();
});
