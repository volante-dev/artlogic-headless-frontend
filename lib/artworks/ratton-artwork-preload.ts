import {artworkImageAttributes,type ArtworkPhoto} from './artwork-image-attributes';
import {rattonArtworkImageSizes,rattonArtworkExpandedImageSizes} from './ratton-artwork-image';

type PreloadOptions={durable?:boolean;concurrency?:number;navigation?:boolean;optimized?:boolean;decoded?:Set<string>};
/** Warm the authorized responsive sources, without mounting the whole series or requesting HD. */
export function preloadRattonArtworkImages(photos:readonly ArtworkPhoto[],expanded=false,createImage:()=>HTMLImageElement=()=>new Image(),options:PreloadOptions={}){
 let stopped=false,cursor=0;const active=new Set<HTMLImageElement>();
 const work=async()=>{while(!stopped&&cursor<photos.length){
  const photo=photos[cursor++]!;
  const sizes=(expanded?rattonArtworkExpandedImageSizes:rattonArtworkImageSizes)(photo.width/photo.height,options.navigation,options.optimized);
  const attributes=artworkImageAttributes(photo,sizes,true,options.durable),key=attributes.src+"|"+sizes;
  if(options.decoded?.has(key))continue;
  const image=createImage();active.add(image);
  image.decoding='async';image.fetchPriority='low';if(attributes.sizes)image.sizes=attributes.sizes;if(attributes.srcSet)image.srcset=attributes.srcSet;image.src=attributes.src;
  try{await image.decode();if(!stopped)options.decoded?.add(key);}catch{/* A speculative failure never changes the public image attempt or its retry. */}finally{active.delete(image);}
 }};
 const done=Promise.all(Array.from({length:Math.min(options.concurrency??3,photos.length)},work)).then(()=>undefined);
 return {done,dispose(){stopped=true;for(const image of active){image.removeAttribute('src');image.removeAttribute('srcset');}active.clear();}};
}
