import {test,expect,type Page} from "@playwright/test";

async function floating(page:Page,width:number,story="glass-pattern"){
 await page.setViewportSize({width,height:844});
 await page.goto("/iframe.html?id=components-siteheader--"+story+"&viewMode=story&globals=locale:fr;width:"+width);
 const header=page.locator("header");
 await expect(header).toHaveAttribute("data-header-scroll-state","natural");
 await page.evaluate(()=>scrollTo(0,900));await expect(header).toHaveAttribute("data-header-scroll-state","parked");
 await page.mouse.move(80,600);await page.mouse.wheel(0,-50);await expect(header).toHaveAttribute("data-header-scroll-state","floating");
 return header;
}

/** Read actual screenshot pixels, not just CSS properties. */
async function bands(page:Page,buffer:Buffer,y:number[]){
 return page.evaluate(async({data,y})=>{
  const image=new Image();image.src="data:image/png;base64,"+data;await image.decode();
  const canvas=document.createElement("canvas");canvas.width=image.width;canvas.height=image.height;
  const ctx=canvas.getContext("2d")!;ctx.drawImage(image,0,0);
  const scale=image.width/innerWidth;
  return y.map(top=>{
   // Exclude links, edges and any typography: use the sampled bottom padding.
   const pixels=ctx.getImageData(Math.round(20*scale),Math.round(top*scale),Math.round(320*scale),Math.round(6*scale));
   const columns=Array.from({length:pixels.width},(_,x)=>{
    let l=0;for(let row=0;row<pixels.height;row++){const i=(row*pixels.width+x)*4;l+=(.2126*pixels.data[i]!+.7152*pixels.data[i+1]!+.0722*pixels.data[i+2]!);}return l/pixels.height;
   });
   const mean=columns.reduce((a,b)=>a+b,0)/columns.length;
   const broad=Math.max(...columns)-Math.min(...columns);
   // High frequency: differences inside the broad stripes, excluding boundaries.
   const d=Math.round(4*scale),fine=columns.slice(0,-d).reduce((sum,v,i)=>((i/scale+20)%80<8||(i/scale+20)%80>68)?sum:sum+Math.abs(v-columns[i+d]!),0)/(columns.length*.75);
   return {mean,broad,detail:fine/Math.max(1,broad)};
  });
 },{data:buffer.toString("base64"),y});
}
for(const width of [390,1440])test("progressive pixel detail versus identical tint-only witness "+width,async({page},info)=>{
 const header=await floating(page,width);
 const bottom=(await header.boundingBox())!.height,y=[Math.round(bottom-10),Math.round(bottom+55),Math.round(bottom+114)];
 const glass=await bands(page,await page.screenshot(),y);
 const noFilter=await page.addStyleTag({content:"[data-header-glass-layer]{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"});
 const witness=await bands(page,await page.screenshot(),y);
 await noFilter.evaluate(n=>n.parentNode?.removeChild(n));
 const noDecor=await page.addStyleTag({content:"[data-header-glass-layer],[data-header-glass-tint]{display:none!important}"});
 const clean=await bands(page,await page.screenshot(),y);await noDecor.evaluate(n=>n.parentNode?.removeChild(n));
 const ratios=glass.map((g,i)=>g.detail/witness[i]!.detail);
 await info.attach("pixel-detail",{body:JSON.stringify({glass,witness,clean,ratios}),contentType:"application/json"});
 console.log("glass pixel detail",info.project.name,width,JSON.stringify(ratios));
 if(info.project.name==="webkit"&&ratios[0]!>.8){
  // Isolate a bare backdrop-filter without the site's header/stacking/masks.
  // Some WebKit automation builds advertise the property but rasterize no blur.
  const control=await page.addStyleTag({content:`header{visibility:hidden!important}body::after{content:"";position:fixed;inset:0 0 auto;height:184px;z-index:99999;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);pointer-events:none}`});
  const filtered=await bands(page,await page.screenshot(),y);
  const bare=await page.addStyleTag({content:"body::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"});
  const unfiltered=await bands(page,await page.screenshot(),y);
  await bare.evaluate(n=>n.parentNode?.removeChild(n));await control.evaluate(n=>n.parentNode?.removeChild(n));
  const controlRatio=filtered[0]!.detail/unfiltered[0]!.detail;
  await info.attach("webkit-bare-filter-control",{body:JSON.stringify({controlRatio}),contentType:"application/json"});
  test.skip(controlRatio>.95,"WebKit automation does not rasterize even a standalone backdrop-filter; pixel qualification NOT_RUN (native Safari required).");
 }
 expect(ratios[0]).toBeLessThanOrEqual(.8);
 expect(ratios[1]).toBeGreaterThanOrEqual(ratios[0]!+.05);
 expect(ratios[1]).toBeLessThan(.95);
 expect(ratios[2]).toBeGreaterThanOrEqual(.95);expect(ratios[2]).toBeLessThanOrEqual(1.05);
 expect(Math.abs(glass[2]!.mean-clean[2]!.mean)).toBeLessThanOrEqual(clean[2]!.mean*.05);
 await expect(header).toHaveCSS("backdrop-filter","none");await expect(header).toHaveCSS("transform","none");
});
for(const width of [390,1440])test("glass softens continuously through the tail "+width,async({page},info)=>{
 const header=await floating(page,width);
 const bottom=(await header.boundingBox())!.height;
 const offsets=[-10,0,12,24,36,48,60,72,84,96,114];
 const y=offsets.map(offset=>Math.round(bottom+offset));
 const filtered=await bands(page,await page.screenshot(),y);
 const noFilter=await page.addStyleTag({content:"[data-header-glass-layer]{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"});
 const witness=await bands(page,await page.screenshot(),y);
 await noFilter.evaluate(n=>n.parentNode?.removeChild(n));
 const ratios=filtered.map((g,i)=>g.detail/witness[i]!.detail);
 await info.attach("tail-detail",{body:JSON.stringify({offsets,ratios}),contentType:"application/json"});
 console.log("glass tail detail",info.project.name,width,JSON.stringify(ratios));
 // The engine's independent bare-filter control is covered by the pixel test above.
 test.skip(info.project.name==="webkit"&&ratios.every(r=>r>.95),"WebKit automation does not rasterize the backdrop filter.");
 expect(ratios[0]).toBeLessThan(.85);
 for(let i=1;i<ratios.length;i++){
  expect(ratios[i]!-ratios[i-1]!,`detail step at ${offsets[i]}px`).toBeLessThanOrEqual(.20);
  expect(ratios[i]!-ratios[i-1]!,`detail reversal at ${offsets[i]}px`).toBeGreaterThanOrEqual(-.08);
 }
 expect(ratios.at(-1)).toBeGreaterThanOrEqual(.95);
 expect(ratios.at(-2)).toBeGreaterThanOrEqual(.95);
 expect(ratios.at(-1)!-ratios.at(-3)!).toBeLessThanOrEqual(.06);
});
for(const width of [390,1440])test("glass fades without a horizontal shoulder on a large image edge "+width,async({page},info)=>{
 const header=await floating(page,width);
 const bottom=(await header.boundingBox())!.height,center=Math.floor(width/2);
 // A crisp, full-height image boundary and flat fields isolate the blur
 // footprint and the veil, including the region just below the controls.
 await page.addStyleTag({content:"main{background-image:linear-gradient(90deg,#222 0 50%,#ddd 50%)!important;background-attachment:fixed!important;background-size:100vw 100vh!important;background-position:center!important}main>*{visibility:hidden!important}header a,header button{visibility:hidden!important}"});
 const pixels=await page.screenshot();
 const samples=await page.evaluate(async({png,center,bottom})=>{
  const img=new Image();img.src="data:image/png;base64,"+png;await img.decode();
  const canvas=document.createElement("canvas");canvas.width=img.width;canvas.height=img.height;const ctx=canvas.getContext("2d")!;ctx.drawImage(img,0,0);
  const dpr=img.width/innerWidth;
  const lum=(x:number,y:number)=>{const rgba=ctx.getImageData(Math.round(x*dpr),Math.round(y*dpr),1,1).data;return .2126*rgba[0]!+.7152*rgba[1]!+.0722*rgba[2]!;};
  const result=[];
  for(let y=16;y<=bottom+112;y+=8){
   const l=lum(center-88,y),r=lum(center+88,y),span=Math.max(1,r-l);
   const spread=[2,4,8,16,24,32].reduce((sum,d)=>sum+(lum(center-d,y)-l+r-lum(center+d,y))/span,0)/12;
   result.push({y,tint:l/255,spread});
  }
  return result;
 },{png:pixels.toString("base64"),center,bottom});
 const tintCurvature=samples.slice(1,-1).map((v,i)=>Math.abs(samples[i+2]!.tint-2*v.tint+samples[i]!.tint));
 const edgeCurvature=samples.slice(1,-1).map((v,i)=>Math.abs(samples[i+2]!.spread-2*v.spread+samples[i]!.spread));
 console.log("glass contour",info.project.name,width,JSON.stringify({samples,tintCurvature,edgeCurvature}));
 await info.attach("large-edge-profile",{body:JSON.stringify({samples,tintCurvature,edgeCurvature}),contentType:"application/json"});
 await info.attach("large-edge-visual",{body:pixels,contentType:"image/png"});
 // Preserve the dark field through the glass instead of washing it out.
 expect(samples[0]!.tint).toBeLessThanOrEqual(.625);
 expect(Math.max(...tintCurvature)).toBeLessThanOrEqual(.025);
 if(info.project.name!=="webkit"||samples[0]!.spread>.02){
  expect(samples[0]!.spread).toBeGreaterThan(.10);
  expect(Math.max(...edgeCurvature)).toBeLessThanOrEqual(.055);
  expect(Math.abs(samples.at(-1)!.spread)).toBeLessThanOrEqual(.015);
 }
});
test("ordinary forced colors and reduced transparency do not require blur",async({page,browserName})=>{
 await floating(page,390);
 const layers=page.locator("[data-header-glass-layer]");
 if(browserName==="chromium"){
  const session=await page.context().newCDPSession(page);
  await session.send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-transparency",value:"reduce"}]});
  if(await page.evaluate(()=>matchMedia("(prefers-reduced-transparency:reduce)").matches))await expect(layers.first()).toBeHidden();
 }
 await page.emulateMedia({forcedColors:"active"});
 if(await page.evaluate(()=>matchMedia("(forced-colors:active)").matches))await expect(layers.first()).toBeHidden();
});

