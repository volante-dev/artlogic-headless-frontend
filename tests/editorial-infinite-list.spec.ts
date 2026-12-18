import {readFile} from "node:fs/promises";
import {expect,test} from "@playwright/test";

test.skip(!process.env.E2E_EDITORIAL_FIXTURE,"Requires the isolated public editorial harness.");
test.setTimeout(90000);
test.beforeEach(async()=>{
  const fixture=JSON.parse(await readFile(process.env.E2E_EDITORIAL_FIXTURE+"/fixture.json","utf8"));
  test.skip(!fixture.imageGroupArticles?.length,"Run the editorial harness with --image-groups for multi-page lists.");
});

for(const [path,title,kind] of [
  ["/news","Actualités","news"],
  ["/exhibitions","Expositions","exhibition"],
  ["/publications","Publications","publication"],
] as const){
  test(`appends ${kind} results at the end of the list`,async({page})=>{
    if(kind==="news")await page.setViewportSize({width:390,height:844});
    const calls:URL[]=[];
    let allowNextPage!:()=>void;
    const nextPageAllowed=new Promise<void>(resolve=>{allowNextPage=resolve;});
    await page.route(url=>url.pathname==="/api/editorial/articles"&&url.searchParams.get("page")==="2",async route=>{
      await nextPageAllowed;
      await route.continue();
    });
    page.on("request",request=>{
      const url=new URL(request.url());
      if(url.pathname==="/api/editorial/articles")calls.push(url);
    });
    await page.goto(path+"?pageSize=1");
    const list=page.getByRole("region",{name:title,exact:true});
    const entries=list.locator("ul > li > article");
    await expect(entries.first()).toBeVisible();
    await entries.first().evaluate(node=>node.setAttribute("data-initial-result","retained"));
    const loadMore=list.getByRole("link",{name:"Voir la suite",exact:true});
    await expect(loadMore).toHaveAttribute("href",path+"?page=2&pageSize=1");
    await loadMore.scrollIntoViewIfNeeded();
    allowNextPage();
    await expect(entries.nth(1)).toBeVisible();
    await expect(entries.first()).toHaveAttribute("data-initial-result","retained");
    expect(await entries.nth(1).locator("a").getAttribute("href")).not.toBe(await entries.first().locator("a").getAttribute("href"));
    expect(calls.filter(url=>url.searchParams.get("page")==="2")).toHaveLength(1);
    expect(calls[0]?.searchParams.get("kind")).toBe(kind);
    expect(calls[0]?.searchParams.get("catalogRevision")).toMatch(/^\d+$/);
    await expect(page).toHaveURL(/\?pageSize=1$/);
  });
}

test("keeps loaded results after a failed continuation and resets them on a new search",async({page})=>{
  let attempts=0;
  await page.route(url=>url.pathname==="/api/editorial/articles"&&url.searchParams.get("page")==="2",route=>{
    attempts++;
    return attempts===1?route.fulfill({status:503,json:{}}):route.continue();
  });
  await page.goto("/publications?pageSize=1");
  const list=page.getByRole("region",{name:"Publications",exact:true});
  const entries=list.locator("ul > li > article");
  await list.getByRole("navigation",{name:"Page",exact:true}).scrollIntoViewIfNeeded();
  const retry=list.getByRole("link",{name:"Réessayer",exact:true});
  await expect(retry).toBeVisible();
  await expect(entries).toHaveCount(1);
  expect(attempts).toBe(1);
  await retry.click();
  await expect(entries.nth(1)).toBeVisible();
  expect(attempts).toBe(2);
  const search=list.getByRole("search");
  await search.getByRole("textbox").fill("sans correspondance dans la recette");
  await search.getByRole("button").click();
  await expect(list.getByText("Aucun article ne correspond à votre recherche.")).toBeVisible();
  await expect(entries).toHaveCount(0);
  await expect(list.getByRole("link",{name:"Voir la suite",exact:true})).toHaveCount(0);
});
