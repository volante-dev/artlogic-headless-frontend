import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {it,expect} from "vitest";
import {MediaDisplayProvider} from "../../lib/media/MediaDisplayProvider";
import {HeroMedia,type HeroMediaSection} from "../../sections/HeroMedia";
const id="11111111-1111-4111-8111-111111111111",video={id,kind:"video",path:"/v1/public/presentation-assets/"+id,mimeType:"video/mp4",variant:"original",byteSize:256},poster={...video,kind:"image",mimeType:"image/webp",width:800,height:600};
function render(prioritizeHeroPoster:boolean,hasPoster=true){
 const section={id,type:"heroMedia",schemaVersion:1,variant:"immersive",props:{heading:"Synthetic gallery",...(hasPoster?{poster}:{}),video}} as HeroMediaSection;
 return renderToStaticMarkup(createElement(HeroMedia,{section,prioritizeHeroPoster,siteName:"Test"}));
}
it("only the optimized hero with a poster defers video preload",()=>{
 expect(render(true)).toContain('preload="none"');expect(render(false)).toContain('preload="auto"');expect(render(true,false)).toContain('preload="auto"');
});

it("emits a usable poster URL and priority in the first HTML even when the responsive descriptor is unknown",()=>{
 const section={id,type:"heroMedia",schemaVersion:1,variant:"immersive",props:{poster,video,heading:"Synthetic gallery"}} as HeroMediaSection;
 const html=renderToStaticMarkup(createElement(MediaDisplayProvider,{responsive:true,progressive:true,children:createElement(HeroMedia,{section,prioritizeHeroPoster:true})}));
 expect(html).toMatch(new RegExp('<img[^>]*src="/presentation-assets/'+id+'"'));
 expect(html).toContain('fetchPriority="high"');
 expect(html).toContain('preload="none"');
});
it("selects a generated poster in server HTML without waiting for a viewport hook",()=>{
 const section={id,type:"heroMedia",schemaVersion:1,variant:"immersive",props:{video,heading:"Synthetic gallery"}} as HeroMediaSection;
 const html=renderToStaticMarkup(createElement(MediaDisplayProvider,{progressive:true,children:createElement(HeroMedia,{section,prioritizeHeroPoster:true})}));
 expect(html).toContain('/current/poster-w1280');
 expect(html).toContain('/current/poster-w640');
 expect(html).toContain('media="(max-width: 767px)"');
 expect(html).toContain('preload="none"');
});
