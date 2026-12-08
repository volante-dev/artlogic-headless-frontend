// Reuse the same assertions under Pixel/iPhone browser contexts; the harness grep selects tactile cases.
import './gallery-type-filters.spec';

import {test,expect} from "@playwright/test";
test("compact artwork filter holds external header priority until its exit",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/artworks");const header=page.locator("header[data-header-scroll-state]");
 await expect(page.getByTestId("artwork-card").first()).toBeVisible();
 const notice=page.getByRole("button",{name:"Compris",exact:true});if(await notice.isVisible()){await notice.evaluate((n:HTMLElement)=>n.click());await expect(notice).toBeHidden();}
 const filter=page.getByRole("button",{name:"Filtres",exact:true});await filter.click();await expect(header).toHaveAttribute("data-header-scroll-priority","surface");await expect(page.locator("[data-type-panel]")).toBeVisible();
 await page.keyboard.press("Escape");await expect(filter).toHaveAttribute("aria-expanded","false");await expect(header).not.toHaveAttribute("data-header-scroll-priority","surface");await expect(filter).toBeFocused();
});
