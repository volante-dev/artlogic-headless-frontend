import {loadHeaderRouteContext} from '@/lib/header/load-route-context';
import {loadConfig,stringValue} from '@/lib/config/env';
import {HeaderNavigationProvider} from './header/HeaderNavigationProvider';
import {HeaderShell} from './header/HeaderShell';
export async function SiteShell({children,artwork}:{children:React.ReactNode;artwork?:React.ReactNode}){
 const initial=await loadHeaderRouteContext();
 return <HeaderNavigationProvider initial={initial}><HeaderShell mapsKey={typeof loadConfig().GOOGLE_MAPS_EMBED_PUBLIC_KEY==="string"?String(loadConfig().GOOGLE_MAPS_EMBED_PUBLIC_KEY):undefined} siteId={stringValue(loadConfig(),'SITE_ID')} artwork={artwork} immersiveEnabled={loadConfig().EDITORIAL_IMMERSIVE_RENDER_ENABLED!=='false'}>{children}</HeaderShell></HeaderNavigationProvider>;
}
