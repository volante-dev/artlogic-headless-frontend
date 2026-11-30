import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
for(const width of [390,1440])test(`responsive photographs form the classic conclusion stack and return at ${width}px`,async({page},info)=>{
 const site=JSON.parse(readFileSync(process.env.E2E_GALLERY_FIXTURE!,'utf8')).sites[0];test.skip(!site.finaleArtworkIds,'Requires --finale fixtures');
 await page.setViewportSize({width,height:900});await page.goto('/artworks/'+site.finaleArtworkIds[3]);await expect(page.locator('body')).toHaveAttribute('data-public-responsive','true');
 const root=page.getByTestId('artwork-experience');await expect(root).toHaveAttribute('data-artwork-opening-phase','complete');const steps=root.locator('[data-artwork-progress] button');
 for(let i=1;i<5;i++){await steps.nth(i).click();await expect(root.locator('[data-finale-photo]').nth(i).locator('img')).toHaveJSProperty('complete',true);await expect.poll(()=>root.locator('[data-finale-photo]').nth(i).locator('img').evaluate(image=>(image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);if(width<768)await expect(root).toHaveAttribute('data-mobile-transition','idle');else await expect(root).toHaveAttribute('data-scroll-motion','idle');}
 // Reproduce production CSS chunk order: the standalone scene base arrives last.
 const sceneBase=readFileSync(new URL('../components/artworks/ArtworkFinale.module.css',import.meta.url),'utf8').match(/\.scene\s*\{[^}]+\}/)![0];
 const baseClass=await root.locator('[data-finale-mobile-reading-layer]').count()?await root.locator('[data-finale-mobile-reading-layer]').evaluate(node=>[...node.classList].find(name=>name.includes('_scene__'))!):null;
 if(baseClass)await page.addStyleTag({content:sceneBase.replace('.scene','.'+baseClass)});
 const photo=root.locator('[data-finale-photo]').nth(4);const before=await photo.boundingBox();await steps.last().click();await expect(root.locator('[data-artwork-finale]')).toHaveCSS('position','fixed');
 if(!baseClass){const name=await root.locator('[data-artwork-finale]').evaluate(node=>[...node.classList].find(name=>name.includes('_scene__'))!);await page.addStyleTag({content:sceneBase.replace('.scene','.'+name)});await expect(root.locator('[data-artwork-finale]')).toHaveCSS('position','fixed');}
 if(width<768){await expect(root.locator('[data-finale-mobile-reading-layer]')).toHaveCSS('position','fixed');await expect(root.locator('[data-finale-mobile-reading-layer]')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');}await expect(root.locator('[data-finale-black]')).toHaveCSS('opacity','1');await expect(root.locator('[data-finale-card]')).toHaveCount(5);
 for(const card of await root.locator('[data-finale-card]').all()){await expect(card).toBeVisible();await expect(card).toBeInViewport();await expect(card.locator('img')).toHaveJSProperty('complete',true);expect(await card.locator('img').evaluate(image=>(image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);}
 await expect.poll(async()=> (await photo.boundingBox())!.width).toBeLessThan(before!.width*.5);const final=await photo.boundingBox();expect(final!.y).toBeGreaterThanOrEqual(0);expect(final!.y+final!.height).toBeLessThan(900);await page.screenshot({path:info.outputPath('classic-responsive-conclusion.png')});
 await steps.nth(4).click();await expect(root.locator('[data-artwork-finale]')).toHaveCount(0);const after=await photo.boundingBox();for(const key of ['x','y','width','height'] as const)expect(Math.abs(after![key]-before![key])).toBeLessThanOrEqual(2);
});
