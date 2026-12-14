'use client';
/* eslint-disable @next/next/no-img-element -- Public native URLs preserve the existing media authorization and srcset policy. */
import {useArtworkView} from "./ArtworkViewProvider";
import {RattonArtworkInitialDocument} from "./ratton/RattonArtworkInitialDocument";
import {useMediaDisplayContext} from '../../lib/media/MediaDisplayProvider';
import {useContext,useId} from 'react';
import {ArtworkInquiryLink,type ArtworkContent} from './ArtworkInformation';
import {ArtworkHeadingContext} from './ArtworkHeadingContext';
import {useSiteContent} from '../SiteContentProvider';
import {localizedPath} from '../../lib/i18n/routes';
import {artworkDocumentContent} from '../../lib/artworks/document-content';
import {detailImageSizes} from "../../lib/media/public-image-sizes";
import {artworkDocumentImage} from '../../lib/artworks/document-media';
import {artworkConclusion} from './ArtworkDocumentContent';
import {ArtworkAvailability} from './ArtworkAvailability';
import styles from './ArtworkDocument.module.css';
export function ArtworkInitialDocument({content,optimized=false}:{content:ArtworkContent;optimized?:boolean}){const view=useArtworkView();return view==="lucas-ratton"?<RattonArtworkInitialDocument content={content}/>:<GenericArtworkInitialDocument content={content} optimized={optimized}/>;}
function GenericArtworkInitialDocument({content,optimized}:{content:ArtworkContent;optimized:boolean}){
 const mediaContext=useMediaDisplayContext();
 const site=useSiteContent(),generated=useId(),heading=useContext(ArtworkHeadingContext)??generated,text=artworkDocumentContent(content),rich=artworkConclusion(content),art=content.artwork;
 return <article className={styles.reader} data-artwork-readable aria-labelledby={heading}>
  <a href={localizedPath('/artworks',content.locale,site.defaultLocale)}>{site.messages['page.artworks.title']}</a>
  <h1 id={heading}>{text.title??site.messages['artwork.untitled']}</h1>{text.artist&&<p>{text.artist}</p>}
  {content.description&&<p lang={content.descriptionLocale??content.locale} style={{whiteSpace:'pre-wrap'}}>{content.description}</p>}
  {text.details.length>0&&<dl>{text.details.map(([key,value])=><div key={key}><dt>{site.messages[key]}</dt><dd>{value}</dd></div>)}</dl>}
  {(optimized?art.media.slice(0,1):art.media).map((media,index)=>{
   const attributes=artworkDocumentImage(media,mediaContext?.responsive,optimized?detailImageSizes(media.width/media.height):undefined,optimized&&mediaContext?.progressiveStatic);
   return <figure key={media.id}><img {...attributes} width={media.width} height={media.height} alt={media.alt??text.title??site.messages['artwork.imageAlt']} loading={optimized?"eager":"lazy"} fetchPriority={index===0?'high':undefined}/></figure>;
  })}
  {optimized&&art.media.length>1&&<nav aria-label={site.messages["gallery.progressLabel"]}>{art.media.slice(1).map((media,index)=>
   <a key={media.id} href={artworkDocumentImage(media,mediaContext?.responsive,undefined,mediaContext?.progressiveStatic).src}>{site.messages["gallery.view"]} {index+2}</a>
  )}</nav>}
  {rich.description&&<section data-document-description>{rich.description}</section>}
  {rich.provenance&&<section data-document-provenance><h2>{site.messages["artwork.provenance"]}</h2>{rich.provenance}</section>}
  <ArtworkInquiryLink id={art.id} locale={content.locale}/>
  <ArtworkAvailability availableForSale={content.availableForSale} locale={content.locale}/>
 </article>;
}
