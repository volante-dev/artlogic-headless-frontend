import {test,expect} from "@playwright/test";
import {stripFixture} from "./instagram-strip-helpers";
test.skip(process.env.E2E_INSTAGRAM_STRIP!=="true"||process.env.E2E_PERFORMANCE!=="true","Requires bounded 20-visit local performance harness.");
test("at least nineteen whole initial windows are decoded and usable within 2.5 s on mobile",async({browser,baseURL,browserName},info)=>{
 test.skip(browserName!=="chromium","Network throttling is qualified with Chromium CDP.");test.setTimeout(180000);
 const image=Buffer.from(stripFixture().linkBioImage!,"base64"),durations:number[]=[],external:string[]=[];
 for(let attempt=0;attempt<20;attempt++){
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:"block"});
  try{
   let nextTransfer=0;await context.route("https://link-bio-images.example.test/**",async route=>{const now=performance.now(),until=Math.max(now+150,nextTransfer)+image.length/(9000000/8)*1000;nextTransfer=until;await new Promise(resolve=>setTimeout(resolve,Math.max(0,until-now)));await route.fulfill({body:image,contentType:"image/webp"});});
   const page=await context.newPage();const cdp=await context.newCDPSession(page);await cdp.send("Network.enable");await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:150,downloadThroughput:9000000/8,uploadThroughput:9000000/8});
   page.on("request",r=>{if(/(?:graph\.facebook|instagram\.com|cdninstagram\.com)/.test(r.url()))external.push(r.url());});
   await page.goto(baseURL+"/",{waitUntil:"domcontentloaded"});const track=page.locator("[data-instagram-track]").first();await expect(track).toHaveAttribute("data-instagram-ring","true");
   const duration=await track.evaluate(async node=>{const frame=node.getBoundingClientRect();if(frame.bottom<=0||frame.top>=innerHeight)throw new Error("fixture strip outside initial window");const links=Array.from(node.querySelectorAll<HTMLAnchorElement>("a")).filter(a=>{const r=a.getBoundingClientRect();return r.right>frame.left&&r.left<frame.right&&r.bottom>0&&r.top<innerHeight;});if(!links.length)throw new Error("empty initial group");await Promise.all(links.map(async link=>{const img=link.querySelector("img");if(!img||!link.href)throw new Error("invalid link");await img.decode();if(img.naturalWidth===0)throw new Error("image unavailable");}));return performance.now();});durations.push(duration);
  }finally{await context.close();}
 }
 await info.attach("twenty-mobile-window-durations.json",{body:JSON.stringify({durations,success:durations.filter(v=>v<2500).length},null,2),contentType:"application/json"});expect(external).toEqual([]);expect(durations.filter(v=>v<2500).length).toBeGreaterThanOrEqual(19);
});
