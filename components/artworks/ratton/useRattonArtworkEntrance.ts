"use client";
import {type RefObject} from "react";
import {gsap} from "gsap";
import {useGSAP} from "@gsap/react";
import {useArtworkOpening} from "../ArtworkOpeningBoundary";
gsap.registerPlugin(useGSAP);
export function useRattonArtworkEntrance(root:RefObject<HTMLElement|null>,visitKey:string,optimized=false){
 const opening=useArtworkOpening();
 useGSAP((_,safe)=>{const node=root.current;if(!node||!opening)return;const unregister=opening.register("root",node);
  if(optimized){
   node.setAttribute("data-ratton-image-ready","ready");
   opening.claimContentReveal();
   return unregister;
  }
  if(opening.hasRevealedContent)return unregister;
  let alive=true,revealed=false,pendingSource='';node.setAttribute('data-ratton-image-ready','pending');gsap.set(node,{autoAlpha:0});
  const reveal=safe!(()=>{if(!alive||revealed||opening.isClosing)return;revealed=true;node.setAttribute('data-ratton-image-ready','ready');
   if(opening.claimContentReveal())gsap.fromTo(node,{autoAlpha:0},{autoAlpha:1,duration:matchMedia("(prefers-reduced-motion:reduce)").matches ? .08 : .24,ease:"power2.out",clearProps:"opacity,visibility"});
   else gsap.set(node,{clearProps:'opacity,visibility'});
  });
  const scan=()=>{if(!alive||revealed)return;const image=node.querySelector<HTMLImageElement>('[data-ratton-current] img');
   // Empty series and terminal fallbacks keep their information and retry controls usable.
   if(!image){reveal();return;}if(!image.complete||!image.naturalWidth)return;
   const source=image.currentSrc||image.src;if(!source||pendingSource===source)return;pendingSource=source;
   void image.decode().then(()=>{if(alive&&(image.currentSrc||image.src)===source)reveal();},()=>{pendingSource='';});
  };
  const observer=new MutationObserver(scan);observer.observe(node,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset','data-ratton-current']});
  node.addEventListener('load',scan,true);node.addEventListener('error',scan,true);scan();
  return()=>{alive=false;observer.disconnect();node.removeEventListener('load',scan,true);node.removeEventListener('error',scan,true);node.removeAttribute('data-ratton-image-ready');unregister();};
 },{scope:root,dependencies:[opening,visitKey,optimized],revertOnUpdate:true});
}
