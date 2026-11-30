import {physicalImageDescriptor} from '../media/public-image-descriptor';
import {buildImageAttributes} from '../media/public-image-url';
import {rattonArtworkImageSizes,rattonArtworkExpandedImageSizes} from './ratton-artwork-image';

type Photo={id:string;width:number;height:number};
/** Warm the authorized responsive sources, without mounting the whole series or requesting HD. */
export function preloadRattonArtworkImages(photos:readonly Photo[],expanded=false,createImage:()=>HTMLImageElement=()=>new Image()){
 let stopped=false,cursor=0;const active=new Set<HTMLImageElement>();
 const work=async()=>{while(!stopped&&cursor<photos.length){
  const photo=photos[cursor++]!,descriptor=physicalImageDescriptor({resourceKind:'artwork',resourceId:photo.id},{width:photo.width,height:photo.height,mimeType:'image/webp'},photo.id+'.ref');if(!descriptor)continue;
  const sizes=(expanded?rattonArtworkExpandedImageSizes:rattonArtworkImageSizes)(photo.width/photo.height),attributes=buildImageAttributes(descriptor,sizes),image=createImage();active.add(image);
  image.decoding='async';image.fetchPriority='low';image.sizes=attributes.sizes;image.srcset=attributes.srcSet;image.src=attributes.src;
  try{await image.decode();}catch{/* A speculative failure never changes the public image attempt or its retry. */}finally{active.delete(image);}
 }};
 const done=Promise.all(Array.from({length:Math.min(3,photos.length)},work)).then(()=>undefined);
 return {done,dispose(){stopped=true;for(const image of active){image.removeAttribute('src');image.removeAttribute('srcset');}active.clear();}};
}
