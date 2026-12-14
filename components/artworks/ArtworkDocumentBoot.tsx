import {ARTWORK_VISITOR_BUDGET_MS} from "../../lib/artworks/artwork-document-budget";
import {messageRegistry} from "../../lib/i18n/messages.generated";
/** No editorial data, credentials or access decisions belong in this parser bootstrap. */
const bootstrapText = (()=>{
 const keys=["catalog.errorMessage","catalog.retry","gallery.closeArtwork"] as const;
 const values=Object.fromEntries(keys.map(key=>{const message=messageRegistry.messages.find(item=>item.key===key);return [key,message?.initial??{}];}));
 return JSON.stringify(values).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026");
})();
const bootstrap=String.raw`(()=>{
const root=document.documentElement,scope=location.pathname,budget=${ARTWORK_VISITOR_BUDGET_MS};
const artwork=/^\/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*\/)?(?:artworks|masterpieces)\/[a-z0-9-]{1,113}$/i.test(scope);
let mode=artwork?'preparing':'owned',timer=null,finished=false,panel=null,panelObserver=null;
const set=value=>{mode=value;root.dataset.artworkDocument=value;};
const stop=()=>{if(timer!==null)clearTimeout(timer);timer=null;window.removeEventListener('error',failed,true);};
const clean=()=>{panelObserver?.disconnect();panelObserver=null;panel?.remove();panel=null;delete root.dataset.artworkDocumentTerminal;};
const finish=()=>{finished=true;stop();};
const openError=()=>{
 const mount=()=>{
  if(!document.body||location.pathname!==scope)return;
  if(panel?.isConnected)return;
  const labels=${bootstrapText},lang=root.lang.toLowerCase();
  const text=key=>labels[key][lang]??labels[key][lang.split('-')[0]]??labels[key].fr;
  const wrap=document.createElement('section');wrap.setAttribute('data-artwork-parser-terminal','');wrap.setAttribute('role','alert');
  wrap.style.cssText='position:fixed;inset:0;z-index:2147483646;padding:clamp(24px,5vw,64px);background:var(--site-color-background,#fff);color:var(--site-color-text,#111);display:grid;align-content:center;justify-items:start;gap:1.25rem;overflow:auto;';
  const message=document.createElement('p');message.textContent=text('catalog.errorMessage');
  const retry=document.createElement('a');retry.href=location.pathname+location.search;retry.textContent=text('catalog.retry');
  const close=document.createElement('a');close.href=scope.slice(0,scope.lastIndexOf('/'));close.textContent=text('gallery.closeArtwork');
  for(const link of [retry,close])link.style.cssText='display:inline-flex;align-items:center;min-height:44px;color:inherit;text-decoration:underline;';
  wrap.append(message,retry,close);panel=wrap;document.body.append(wrap);retry.focus({preventScroll:true});
 };
 mount();
 panelObserver=new MutationObserver(mount);panelObserver.observe(document,{childList:true,subtree:true});
};
const fallback=(deadline)=>{
 if(finished||location.pathname!==scope){finish();return;}
 const reader=document.querySelector('[data-artwork-readable],[data-artwork-document-view]:has(h1)');
 if(!deadline&&!reader){set('static');return;}
 finish();
 if(reader){set('static');root.dataset.artworkDocumentTerminal='native';return;}
 set('cancelled');root.dataset.artworkDocumentTerminal='parser-error';openError();
};
const failed=event=>{
 const node=event.target;
 if(mode==='preparing'&&node instanceof HTMLScriptElement&&node.src&&new URL(node.src,location.href).origin===location.origin&&new URL(node.src,location.href).pathname.startsWith('/_next/static/'))fallback(false);
};
window.__artworkDocumentBoot={
 claim:()=>{
  if(location.pathname!==scope){finish();clean();set('owned');return true;}
  if(mode==='static'||mode==='cancelled')return false;
  if(artwork&&!finished&&performance.now()>=budget){fallback(true);return false;}
  set('owned');return true;
 },
 ready:()=>{if(location.pathname===scope&&mode==='owned')finish();},
 error:()=>{if(location.pathname===scope&&mode==='owned')finish();},
 cancel:()=>{finish();clean();set('owned');},
 startedAt:()=>artwork&&location.pathname===scope?0:null,
};
set(mode);
if(artwork){window.addEventListener('error',failed,true);timer=setTimeout(()=>fallback(true),Math.max(0,budget-performance.now()));}
})();`;
export function ArtworkDocumentBoot(){return <>
 <style>{`html[data-artwork-document-terminal="parser-error"] body > :not([data-artwork-parser-terminal]):not(script):not(style){display:none!important} html[data-artwork-document-terminal="parser-error"] body{overflow:auto!important;height:auto!important}`}</style>
 <script data-artwork-document-boot dangerouslySetInnerHTML={{__html:bootstrap}}/>
</>;}
