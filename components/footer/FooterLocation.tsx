'use client';
import {useSyncExternalStore} from 'react';
import {appleMapsLink,googleMapsLink,isAppleMobile,type Location} from '../../lib/presentation/footer-location';
import {FooterMap} from './FooterMap';
import styles from '../SiteFooter.module.css';
const subscribe=()=>()=>{};
const userAgent=()=>navigator.userAgent;
const serverUserAgent=()=>"";
export function FooterLocation({location,mapsKey,preview=false,locale}:{location:Location;mapsKey?:string;preview?:boolean;locale:string}){
 const ua=useSyncExternalStore(subscribe,userAgent,serverUserAgent);
 const apple=isAppleMobile(ua),google=googleMapsLink(location);
 return <div className={styles.addressText+" "+styles.locationBlock}><a className={styles.locationLink} href={apple?appleMapsLink(location,ua):google} target="_blank" rel="noopener noreferrer">{location.addressLines.map((line,i)=><span key={i}>{line}</span>)}</a>{apple&&<a href={google} target="_blank" rel="noopener noreferrer">Google Maps</a>}{location.showMap&&<FooterMap key={JSON.stringify(location)} location={location} apiKey={mapsKey} preview={preview} locale={locale}/>}</div>;
}
