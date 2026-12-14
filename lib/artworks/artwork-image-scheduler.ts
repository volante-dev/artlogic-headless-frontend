import type {ArtworkPhoto} from "./artwork-image-attributes";

export function remainingArtworkPhotos(photos:readonly ArtworkPhoto[],active:number,mounted:readonly string[]){
 const visible=new Set(mounted);
 return photos.map((photo,index)=>({photo,distance:Math.abs(active-index)}))
  .filter(({photo})=>!visible.has(photo.id))
  .sort((a,b)=>a.distance-b.distance)
  .map(({photo})=>photo);
}
