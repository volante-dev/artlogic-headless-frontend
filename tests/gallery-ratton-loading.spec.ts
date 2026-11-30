import {test,expect,type Page} from '@playwright/test';
import {rattonSites,rattonWork} from './ratton-fixture';
async function record(page:Page){await page.evaluate(()=>{const samples:object[]=[];Reflect.set(window,'rattonDecodedEntrance',samples);let frames=0;const sample=()=>{const root=document.querySelector<HTMLElement>('[data-artwork-view="lucas-ratton"]'),image=root?.querySelector<HTMLImageElement>('[data-ratton-current] img');if(root)samples.push({opacity:Number(getComputedStyle(root).opacity),visible:getComputedStyle(root).visibility!=='hidden',decoded:Boolean(image?.complete&&image.naturalWidth),ready:root.dataset.rattonImageReady});if(++frames<300)requestAnimationFrame(sample);};requestAnimationFrame(sample);});}
async function faded(page:Page){await expect.poll(()=>page.evaluate(()=>{const samples=Reflect.get(window,'rattonDecodedEntrance') as {opacity:number;visible:boolean;decoded:boolean}[];return samples.some(s=>s.visible&&s.opacity>.02&&s.opacity<.98);})).toBe(true);expect(await page.evaluate(()=>{const samples=Reflect.get(window,'rattonDecodedEntrance') as {opacity:number;visible:boolean;decoded:boolean}[];return samples.every(s=>!s.visible||s.opacity<.01||s.decoded);})).toBe(true);}
async function transparentShell(page:Page){
 await expect(page.locator('[data-artwork-surface]')).toHaveCount(0);
 for(const dialog of await page.getByRole('dialog').all())await expect(dialog).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
}
for(const width of [390,1440])test(`keeps the blurred origin through slow route and photo handoffs at ${width}px`,async({page},info)=>{
 test.setTimeout(90000);await page.setViewportSize({width,height:900});const site=rattonSites()[0]!,id=rattonWork(12);
 await page.goto(site.siteOrigin+'/artworks?q=recette-aucune-cible');const notice=page.getByRole('button',{name:'Compris',exact:true});if(await notice.isVisible())await notice.click();
 const payload=await(await page.request.get(site.siteOrigin+'/api/artwork-experiences/'+id+'?locale=fr')).json(),photoId=payload.artwork.media[0].id as string;
 let routeRelease!:()=>void,imageRelease!:()=>void;const routeHeld=new Promise<void>(resolve=>{routeRelease=resolve;}),imageHeld=new Promise<void>(resolve=>{imageRelease=resolve;});
 await page.route('**/*',async route=>{const request=route.request();if(request.headers().rsc==='1'&&new URL(request.url()).pathname==='/artworks/'+id)await routeHeld;if(request.resourceType()==='image'&&request.url().includes(photoId))await imageHeld;await route.continue();});
 try{
  await page.evaluate(id=>{const link=document.createElement('a');link.href='/artworks/'+id;link.textContent='Ouvrir la fiche';link.dataset.slowOpening='';document.querySelector('main')!.prepend(link);},id);
  await record(page);await page.locator('[data-slow-opening]').click();await expect(page.getByRole('dialog')).toBeVisible();await page.waitForTimeout(450);
  await expect(page.locator('[data-artwork-background]')).toHaveCSS('filter','blur(8px)');await transparentShell(page);await expect(page.locator('[data-artwork-route-state="loading"]')).toBeVisible();
  await page.screenshot({path:info.outputPath('blur-before-route-'+width+'.png')});routeRelease();
  const root=page.locator('[data-artwork-view="lucas-ratton"]');await expect(root).toHaveAttribute('data-ratton-image-ready','pending');await page.waitForTimeout(450);await transparentShell(page);await expect(root).toHaveCSS('opacity','0');await expect(page.locator('[data-artwork-background]')).toHaveCSS('filter','blur(8px)');
  await page.screenshot({path:info.outputPath('blur-before-photo-'+width+'.png')});imageRelease();await expect(root).toBeVisible();await expect(root).toHaveCSS('opacity','1');await faded(page);
  expect(await root.evaluate(node=>getComputedStyle(node).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');await transparentShell(page);
  await page.screenshot({path:info.outputPath('decoded-modal-'+width+'.png')});
 }finally{routeRelease();imageRelease();}
});
for(const width of [390,1440])test(`decoded photographs, repeat entrances and unboxed edge controls at ${width}px`,async({page},info)=>{
 test.setTimeout(90000);await page.setViewportSize({width,height:900});const site=rattonSites()[0]!,id=rattonWork(12);await page.goto(site.siteOrigin+'/artworks');const notice=page.getByRole('button',{name:'Compris',exact:true});if(await notice.isVisible())await notice.click();
 const response=await page.request.get(site.siteOrigin+'/api/artwork-experiences/'+id+'?locale=fr'),media=(await response.json()).artwork.media as {id:string}[],requested=new Set<string>();expect(media).toHaveLength(12);
 page.on('request',r=>{if(r.resourceType()==='image')for(const photo of media)if(r.url().includes(photo.id))requested.add(photo.id);});let release!:()=>void;const held=new Promise<void>(resolve=>{release=resolve;});await page.route('**/media/**',async route=>{if(route.request().url().includes(media[0]!.id))await held;await route.continue();});
 try{
  await page.goto(site.siteOrigin+'/artworks/'+id,{waitUntil:'domcontentloaded'});const root=page.locator('[data-artwork-view="lucas-ratton"]');await expect(root).toHaveAttribute('data-ratton-image-ready','pending');await page.waitForTimeout(450);await expect(root).toHaveCSS('opacity','0');await expect(page.locator('[data-artwork-loading]')).toBeVisible();await record(page);release();await expect(root).toBeVisible();await expect(root).toHaveCSS('opacity','1');await faded(page);
  await expect.poll(()=>requested.size).toBe(12);expect(await root.locator('[data-ratton-photo]').count()).toBeLessThanOrEqual(3);
  const navigation=root.locator('[data-ratton-navigation]'),buttons=navigation.locator('button'),carousel=root.locator('[data-ratton-carousel]');await expect(buttons.first()).toBeDisabled();
  for(const button of await buttons.all()){await expect(button).toHaveCSS('background-color','rgba(0, 0, 0, 0)');await expect(button).toHaveCSS('box-shadow','none');expect((await button.boundingBox())!.width).toBeGreaterThanOrEqual(44);}
  const nav=await navigation.boundingBox(),previous=await buttons.first().boundingBox(),next=await buttons.last().boundingBox(),frame=await carousel.boundingBox();expect(Math.abs(previous!.x-frame!.x)).toBeLessThanOrEqual(1);expect(Math.abs(next!.x+next!.width-frame!.x-frame!.width)).toBeLessThanOrEqual(1);expect(Math.abs(nav!.width-frame!.width)).toBeLessThanOrEqual(1);
  await expect(root.locator('[data-ratton-reading]')).toHaveCSS('padding-top',width<960?'28px':'20px');await buttons.last().hover();await expect(buttons.last()).toHaveCSS('background-color','rgba(0, 0, 0, 0)');await buttons.last().click();await expect(root.locator('[data-ratton-counter]')).toHaveText('2 / 12');await buttons.first().click();await expect(root.locator('[data-ratton-counter]')).toHaveText('1 / 12');await expect(root.locator('[data-ratton-current]')).toHaveCSS('opacity','1');await page.screenshot({path:info.outputPath('ratton-layout-'+width+'.png')});
  for(let visit=0;visit<2;visit++){await page.getByRole('button',{name:'Fermer la fiche de l’œuvre',exact:true}).click();await expect(page.getByRole('dialog')).toHaveCount(0);await page.evaluate(id=>{document.querySelector('[data-loading-reopen]')?.remove();const link=document.createElement('a');link.href='/artworks/'+id;link.dataset.loadingReopen='';link.textContent='Ouvrir la fiche';document.querySelector('main')!.prepend(link);},id);await record(page);await page.locator('[data-loading-reopen]').click();await expect(root).toBeVisible();await expect(root).toHaveCSS('opacity','1');await faded(page);}
 }finally{release();}
});
