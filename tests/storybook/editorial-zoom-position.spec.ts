import {test,expect,type Locator} from '@playwright/test';

async function verifyAnchor(zoom:Locator){
 await zoom.scrollIntoViewIfNeeded();
 await expect(zoom).toBeEnabled();
 await expect.poll(()=>zoom.evaluate(button=>{
  const frame=button.parentElement!,image=frame.querySelector('img')!,style=getComputedStyle(image),rect=image.getBoundingClientRect(),control=button.getBoundingClientRect();
  const scale=Math.min(rect.width/image.naturalWidth,rect.height/image.naturalHeight),width=image.naturalWidth*scale,height=image.naturalHeight*scale;
  const [x,y]=style.objectPosition.split(' ').map(Number.parseFloat);
  const right=rect.left+(rect.width-width)*x!/100+width,bottom=rect.top+(rect.height-height)*y!/100+height;
  return Math.max(Math.abs(right-control.right-16),Math.abs(bottom-control.bottom-16));
 })).toBeLessThan(2);
}

for(const width of [390,1440])test('zoom stays on the painted photograph, including letterboxed images at '+width,async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width,height:900});
 await page.goto('/iframe.html?id=editorial-image-groups-reader--classic-zoom-anchors&viewMode=story&globals=locale:fr');
 const group=page.locator('[data-editorial-image-group]');
 await expect(group).toHaveAttribute('data-layout',width<900?'mobile':'desktop');
 const zooms=group.locator('[data-editorial-image-zoom]');
 await verifyAnchor(zooms.first());
 if(width<900){
  await group.getByRole('button',{name:'Slide 2',exact:true}).click();
  await expect(group.locator('[data-editorial-carousel]')).toHaveAttribute('data-editorial-carousel-state','ready');
  await verifyAnchor(zooms.first());
 }else{
  await verifyAnchor(zooms.nth(1));
  await page.setViewportSize({width:1100,height:750});
  await verifyAnchor(zooms.first());
  await verifyAnchor(zooms.nth(1));
 }
});
