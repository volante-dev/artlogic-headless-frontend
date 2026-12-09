import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {it,expect} from "vitest";
import {MediaDisplayProvider} from "../../lib/media/MediaDisplayProvider";
import {SectionMediaPriority} from "../../lib/media/SectionMediaPriority";
import {PublicAssetImage} from "../../components/PublicAssetImage";
import {AnimatedAssetImage} from "../../components/AnimatedAssetImage";
import {InstagramThumbnail} from "../../components/instagram-strip/InstagramThumbnail";
import {instagramFixture} from "../fixtures/instagram-strip";
import type {PresentationAsset} from "../../lib/presentation/types";
const id="11111111-1111-4111-8111-111111111111",asset:PresentationAsset={id,kind:"image",path:"/v1/public/presentation-assets/"+id+"?variant=original",mimeType:"image/webp",byteSize:500,width:800,height:1000};
it("keeps published image markup but reduces initial priority in secondary sections",()=>{
 const image=createElement(PublicAssetImage,{src:"/presentation-assets/"+id,alt:"Œuvre",width:800,height:1000,priority:true});
 const html=renderToStaticMarkup(createElement(SectionMediaPriority,{deferred:true,children:image}));
 expect(html).toContain('loading="lazy"');expect(html).toContain('fetchPriority="low"');expect(html).toContain('alt="Œuvre"');expect(html).not.toContain('rel="preload"');
});
it("does not emit Instagram image URLs until a deferred window is admitted",()=>{
 const item=instagramFixture().feed!.items[0]!,render=(deferred:boolean)=>renderToStaticMarkup(createElement(InstagramThumbnail,{item,priority:!deferred,deferred,failed:()=>{}}));
 const deferred=render(true);expect(deferred).toContain('fetchPriority="low"');expect(deferred).not.toMatch(/\bsrc(?:Set)?="/);expect(deferred).toContain('width=');
 expect(render(false)).toMatch(/\bsrc="/);
});
it("routes public animated originals through the existing durable authorized alias only when enabled",()=>{
 const render=(progressiveStatic:boolean)=>renderToStaticMarkup(createElement(MediaDisplayProvider,{progressiveStatic,children:createElement(AnimatedAssetImage,{asset,scope:"public"})}));
 expect(render(true)).toContain('/public-media/v1/presentation/'+id+'/current/animated-original');
 expect(render(false)).toContain('/presentation-assets/'+id+'?variant=original');
 const preview=renderToStaticMarkup(createElement(MediaDisplayProvider,{progressiveStatic:true,children:createElement(AnimatedAssetImage,{asset:{...asset,path:"/v1/preview/assets/"+id+"?variant=original"},scope:"preview"})}));
 expect(preview).toContain('/preview/assets/'+id+'?variant=original');expect(preview).not.toContain('/public-media/v1/');
});

it("keeps versioned static renditions and the old alias independently deployable",()=>{
 const descriptor={resourceKind:"presentation" as const,resourceId:id,sourceVersion:id+".original",policyVersion:"r1" as const,source:{width:800,height:1000,mimeType:"image/webp" as const},candidates:[{rendition:"r1-reference" as const,mode:"reference" as const,expectedWidth:800,expectedHeight:1000}]};
 const image=createElement(PublicAssetImage,{src:"/presentation-assets/"+id+"?variant=original",descriptor,alt:"Poster",width:800,height:1000,priority:true,critical:true});
 const render=(progressiveStatic:boolean)=>renderToStaticMarkup(createElement(MediaDisplayProvider,{responsive:true,progressiveStatic,children:image}));
 expect(render(true)).toContain('/public-media/v1/presentation/'+id+'/image?rendition=r1-reference');
 expect(render(false)).toContain('/presentation-assets/'+id+'?image=r1-reference');
});
