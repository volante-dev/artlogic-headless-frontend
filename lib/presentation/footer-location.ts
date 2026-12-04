import type {components} from '../api/generated';
export type Location = components['schemas']['PresentationFooterLocationResolved'];
export function googleMapsLink(location:Location){return 'https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:location.precision?location.precision.latitude+','+location.precision.longitude:location.query});}
export function appleMapsLink(location:Location,userAgent:string){
 const version=userAgent.match(/(?:CPU (?:iPhone )?OS|iPhone OS) (\d+)(?:_(\d+))?/),major=Number(version?.[1]??0),minor=Number(version?.[2]??0);
 if(major>18||major===18&&minor>=4){return 'https://maps.apple.com/place?'+new URLSearchParams(location.precision?{coordinate:location.precision.latitude+','+location.precision.longitude,name:location.addressLines[0]??location.query}:{address:location.query});}
 return 'https://maps.apple.com/?'+new URLSearchParams(location.precision?{ll:location.precision.latitude+','+location.precision.longitude,q:location.query}:{q:location.query});
}
export function isAppleMobile(ua:string){return /iPhone|iPad|iPod/i.test(ua);}
// Full 11-character Open Location Code, including grid refinement.
export function plusCode(latitude:number,longitude:number){
 const alphabet='23456789CFGHJMPQRVWX';
 if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180)throw new RangeError('coordinates');
 let lat=Math.round((Math.min(latitude,90-0.000025)+90)*25000000),lon=Math.round(((longitude===180?-180:longitude)+180)*8192000);
 const latUnit=3125,lonUnit=1024;let code='';
 for(let factor=20**4;factor>=1;factor/=20){const a=Math.floor(lat/(latUnit*factor)),b=Math.floor(lon/(lonUnit*factor));code+=alphabet[a]+alphabet[b];lat%=latUnit*factor;lon%=lonUnit*factor;if(factor===20)code+='+';}
 return code+alphabet[Math.floor(lat/(latUnit/5))*4+Math.floor(lon/(lonUnit/4))];
}
export function googleEmbedLink(location:Location,key:string){const query=location.precision?plusCode(location.precision.latitude,location.precision.longitude):location.query;return 'https://www.google.com/maps/embed/v1/place?'+new URLSearchParams({key,q:query});}