for(const width of [390,1440])for(const story of ["glass-photo-light","glass-photo-dark","glass-pattern"])test("ordinary contrast and hit areas "+story+" "+width,async({page},info)=>{
 const header=await floating(page,width,story);
 const controls=await header.evaluate(h=>[...h.querySelectorAll("a[href],button")].filter(n=>n.checkVisibility()&&!n.closest("[inert]")).map(n=>({label:n.textContent,box:n.getBoundingClientRect().toJSON(),fg:getComputedStyle(n).color,icon:n.tagName==="BUTTON"})));
 for(const c of controls){expect(c.box.height).toBeGreaterThanOrEqual(44);expect(c.box.width).toBeGreaterThanOrEqual(44);}
 await info.attach("glass-visual",{body:await page.screenshot(),contentType:"image/png"});
 const hidden=await page.addStyleTag({content:"header a,header button{visibility:hidden!important}"});
 const pixels=await page.screenshot();await hidden.evaluate(n=>n.parentNode?.removeChild(n));
 const minRatios=await page.evaluate(async({controls,png})=>{
  const img=new Image();img.src="data:image/png;base64,"+png;await img.decode();
  const canvas=document.createElement("canvas");canvas.width=img.width;canvas.height=img.height;const ctx=canvas.getContext("2d")!;ctx.drawImage(img,0,0);
  const dpr=img.width/innerWidth;
  const lum=(rgb:number[])=>{const [r,g,b]=rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r!+.7152*g!+.0722*b!;};
  return controls.map(c=>{const fg=lum(c.fg.match(/[\d.]+/g)!.slice(0,3).map(Number)),ratios=[];for(const dx of [.2,.5,.8])for(const dy of [.3,.5,.7]){const rgb=[...ctx.getImageData(Math.round((c.box.x+c.box.width*dx)*dpr),Math.round((c.box.y+c.box.height*dy)*dpr),1,1).data].slice(0,3),bg=lum(rgb);ratios.push((Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05));}return {label:c.label,icon:c.icon,ratio:Math.min(...ratios)};});
 },{controls,png:pixels.toString("base64")});
 for(const result of minRatios)expect(result.ratio,result.label??"icon").toBeGreaterThanOrEqual(result.icon?3:4.5);
});
test("base presentation remains readable without the complete enhancement rule",async({page})=>{
 const h=await floating(page,390);
 // Remove only the actual conditional enhancement in the test stylesheet,
 // rather than inventing a separate fallback implementation.
 const removed=await page.evaluate(()=>{
  let count=0;
  for(const sheet of document.styleSheets){
   let rules:CSSRuleList;try{rules=sheet.cssRules;}catch{continue;}
   for(let i=rules.length-1;i>=0;i--){
    const rule=rules[i];
    if(rule instanceof CSSSupportsRule&&rule.conditionText.includes("backdrop-filter")&&rule.conditionText.includes("mask-image")&&rule.cssText.includes("data-header-glass-layer")){
     sheet.deleteRule(i);count++;
    }
   }
  }
  return count;
 });
 expect(removed).toBeGreaterThan(0);
 await expect(h.locator("[data-header-glass-layer]").first()).toBeHidden();
 const tint=h.locator("[data-header-glass-tint]");await expect(tint).toBeVisible();
 expect(await tint.evaluate(n=>getComputedStyle(n).backgroundImage)).toContain("linear-gradient");
 await h.locator("button[aria-controls=site-navigation]").click();
 await expect(h).toHaveAttribute("data-header-menu-appearance","standard");
 await expect(h.locator("#site-navigation")).toBeVisible();
});
