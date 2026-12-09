'use client';
import {useState} from 'react';
import {useMediaDisplay} from '@/lib/media/useMediaDisplay';
import Image from 'next/image';
import type {SiteContent} from '@/lib/api/site-content';
import {useMediaDisplayContext} from '@/lib/media/MediaDisplayProvider';
import {physicalImageDescriptor} from '@/lib/media/public-image-descriptor';
import {ResponsivePublicImage} from './ResponsivePublicImage';
import {useSiteContent} from './SiteContentProvider';
type Props={logo:SiteContent['logo'];siteName:string;critical?:boolean;deferred?:boolean};
function LegacySiteLogo({logo,siteName,critical=false,deferred=false}:Props){const {image:imageRef,src,failed,onLoad}=useMediaDisplay(logo?'/site-logos/'+logo.id:undefined,'siteLogo',logo?.id);if(!logo||failed)return <span>{siteName}</span>;return <Image unoptimized data-testid='site-logo' ref={imageRef} src={src} onLoad={onLoad} width={logo.width} height={logo.height} alt='' loading={deferred?'lazy':'eager'} fetchPriority={critical?'high':deferred?'low':'auto'} style={{maxWidth:200,maxHeight:72,width:'auto',height:'auto',objectFit:'contain'}}/>;}
export function SiteLogo(props:Props){const context=useMediaDisplayContext(),site=useSiteContent(),logo=props.logo;if(!logo||!context?.responsive||site.scope!=='public')return <LegacySiteLogo {...props}/>;
 return <ResponsiveSiteLogo {...props}/>;}
function ResponsiveSiteLogo({logo,siteName,critical=false,deferred=false}:Props){const [failedId,setFailedId]=useState<string|null>(null);if(!logo||failedId===logo.id)return <span>{siteName}</span>;
 const resource={resourceKind:'siteLogo' as const,resourceId:logo.id},descriptor=physicalImageDescriptor(resource,{width:logo.width,height:logo.height,mimeType:'image/webp'},logo.id+'.ref');return <ResponsivePublicImage resource={resource} descriptor={descriptor} directSource={critical&&!descriptor?{src:'/site-logos/'+logo.id}:undefined} sizes={Math.min(logo.width,200,72*logo.width/logo.height)+'px'} width={logo.width} height={logo.height} alt='' eager={!deferred} critical={critical} fetchPriority={critical?'high':deferred?'low':'auto'} onTerminalFailure={()=>setFailedId(logo.id)} data-testid='site-logo' style={{maxWidth:200,maxHeight:72,width:'auto',height:'auto',objectFit:'contain'}}/>;}
