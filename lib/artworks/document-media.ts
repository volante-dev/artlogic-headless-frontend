import type {ArtworkDocumentSnapshot} from "./document-content";
import {artworkImageAttributes} from "./artwork-image-attributes";

export function artworkDocumentImage(
 media:ArtworkDocumentSnapshot["artwork"]["media"][number],
 responsive=false,
 sizes="(max-width:767px) 100vw, 900px",
 durable=false,
){
 return artworkImageAttributes(media,sizes,responsive,durable);
}
