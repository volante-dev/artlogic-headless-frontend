import {test,expect} from '@playwright/test';

const story='/iframe.html?id=editorial-image-groups-reader--classic-scroll-entrance&viewMode=story';

for(const width of [390,1440])test('classic scroll entrance never flashes a loaded image before its reveal at '+width,async({page})=>{
 await page.setViewportSize({width,height:600});
 let releaseGroup!:()=>void,releaseSplit!:()=>void;
 const groupGate=new Promise<void>(resolve=>releaseGroup=resolve);
 const splitGate=new Promise<void>(resolve=>releaseSplit=resolve);
 await page.route(/entrance=(group|split)$/,async route=>{
  await (route.request().url().endsWith('group')?groupGate:splitGate);
  await route.continue();
 });
 try{
  await page.goto(story);
  const group=page.locator('[data-editorial-image-group]');
  const split=page.locator('[data-text-media-gallery]').locator('../..');
  for(const [block,release] of [[group,releaseGroup],[split,releaseSplit]] as const){
   await expect(block).toHaveCSS('opacity','0');
   const images=block.locator('img');
   await expect(images.first()).toHaveAttribute('loading','eager');
   await block.evaluate(element=>element.scrollIntoView({block:'end',behavior:'instant'}));
   await page.waitForTimeout(100);
   // The actual frame is hidden until its responsive image has decoded.
   await expect(block).toHaveCSS('opacity','0');
   const trace=block.evaluate(async element=>{
    const frame=element.querySelector<HTMLElement>('[data-editorial-media-viewport]')!;
    const motion=element.querySelector<HTMLElement>('[data-editorial-motion-media]')??frame;
    const samples:{alpha:number;mask:number;decoded:boolean}[]=[];
    const start=performance.now();
    await new Promise<void>(resolve=>{
     function sample(){
      const hostStyle=getComputedStyle(element),frameStyle=getComputedStyle(frame),motionStyle=getComputedStyle(motion);
      const percentages=frameStyle.clipPath.match(/[\d.]+(?=%)/g)?.map(Number)??[];
      samples.push({alpha:Number(hostStyle.opacity)*Number(frameStyle.opacity)*(motion===frame?1:Number(motionStyle.opacity)),mask:Math.max(0,...percentages),decoded:Array.from(element.querySelectorAll('img')).every(img=>img.complete&&img.naturalWidth>0)});
      if(performance.now()-start<2300)requestAnimationFrame(sample);else resolve();
     }
     requestAnimationFrame(sample);
    });
    return samples;
   });
   release();
   const samples=await trace;
   const displayed=samples.map(s=>s.alpha*(1-s.mask/100));
   expect(displayed[0]).toBeLessThan(.1);
   expect(displayed.at(-1)).toBeGreaterThan(.98);
   expect(samples.filter((s,index)=>displayed[index]!>.1).every(s=>s.decoded)).toBe(true);
   // The first fully revealed frame must never be followed by a hidden one.
   const firstFull=displayed.findIndex(value=>value>.98);
   expect(firstFull).toBeGreaterThan(0);
   expect(displayed.slice(firstFull).every(value=>value>.95)).toBe(true);
   await expect(block).toHaveCSS('opacity','1');
  }
 }finally{releaseGroup();releaseSplit();}
});

test('classic scroll entrance releases a slow or failed image without replaying the animation',async({page})=>{
 await page.setViewportSize({width:1440,height:600});
 let release!:()=>void;
 const gate=new Promise<void>(resolve=>release=resolve);
 await page.route(/entrance=group$/,async route=>{await gate;await route.abort();});
 try{
  await page.goto(story);
  const group=page.locator('[data-editorial-image-group]');
  await expect(group).toHaveCSS('opacity','0');
  await group.evaluate(element=>element.scrollIntoView({block:'end',behavior:'instant'}));
  await expect(group).toHaveCSS('opacity','1',{timeout:3000});
  release();
  await expect(group.getByRole('alert')).toHaveCount(3);
  await expect(group).toHaveCSS('opacity','1');
 }finally{release();}
});
