import {test,expect} from '@playwright/test';
import {control} from './helpers';
import {presentationFixture} from './presentation-fixture';
test.beforeEach(async({request})=>{await control(request,'presentation-mode',{mode:'demo'});});
test('046 hero poster remains useful during delayed descriptor and preserves explicit play intent',async({page})=>{
 const data=presentationFixture();await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:390,height:844});
 let unblock:()=>void=()=>{};const blocked=new Promise<void>(resolve=>{unblock=resolve;});
 await page.route('**/api/public-media-delivery/descriptors/query',async route=>{await blocked;await route.continue();});
 try{
  await page.goto('/');const hero=page.getByTestId('hero-media').filter({visible:true}),video=hero.locator('video');await expect(hero.getByRole('heading',{name:data.heading.fr,exact:true})).toBeVisible();await expect(hero.getByRole('link',{name:data.discoverLabel.fr,exact:true})).toBeVisible();await expect(video).toHaveAttribute('preload','none');await expect(video.locator('source')).toHaveCount(0);expect(await video.getAttribute('src')).toBeNull();
  await page.getByRole('button',{name:'Lire le film',exact:true}).click();expect(await video.getAttribute('src')).toBeNull();unblock();
  await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.currentTime),{timeout:15000}).toBeGreaterThan(.1);await expect(video).toHaveAttribute('data-progressive-frame','true');await expect(video).toHaveAttribute('src',/^\/public-media\/v1\/presentation\//);
  await page.getByRole('button',{name:'Mettre le film en pause',exact:true}).click();await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.paused)).toBe(true);
 }finally{unblock();}
});

test('046 explicit absence of the capability retains the authorized legacy film',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.route('**/api/public-media-delivery/capabilities',route=>route.fulfill({json:{version:1,enabled:false,classes:[]}}));await page.goto('/');const video=page.getByTestId('hero-media').filter({visible:true}).locator('video');await expect(video).toHaveAttribute('preload','none');await page.getByRole('button',{name:'Lire le film',exact:true}).click();await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.currentTime),{timeout:15000}).toBeGreaterThan(.1);await expect(video).toHaveAttribute('src',/^\/presentation-assets\//);
});

test('the first HTML admits the poster, while automatic video waits for its decoded image',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 const posterId=presentationFixture().assets.poster.split('/').at(-1)!.split('?')[0]!;
 let release:()=>void=()=>{};const gate=new Promise<void>(resolve=>{release=resolve;});
 await page.route(new RegExp('/(?:presentation-assets|public-media/v1/presentation)/'+posterId+'(?:[/?]|$)'),async route=>{if(route.request().resourceType()==='image'){await gate;}await route.continue();});
 try{
  const response=await page.goto('/',{waitUntil:'domcontentloaded'});expect(response?.status()).toBe(200);
  const hero=page.getByTestId('hero-media').filter({visible:true}),poster=hero.locator('img[data-hero-poster]'),video=hero.locator('video');
  await expect(poster).toHaveAttribute('src',/\/(?:presentation-assets|public-media\/v1\/presentation)\//);
  await expect(hero.getByRole('link',{name:presentationFixture().discoverLabel.fr,exact:true})).toBeVisible();
  await page.waitForTimeout(1300);expect(await video.getAttribute('src')).toBeNull();
  release();await expect.poll(()=>poster.evaluate((image:HTMLImageElement)=>image.complete&&image.naturalWidth>0)).toBe(true);
  await expect(video).toHaveAttribute('data-progressive-frame','true',{timeout:15000});
 }finally{release();}
});
