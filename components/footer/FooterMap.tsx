'use client';
import {useEffect,useRef,useState} from 'react';
import {useSiteContent} from '../SiteContentProvider';
import {hasRuntimeModule} from '../../lib/i18n/site-messages';
import {useRuntimeText} from '../../lib/i18n/use-runtime-text';
import {useConsent} from '../privacy/ConsentProvider';
import {googleEmbedLink,type Location} from '../../lib/presentation/footer-location';
import styles from '../SiteFooter.module.css';
export function FooterMap({location,apiKey,preview,locale}:{location:Location;apiKey?:string;preview:boolean;locale:string}){
 const consent=useConsent(),ref=useRef<HTMLDivElement>(null),[near,setNear]=useState(false),[local,setLocal]=useState(false),[interactive,setInteractive]=useState(false),[wide,setWide]=useState(false);
 const {messages}=useSiteContent(),text=useRuntimeText(locale);
 const supported=hasRuntimeModule(messages,locale,'footer_location'),category=consent.policy?.categories.find(c=>c.id==='external_maps'&&!c.required&&c.providers.includes('Google Maps'));
 const hasCategory=!!category;
 const allowed=supported&&(preview?local:!!category&&consent.allowed('external_maps'));
 useEffect(()=>{const el=ref.current;if(!el||typeof IntersectionObserver==='undefined'||typeof ResizeObserver==='undefined')return;const resize=new ResizeObserver(([entry])=>setWide((entry?.contentRect.width??0)>=200));resize.observe(el);const observer=new IntersectionObserver(([entry])=>{if(entry?.isIntersecting)setNear(true);},{rootMargin:'150px'});observer.observe(el);return()=>{observer.disconnect();resize.disconnect();};},[apiKey,supported,preview,hasCategory]);
 if(!apiKey||!supported||!preview&&!category)return null;
 return <div className={styles.footerMap} ref={ref} data-allowed={allowed?true:undefined}>
 {allowed&&near&&wide?<><button type="button" className={styles.mapControl} onClick={()=>setInteractive(v=>!v)}>{interactive?(text('footerLocation.exit')):(text('footerLocation.interact'))}</button><iframe title={text('footerLocation.title')} src={googleEmbedLink(location,apiKey)} referrerPolicy="strict-origin-when-cross-origin" allow="geolocation 'none'" tabIndex={interactive?0:-1} className={interactive?styles.mapFrame:styles.mapFrameInert}/>{preview&&<button className={styles.mapControl} onClick={()=>{setLocal(false);setInteractive(false);}}>{text('footerLocation.revoke')}</button>}</>:<>{preview?<><p>{text('footerLocation.previewDisclosure')}</p><button className={styles.mapControl} onClick={()=>setLocal(true)}>{text('footerLocation.show')}</button></>:!allowed&&category?<button className={styles.mapControl} onClick={consent.openPreferences}>{text('footerLocation.preferences')}</button>:null}</>}
 </div>;
}
