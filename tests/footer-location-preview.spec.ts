import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
test('private map output requires its dedicated approval and does not alter public choice',async({page,context})=>{
 const path=process.env.E2E_PRESENTATION_FIXTURE;if(!path)throw new Error('Missing isolated presentation fixture');
 const fixture=JSON.parse(await readFile(path,'utf8')) as {adminOrigin:string;siteOrigin:string};
 const external:string[]=[];await context.route('https://www.google.com/maps/**',route=>{external.push(route.request().url());return route.fulfill({contentType:'text/html',body:'<html>Recette</html>'});});
 await page.goto(fixture.adminOrigin);await page.getByRole('button',{name:/se connecter/i}).click();await page.getByRole('button',{name:/continuer avec le compte de test/i}).click();await page.goto(fixture.adminOrigin+'/presentation/footer');
 const popupPromise=page.waitForEvent('popup');await page.getByRole('button',{name:'Prévisualiser',exact:true}).click();const popup=await popupPromise;
 await popup.waitForURL(/\/preview$/);const footer=popup.frameLocator('iframe[title="Rendu du brouillon"]').locator('footer');await footer.scrollIntoViewIfNeeded();await expect(footer.getByRole('link',{name:/25 rue Exemple/})).toBeVisible();await expect(footer.locator('iframe')).toHaveCount(0);expect(external).toEqual([]);
 const show=footer.getByRole('button',{name:'Afficher le plan',exact:true});await expect(show).toBeVisible();const before=await popup.evaluate(()=>Object.keys(localStorage).filter(key=>key.startsWith('site-privacy:')));await show.click();await expect(footer.locator('iframe')).toHaveCount(1);await expect(footer.locator('iframe')).toHaveAttribute('allow',"geolocation 'none'");await footer.getByRole('button',{name:'Retirer l’autorisation'}).click();await expect(footer.locator('iframe')).toHaveCount(0);expect(await popup.evaluate(()=>Object.keys(localStorage).filter(key=>key.startsWith('site-privacy:')))).toEqual(before);
 await popup.close();
});
