import {physicalImageDescriptor} from "../media/public-image-descriptor";
import {buildImageAttributes} from "../media/public-image-url";

export type ArtworkPhoto={id:string;width:number;height:number};

export function artworkImageDescriptor(photo:ArtworkPhoto){
 return physicalImageDescriptor({resourceKind:"artwork",resourceId:photo.id},{
  width:photo.width,height:photo.height,mimeType:"image/webp"
 },photo.id+".ref");
}

export function artworkImageAttributes(photo:ArtworkPhoto,sizes:string,responsive:boolean,durable=false){
 const descriptor=responsive?artworkImageDescriptor(photo):undefined;
 return descriptor?buildImageAttributes(descriptor,sizes,durable):{src:"/media/"+photo.id,srcSet:undefined,sizes:undefined};
}
