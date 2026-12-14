import 'server-only';
import{loadConfig}from'../config/env';
import {artworkImageAttributes} from '../artworks/artwork-image-attributes';
import{detailImageSizes}from'./public-image-sizes';
export function PublicImagePreload({media,sizes,fetchPriority='high'}:{media?:{id:string;width:number;height:number};sizes?:string;fetchPriority?:'high'|'low'}){
 if(loadConfig().PUBLIC_IMAGE_RESPONSIVE_ENABLED!=='true'||!media)return null;
 const props=artworkImageAttributes(media,sizes??detailImageSizes(media.width/media.height),true,loadConfig().PUBLIC_MEDIA_DELIVERY_STATIC_RENDER_ENABLED==='true');
 return <link rel='preload' as='image' href={props.src} imageSrcSet={props.srcSet} imageSizes={props.sizes} fetchPriority={fetchPriority}/>;
}
