import {test,expect} from "@playwright/test";
import {instagramImages,stripFixture} from "./instagram-strip-helpers";
test.skip(process.env.E2E_INSTAGRAM_STRIP!=="true"||!process.env.E2E_PRESENTATION_FIXTURE,"Requires isolated admin preview.");
test("protected preview renders the same section without exposing its snapshot via public BFF",async({page,context})=>{
 const fixture=stripFixture();if(!fixture.adminOrigin)throw new Error("missing admin preview fixture");await instagramImages(context);
 const unauthenticated=await context.request.get(fixture.siteOrigin+"/api/presentation/instagram/preview?pageKey=home&locale=fr&snapshotId=00000000-0000-4000-8000-000000000001");expect(unauthenticated.status()).toBe(401);expect(await unauthenticated.json()).not.toHaveProperty("source");
 await page.goto(fixture.adminOrigin);await page.getByRole("button",{name:/se connecter/i}).click();await page.getByRole("button",{name:/continuer avec le compte de test/i}).click();await page.goto(fixture.adminOrigin+"/presentation/pages/contact");
 const library=page.getByLabel("Section à ajouter");await library.click();await page.getByRole("option",{name:"Instagram",exact:true}).click();await page.getByRole("button",{name:"Ajouter la section"}).click();
 await page.getByRole("button",{name:"Enregistrer la page"}).click();await expect(page.getByRole("button",{name:"Enregistrer la page"})).toBeDisabled();
 const publicView=await context.newPage();await publicView.goto(fixture.siteOrigin+"/contact");await publicView.getByRole("heading",{name:/Contact/i}).first().waitFor();await expect(publicView.locator("[data-instagram-strip]")).toHaveCount(0);await publicView.close();
 const popupPromise=page.waitForEvent("popup");await page.getByRole("button",{name:"Prévisualiser",exact:true}).click();const popup=await popupPromise;await popup.waitForURL(/\/preview$/);
 const frame=popup.frameLocator('iframe[title="Rendu du brouillon"]'),strip=frame.locator("[data-instagram-strip]").first();await expect(strip.locator("a")).toHaveCount(15);await expect(strip.locator("iframe,video")).toHaveCount(0);await popup.close();
 await page.getByRole("button",{name:"Supprimer la section",exact:true}).click();await page.getByRole("button",{name:"Enregistrer la page"}).click();await expect(page.getByRole("button",{name:"Enregistrer la page"})).toBeDisabled();
});
