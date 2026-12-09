import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {it,expect} from "vitest";
import {HeroMedia,type HeroMediaSection} from "../../sections/HeroMedia";
const id="11111111-1111-4111-8111-111111111111",video={id,kind:"video",path:"/v1/public/presentation-assets/"+id,mimeType:"video/mp4",variant:"original",byteSize:256},poster={...video,kind:"image",mimeType:"image/webp",width:800,height:600};
function render(prioritizeHeroPoster:boolean,hasPoster=true){
 const section={id,type:"heroMedia",schemaVersion:1,variant:"immersive",props:{heading:"Synthetic gallery",...(hasPoster?{poster}:{}),video}} as HeroMediaSection;
 return renderToStaticMarkup(createElement(HeroMedia,{section,prioritizeHeroPoster,siteName:"Test"}));
}
it("only the optimized hero with a poster defers video preload",()=>{
 expect(render(true)).toContain('preload="none"');expect(render(false)).toContain('preload="auto"');expect(render(true,false)).toContain('preload="auto"');
});
