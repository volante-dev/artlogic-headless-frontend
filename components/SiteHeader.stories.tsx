import {useState,type ReactNode} from "react";
import {EditorialInteractionProvider} from "./editorial/immersive/EditorialInteractionProvider";
import {AuthorProfile} from "./editorial/AuthorProfile";
import {MediaBlock} from "./editorial/MediaBlock";
import {ConsentPreferences} from "./privacy/ConsentPreferences";
import {FocusVisibility} from "./FocusVisibility";
import {editorialImage,eid} from "../.storybook/editorial-fixtures";
import {sections,localizedPath} from "../lib/i18n/routes";
import type {Meta,StoryObj} from "@storybook/nextjs-vite";
import {SiteLogo} from "./SiteLogo";
import {SiteHeader} from "./SiteHeader";
import {useSiteContent} from "./SiteContentProvider";
import styles from "./SiteHeader.module.css";
import {Typography} from "./ui/Typography";
export function HeaderStory({long=false,immersive=false,asymmetricLogos=false,scrollDemo=false,short=false,children}:{long?:boolean;immersive?:boolean;asymmetricLogos?:boolean;scrollDemo?:boolean;short?:boolean;children?:ReactNode}){
  const {locale,defaultLocale,messages}=useSiteContent();
  return <><SiteHeader navigation={{schemaVersion:1,scope:"public",revision:"1",releaseId:"11111111-1111-4111-8111-111111111111",locale,items:sections.map(pageKey=>({pageKey,href:localizedPath("/"+pageKey,locale,defaultLocale)}))}} logo={asymmetricLogos?<SiteLogo siteName="Galerie démo" logo={{id:"10000000-0000-4000-8000-000000000001",width:892,height:60,byteSize:1024,mimeType:"image/webp"}}/>:undefined} whiteLogo={asymmetricLogos?<SiteLogo siteName="Galerie démo" logo={{id:"10000000-0000-4000-8000-000000000002",width:1024,height:342,byteSize:1024,mimeType:"image/webp"}}/>:undefined} siteName={long?"Galerie de démonstration — collection et recherches autour de la forme":"Galerie démo"} {...{locale,defaultLocale,messages,immersive}} section="artworks" languageControl={<nav aria-label={messages["header.languageLabel"]} className={styles.languages}><ul><li><a href="#fr" lang="fr" aria-current={locale==="fr"?"true":undefined}>Français</a></li><li><a href="#en" lang="en" aria-current={locale==="en"?"true":undefined}>English</a></li></ul></nav>}/><main id="contenu" tabIndex={-1} style={immersive?{minHeight:scrollDemo?"430svh":"140svh",paddingTop:180,color:"var(--site-color-inverseText)",background:"linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('/demo/projection-poster.png') center/cover"}:{minHeight:short?"20vh":scrollDemo?"430svh":"140svh"}}><Typography variant="h1">{locale==="en"?"Demonstration collection":"Collection de démonstration"}</Typography><a href="#content-link">{locale==="en"?"Explore the collection":"Découvrir la collection"}</a>{scrollDemo&&<><div data-scroll-demo-landmark style={{height:"100vh",padding:24}}>Premier repère</div><section style={{minHeight:"70vh",background:"var(--site-color-inverseSurface)",color:"var(--site-color-inverseText)",padding:24}}><div id="content-link">Section cible</div><div data-scroll-demo-inner style={{height:120,overflow:"auto",overscrollBehavior:"contain"}}><div style={{height:700}}>Défilement interne</div></div><div data-scroll-demo-horizontal style={{overflowX:"auto",width:240}}><div style={{width:900}}>Horizontal</div></div>{children}</section><div style={{height:"150vh"}}>Dernier repère</div></>}</main></>;
}
const meta={title:"Components/SiteHeader",component:HeaderStory,tags:["autodocs"]} satisfies Meta<typeof HeaderStory>;export default meta;
type Story=StoryObj<typeof meta>;
export const Default:Story={};
export const Long:Story={args:{long:true}};
export const English:Story={globals:{locale:"en"}};
export const Immersive:Story={args:{immersive:true},globals:{width:390}};

export const AsymmetricLogos:Story={args:{immersive:true,asymmetricLogos:true},globals:{width:390}};
export const AsymmetricLogosDefault:Story={args:{asymmetricLogos:true},globals:{width:1440}};

function HeaderTransitionStory(){
 const [immersive,setImmersive]=useState(true);return <><button type="button" onClick={()=>setImmersive(value=>!value)} style={{position:'fixed',bottom:16,right:16,zIndex:2000}}>Changer de page</button><HeaderStory immersive={immersive} asymmetricLogos/></>;
}
export const RouteTransition:Story={render:()=> <HeaderTransitionStory/>,globals:{width:1440}};

function DirectionalStory({immersive=false,short=false,surface}:{immersive?:boolean;short?:boolean;surface?:"author"|"zoom"}){
 const {locale}=useSiteContent(),[long,setLong]=useState(false),[consent,setConsent]=useState(false);
 return <EditorialInteractionProvider><FocusVisibility/><HeaderStory scrollDemo={!short} short={short} immersive={immersive} long={long}>
 <button data-resize-header onClick={()=>setLong(v=>!v)}>Changer la taille du logo</button>
 <button data-open-consent onClick={()=>setConsent(true)}>Préférences</button>
 {surface==="author"&&<AuthorProfile author={{id:eid(2800),name:"Auteur de recette",hasProfile:true,portraitPath:"/demo/gallery/limestone.png",bio:"Biographie de démonstration.",link:null}}/>}
 {surface==="zoom"&&<MediaBlock media={editorialImage()}/>}
 <ConsentPreferences open={consent} locale={locale} policy={null} selected={[]} onClose={()=>setConsent(false)} onChoose={()=>setConsent(false)} receiptError={false} retry={()=>{}} reload={()=>{}}/>
 </HeaderStory></EditorialInteractionProvider>;
}
export const ScrollReveal:Story={render:()=> <DirectionalStory/>};
export const ScrollRevealImmersive:Story={render:()=> <DirectionalStory immersive/>};
export const ScrollRevealShort:Story={render:()=> <DirectionalStory short/>};
export const WithAuthorDialog:Story={render:()=> <DirectionalStory surface="author"/>};
export const WithImageZoom:Story={render:()=> <DirectionalStory surface="zoom"/>};

/** Repeatable broad and fine luminance detail below a real scrolling header. */
function GlassPatternStory(){
 return <><style>{`main { background-image:repeating-linear-gradient(90deg,transparent 0 4px,rgba(255,255,255,.3) 4px 8px),repeating-linear-gradient(90deg,#222 0 80px,#aaa 80px 160px);background-attachment:fixed; }
 main > section,main > [data-scroll-demo-landmark] { background:transparent!important; }`}</style><DirectionalStory/></>;
}
export const GlassPattern:Story={render:()=> <GlassPatternStory/>};
function GlassPhotoStory({dark=false}:{dark?:boolean}){
 return <><style>{`main { background-image:linear-gradient(${dark?"rgba(0,0,0,.6),rgba(0,0,0,.6)":"rgba(255,255,255,.35),rgba(255,255,255,.35)"}),url('/demo/projection-poster.png');background-size:cover;background-position:center;background-attachment:fixed; }
 main > section,main > [data-scroll-demo-landmark] { background:transparent!important; }`}</style><DirectionalStory/></>;
}
export const GlassPhotoLight:Story={render:()=> <GlassPhotoStory/>};
export const GlassPhotoDark:Story={render:()=> <GlassPhotoStory dark/>};
