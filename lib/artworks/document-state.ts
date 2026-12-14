export type DocumentBootState='static'|'preparing'|'owned'|'cancelled';
export type DocumentBootEvent='waiting'|'claim'|'script-failed'|'hidden'|'timeout-native'|'timeout-error';
export function documentBootTransition(state:DocumentBootState,event:DocumentBootEvent):DocumentBootState{
 if(state==='static'||state==='cancelled')return state;
 if(event==='timeout-native')return 'static';
 if(event==='timeout-error')return 'cancelled';
 if(state!=='preparing')return state;
 if(event==='claim')return'owned';if(event==='script-failed')return'static';return state;
}
type DocumentBoot={claim:()=>boolean;ready?:()=>void;error?:()=>void;cancel?:()=>void;startedAt?:()=>number|null};
function artworkDocumentBoot(){return (window as Window&{__artworkDocumentBoot?:DocumentBoot}).__artworkDocumentBoot;}
export function claimArtworkDocument(){
 const boot=artworkDocumentBoot();
 if(boot)return boot.claim();
 // A hard-load whose bootstrap was blocked keeps its real native reader. Soft
 // navigations have no parser bootstrap to replay and can adopt normally.
 const entry=performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined;
 if(entry&&new URL(entry.name).pathname===location.pathname)return false;
 document.documentElement.dataset.artworkDocument='owned';return true;
}
/** Complete the parser deadline only when actual interactive controls/terminal result commits. */
export function markArtworkDocumentReady(){artworkDocumentBoot()?.ready?.();}
export function markArtworkDocumentError(){artworkDocumentBoot()?.error?.();}
export function cancelArtworkDocumentWatchdog(){artworkDocumentBoot()?.cancel?.();}
export function artworkDocumentStartedAt(){return artworkDocumentBoot()?.startedAt?.()??null;}
export function artworkDocumentNativeTerminal(){return document.documentElement.dataset.artworkDocument==='static'&&document.documentElement.dataset.artworkDocumentTerminal==='native';}
