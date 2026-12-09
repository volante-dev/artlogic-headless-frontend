import {readFileSync} from "node:fs";
import type {BrowserContext,Page} from "@playwright/test";
import {expect} from "@playwright/test";
export function stripFixture(){const path=process.env.E2E_FIXTURE_PATH??process.env.E2E_PRESENTATION_FIXTURE;if(!path)throw new Error("missing isolated Instagram fixture");return JSON.parse(readFileSync(path,"utf8")) as {linkBioImage?:string;stripPosts?:string[];adminOrigin?:string;siteOrigin?:string;backendOrigin?:string};}
export async function instagramImages(context:BrowserContext){const fixture=stripFixture(),image=fixture.linkBioImage?Buffer.from(fixture.linkBioImage,"base64"):readFileSync("public/demo/gallery-mobile/main.webp");await context.route("https://link-bio-images.example.test/**",route=>route.fulfill({body:image,contentType:"image/webp",headers:{"Cache-Control":"public,max-age=60"}}));}
export function firstStrip(page:Page){return page.locator("[data-instagram-strip]").first();}
export async function scrollStrip(page:Page){const strip=firstStrip(page);const track=strip.locator("[data-instagram-track]");await expect(async()=>{await expect(track).toBeVisible({timeout:1000});await track.scrollIntoViewIfNeeded({timeout:1000});}).toPass({timeout:5000});await page.mouse.move(1,1);return strip;}
