import type {ArtworkAddress} from './addresses';
type ArtworkLinkTarget={id:string;slug?:string;publicAddress?:ArtworkAddress};
export function artworkHref(art:ArtworkLinkTarget,locale:string,defaultLocale?:string):string;
export function artworkHref(art:ArtworkLinkTarget,locale:string){
 const a=art.publicAddress;if(!a)throw new Error('artwork_address_unavailable');
 if(a.artworkId!==art.id)throw new Error('artwork_address_identity_changed');
 if(a.locale===locale)return a.canonicalPath;
 const alternate=a.alternates.find(x=>x.locale===locale);if(!alternate)throw new Error('artwork_address_locale_unavailable');return alternate.path;
}
