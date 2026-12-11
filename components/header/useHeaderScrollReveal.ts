"use client";
import {useLayoutEffect,useRef,type RefObject} from "react";
import {alignmentTolerance,atOrigin,boundedViewportTop,resumedTarget,clampScroll,destinationTarget,easedProgress,geometry,initialScrollIntent,naturalReservation,naturalVisible,placementTarget,recoveredTarget,sampleIntent,targetTop,transitionDuration,type HeaderMode,type IntentSource,type OriginGeometry,type OriginSnapshot,type ScrollPolicy,type StableMode} from "../../lib/header/scroll-reveal-state";
import {headerScrollSnapshot,subscribeHeaderScroll} from "../../lib/header/scroll-intent";
import {effectiveHeaderAppearance,type HeaderAppearance} from "../../lib/header/glass-presentation";
import {revealSequence,type RevealOpacity} from "../../lib/header/reveal-sequence";
type Ref<T extends HTMLElement>=RefObject<T|null>;
type PriorityStore={subscribe:(fn:()=>void)=>()=>void;headerPrioritySnapshot?:()=>number;headerPriorityOrigin?:()=>number|undefined};
type Options={immersive:boolean;menuPhase:"closed"|"open"|"closing";identity:string;busy:boolean;store?:PriorityStore};
type Controller={sync:(options:Options)=>void;settleForMenu:()=>HeaderAppearance;dispose:()=>void};
type Motion={kind:"position";from:number;started:number;target:StableMode}|{kind:"reveal";started:number;target:"floating"|"parked";duration:number;interactiveAt:number};
const revealEasing="cubic-bezier(.23,1,.32,1)";
const properties=["--header-reveal-top","--header-reveal-left","--header-reveal-width","--header-reveal-anchor-offset","--site-menu-header-height"];
const px=(value:number)=>value+"px";
const num=(value:string)=>Number.parseFloat(value)||0;
const same=(a:number,b:number)=>Math.abs(a-b)<=alignmentTolerance;
const editable="input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=textbox]";
const controls="button,a[href],summary,[role=button],[role=slider],[role=combobox]";
function writeStyle(node:HTMLElement,name:string,value:string){if(node.style.getPropertyValue(name)!==value)node.style.setProperty(name,value);}
function attr(node:HTMLElement,name:string,value:string){if(node.getAttribute(name)!==value)node.setAttribute(name,value);}
function rootY(){const root=document.scrollingElement??document.documentElement;return clampScroll(window.scrollY,Math.max(0,root.scrollHeight-root.clientHeight));}

function createController(header:HTMLElement,origin:HTMLElement,frame:HTMLElement,initial:Options):Controller{
 let options=initial,mode:HeaderMode="natural",target:StableMode="natural",motion:Motion|null=null;
 let revealAnimations:Animation[]=[];
 let pendingFrame=0,disposed=false,naturalOffset=0,geometryEpoch=0,measured:OriginGeometry|null=null;
 let intent=initialScrollIntent(rootY()),inputSource:IntentSource|null=null,lastInput=-Infinity,lastMovement=-Infinity,touch:null|{x:number;y:number;vertical:boolean}=null,scrollbar=false,scrollEnded=false;
 let wheelBudget=0;
 let focusProtected=false,reader=false,external=false,prioritySnapshot:OriginSnapshot|null=null;
 let suspended=false,resumeSnapshot:OriginSnapshot|null=null;
 let settlement:null|{policy:ScrollPolicy;lastY:number;frames:number}=null,wasBusy=options.busy;
 const media=matchMedia("(prefers-reduced-motion: reduce)"),parent=header.parentElement;
 const cleanups:(()=>void)[]=[];
 function listen<T extends Event>(node:EventTarget,name:string,fn:(e:T)=>void,opts?:AddEventListenerOptions|boolean){
  const listener=fn as EventListener;node.addEventListener(name,listener,opts);cleanups.push(()=>node.removeEventListener(name,listener,opts));
 }
 function rebase(){intent=initialScrollIntent(rootY(),intent.epoch+1);inputSource=null;lastInput=lastMovement=-Infinity;scrollEnded=false;wheelBudget=0;}
 function markInput(source:IntentSource){
  const now=performance.now();
  if(now-Math.max(lastInput,lastMovement)>160){
   // Compositor scrolling can already have changed scrollY when wheel is delivered.
   // Anchor the new episode to the last sampled root position, not the post-event value.
   intent=initialScrollIntent(intent.lastY,intent.epoch+1);
  }
  scrollEnded=false;
  inputSource=source;lastInput=now;intent.source=source;schedule();
 }
 function measure():OriginGeometry|null{
  if(!header.isConnected||!origin.isConnected||header.getClientRects().length===0)return null;
  const ar=origin.getBoundingClientRect(),r=header.getBoundingClientRect();
  if(mode==="natural")naturalOffset=r.top-ar.top;
  if(mode!=="natural"&&Math.abs(r.width-ar.width)>.5){
   // On width changes, measure the actual frame at the new canvas width before reserving.
   writeStyle(header,"--header-reveal-width",px(ar.width));writeStyle(header,"--header-reveal-left",px(ar.left));
  }
  const css=getComputedStyle(header),fr=frame.getBoundingClientRect(),root=document.scrollingElement??document.documentElement;
  const paddingBlock=num(css.paddingTop)+num(css.paddingBottom),standardBorder=num(css.getPropertyValue("--header-standard-border-width"))||1;
  const floatingBorder=standardBorder,naturalBorder=options.immersive?0:standardBorder;
  const vp=window.visualViewport,viewportTop=vp?boundedViewportTop(vp.offsetTop,vp.height,Math.max(innerHeight,document.documentElement.clientHeight,vp.height),vp.scale):0;
  const g=geometry({appearance:options.immersive?"immersive":"standard",frameHeight:fr.height,paddingBlock,naturalBorder,floatingBorder,originTop:ar.top+naturalOffset,left:ar.left,width:ar.width,viewportTop,viewportHeight:vp?.height??innerHeight,viewportWidth:vp?.width??document.documentElement.clientWidth,scrollY:rootY(),maxScrollY:Math.max(0,root.scrollHeight-root.clientHeight),geometryEpoch:++geometryEpoch});
  if(!g)return null;
  // Natural height is derived from the common frame, never from a second interactive header.
  writeStyle(header,"--site-menu-header-height",px(mode==="natural"?g.naturalHeight:g.floatingHeight));
  if(parent)writeStyle(parent,"--site-header-height",px(g.naturalHeight));
  writeStyle(origin,"--header-natural-height",px(g.naturalHeight));
  writeStyle(origin,"--header-reveal-anchor-offset",px(naturalOffset));
  measured=g;return g;
 }
 function setMode(next:HeaderMode,g:OriginGeometry,visualTop:number){
  mode=next;attr(header,"data-header-scroll-state",next);
  attr(header,"data-header-appearance",effectiveHeaderAppearance(options.immersive,next));
  if(motion)attr(header,"data-header-scroll-motion",motion.kind);else header.removeAttribute("data-header-scroll-motion");
  if(next==="natural"){
   origin.removeAttribute("data-header-scroll-reserved");origin.removeAttribute("data-header-scroll-scrim");
   header.removeAttribute("data-header-scroll-fixed");header.style.removeProperty("transform");
   for(const p of properties.slice(0,4))header.style.removeProperty(p);
   return;
  }
  attr(header,"data-header-scroll-fixed","true");
  if(naturalReservation(g,next)>0)attr(origin,"data-header-scroll-reserved","true");else origin.removeAttribute("data-header-scroll-reserved");
  if(options.immersive)attr(origin,"data-header-scroll-scrim","true");else origin.removeAttribute("data-header-scroll-scrim");
  writeStyle(header,"--header-reveal-width",px(g.width));writeStyle(header,"--header-reveal-left",px(g.left));
  // Stable states never retain a transform: fixed descendants of the compact menu must remain viewport-relative.
  if((next==="entering"||next==="leaving")&&motion?.kind!=="reveal"){
   writeStyle(header,"--header-reveal-top",px(g.viewportTop));writeStyle(header,"transform","translate3d(0,"+px(visualTop-g.viewportTop)+",0)");
  }else{
   writeStyle(header,"--header-reveal-top",px(visualTop));header.style.removeProperty("transform");
  }
 }
 function stopReveal(){
  for(const animation of revealAnimations)animation.cancel();revealAnimations=[];
  header.removeAttribute("data-header-reveal-interactive");
 }
 function settle(next:StableMode,g:OriginGeometry){
  stopReveal();target=next;motion=null;setMode(next,g,next==="natural"?g.originTop:targetTop(next,g));
 }
 function currentReveal(show:boolean):RevealOpacity{
  if(motion?.kind!=="reveal")return {glass:show?0:1,content:show?0:1};
  const opacity=(selector:string)=>{const element=header.querySelector<HTMLElement>(selector);return element?Number.parseFloat(getComputedStyle(element).opacity):0;};
  return {glass:opacity("[data-header-glass-tint]"),content:opacity("[data-header-reveal-content]")};
 }
 function startReveal(next:"floating"|"parked",g:OriginGeometry,now:number){
  const show=next==="floating",from=currentReveal(show),plan=revealSequence(from,show);
  stopReveal();
  if(!plan.duration){settle(next,g);return;}
  target=next;motion={kind:"reveal",started:now,target:next,duration:plan.duration,interactiveAt:show?(from.content>0?0:plan.content.delay):Infinity};
  setMode(show?"entering":"leaving",g,g.viewportTop);
  const animateChannel=(selector:string,channel:typeof plan.glass,translate:boolean)=>{
   const frameFor=(opacity:number):Keyframe=>({opacity,...(translate?{transform:`translate3d(0,${-8*(1-opacity)}px,0)`}:{})});
   for(const node of header.querySelectorAll<HTMLElement>(selector))revealAnimations.push(node.animate([frameFor(channel.from),frameFor(channel.to)],{duration:channel.duration,delay:channel.delay,easing:revealEasing,fill:"both"}));
  };
  // Keep the fixed backdrop's filter radii and masks untouched. WAAPI only
  // animates the leaves' opacity and the visible controls' opacity/transform.
  animateChannel("[data-header-glass-layer],[data-header-glass-tint]",plan.glass,false);
  animateChannel("[data-header-reveal-content]",plan.content,true);
  if(motion.interactiveAt===0)attr(header,"data-header-reveal-interactive","true");
 }
 function move(next:StableMode,g:OriginGeometry,now:number,immediate=false){
  if(next===target&&motion&&!immediate)return;
  const current=header.getBoundingClientRect().top;
  if(immediate||media.matches||mode==="natural"&&next==="parked"||mode==="parked"&&next==="natural"||mode==="natural"&&next==="natural"){
   settle(next,g);return;
  }
  if(next!=="natural"&&typeof header.animate==="function"&&(motion?.kind==="reveal"||mode==="parked"&&next==="floating"||mode==="floating"&&next==="parked"||mode==="natural"&&!naturalVisible(g)&&next==="floating")){
   startReveal(next,g,now);return;
  }
  if(same(current,next==="natural"?g.originTop:targetTop(next,g))){settle(next,g);return;}
  // Entering toward the top can be handed to the natural origin without restarting its clock.
  if(motion?.kind==="position"&&motion.target==="floating"&&next==="natural"&&atOrigin(g)){target="natural";motion.target="natural";return;}
  if(next===target&&!motion&&mode===next){setMode(next,g,targetTop(next,g));return;}
  stopReveal();target=next;motion={kind:"position",from:current,started:now,target:next};setMode(next==="floating"?"entering":"leaving",g,current);
 }
 function animate(g:OriginGeometry,now:number){
  const m=motion;if(!m)return;
  if(m.kind==="reveal"){
   if(revealAnimations.every(animation=>animation.playState==="finished")||now-m.started>=m.duration+50){settle(m.target,g);return;}
   // A compositor animation can start a frame after this controller. Do not
   // intercept pointer input until the first actual content pixel appears.
   if(now-m.started>=m.interactiveAt&&!header.hasAttribute("data-header-reveal-interactive")&&currentReveal(true).content>0)attr(header,"data-header-reveal-interactive","true");
   setMode(m.target==="floating"?"entering":"leaving",g,g.viewportTop);schedule();return;
  }
  if(m.target==="natural"&&!naturalVisible(g)&&!atOrigin(g)){m.target="parked";target="parked";}
  const end=targetTop(m.target,g),p=Math.min(1,Math.max(0,(now-m.started)/transitionDuration)),y=m.from+(end-m.from)*easedProgress(p);
  if(p>=1||same(y,end)&&p>.85){settle(m.target,g);return;}
  setMode(m.target==="floating"?"entering":"leaving",g,y);schedule();
 }
 function requestReset(policy:ScrollPolicy){
  rebase();settlement={policy:policy==="reset-destination"||settlement?.policy==="reset-destination"?"reset-destination":"preserve",lastY:rootY(),frames:0};schedule();
 }
 function isReader(){
  return Boolean(parent&&[...parent.querySelectorAll<HTMLElement>('[data-editorial-immersive="true"],[data-editorial-closing="true"]')].some(n=>n.getClientRects().length>0&&!n.closest('[hidden]')));
 }
 function isExternal(){return Boolean(options.store?.headerPrioritySnapshot?.()||header.closest('[inert]')||document.fullscreenElement||document.hidden);}
 function protectedFocus(){
  const active=document.activeElement;return active instanceof HTMLElement&&header.contains(active)&&(focusProtected||active.matches(":focus-visible")||document.documentElement.dataset.focusInput==="keyboard");
 }
 function priority(value:string){attr(header,"data-header-scroll-priority",value);}
 function run(now:number){
  pendingFrame=0;if(disposed||suspended||document.hidden)return;
  const g=measure();if(!g){if(measured)settle("natural",measured);return;}
  const blocked=isExternal(),inReader=isReader(),menu=options.menuPhase!=="closed",focus=protectedFocus();
  if(blocked){
   if(!external){prioritySnapshot??={identity:options.identity,scrollY:options.store?.headerPriorityOrigin?.()??g.scrollY,target};if(motion)settle(target,g);rebase();}
   external=true;priority("surface");return;
  }
  if(external){
   external=false;requestReset("preserve"); // The final owner has released; wait for the root restoration.
  }
  if(inReader){
   reader=true;resumeSnapshot=null;priority("reader");settle("natural",g);rebase();return;
  }
  if(reader){reader=false;requestReset("reset-destination");}
  if(options.busy){
   wasBusy=true;priority("navigation");if(atOrigin(g))settle("natural",g);else if(mode==="entering"||mode==="leaving")settle(target==="natural"?"natural":"floating",g);rebase();return;
  }
  if(wasBusy){wasBusy=false;requestReset("preserve");}
  if(menu||focus){
   resumeSnapshot=null;priority(menu?"menu":"focus");const show=mode==="natural"&&g.originTop>=g.viewportTop-alignmentTolerance?"natural":"floating";
   settle(show,g);rebase();return;
  }
  priority("none");
  if(resumeSnapshot){const snapshot=resumeSnapshot;resumeSnapshot=null;settlement=null;prioritySnapshot=null;settle(resumedTarget(snapshot,options.identity,g),g);rebase();schedule();return;}
  const bus=headerScrollSnapshot(document);
  if(bus.autoDepth){rebase();return;}
  if(settlement){
   if(!same(g.scrollY,settlement.lastY)){settlement.lastY=g.scrollY;settlement.frames=0;}else settlement.frames++;
   rebase();
   if(settlement.frames<2){schedule();return;}
   const policy=settlement.policy;settlement=null;
   const snapshot=prioritySnapshot;prioritySnapshot=null;
   const restored=recoveredTarget(snapshot,options.identity,g,policy);
   if(restored){settle(restored,g);return;}
  }
  const delta=g.scrollY-intent.lastY;
  let qualified:null|"up"|"down"=null;
  if(Math.abs(delta)>.01){
   const wheelMatches=inputSource!=="wheel"||Math.abs(delta)<=wheelBudget+2;
   const attributed=Boolean(bus.controlledDepth||scrollbar||touch?.vertical||inputSource&&wheelMatches&&now-Math.max(lastInput,lastMovement)<=160);
   if(inputSource==="wheel")wheelBudget=Math.max(0,wheelBudget-Math.abs(delta));
   const result=sampleIntent(intent,g.scrollY,attributed);intent=result.intent;qualified=result.direction;
   if(attributed){lastMovement=now;intent.lastMovementAt=now;}else{inputSource=null;lastInput=lastMovement=-Infinity;}
  }
  if(scrollEnded&&!touch&&!scrollbar){
   scrollEnded=false;
   // WebKit emits scrollend for individual frames of native keyboard scrolling.
   // Keep attribution through real motion until quiet; bounded wheel budget
   // prevents a prior tiny wheel event from attributing an unrelated jump.
   if(inputSource==="wheel"&&wheelBudget<=2){inputSource=null;wheelBudget=0;}
  }
  const desired=placementTarget(target,g,qualified);
  if(desired!==target||!motion&&mode!==desired){move(desired,g,now);}
  if(motion)animate(g,now);else if(mode!=="natural")setMode(mode,g,targetTop(target,g));
 }
 function schedule(){if(!disposed&&!suspended&&!document.hidden&&!pendingFrame)pendingFrame=requestAnimationFrame(run);}
 function suspend(){
  if(disposed||suspended)return;
  suspended=true;resumeSnapshot={identity:options.identity,scrollY:rootY(),target};
  if(pendingFrame)cancelAnimationFrame(pendingFrame);pendingFrame=0;
  touch=null;scrollbar=false;rebase();settlement=null;
  // The browser may suspend RAF before the next frame. Remove a transient
  // transform synchronously so fixed menu descendants retain viewport anchoring.
  if(measured&&motion)settle(target,measured);
 }
 function resume(){
  if(disposed||document.hidden)return;
  suspended=false;resumeSnapshot??={identity:options.identity,scrollY:rootY(),target};touch=null;scrollbar=false;rebase();schedule();
 }
 function visibility(){if(document.hidden)suspend();else resume();}
 function settleForMenu(){
  if(disposed||isExternal())return effectiveHeaderAppearance(options.immersive,mode);
  const g=measure();if(!g)return effectiveHeaderAppearance(options.immersive,mode);
  settle(mode==="natural"&&g.originTop>=g.viewportTop-alignmentTolerance?"natural":"floating",g);rebase();
  return effectiveHeaderAppearance(options.immersive,mode);
 }
 function sync(next:Options){
  const changed=next.identity!==options.identity,appearance=next.immersive!==options.immersive,menu=next.menuPhase!==options.menuPhase,storeChanged=next.store!==options.store;
  options=next;attr(header,"data-header-appearance",effectiveHeaderAppearance(options.immersive,mode));if(storeChanged){stopStore?.();stopStore=options.store?.subscribe(priorityChanged);}
  if(changed||appearance)requestReset("reset-destination");
  if(menu&&next.menuPhase==="closed")rebase();
  if(next.menuPhase!=="closed")settleForMenu();
  schedule();
 }
 listen<WheelEvent>(window,"wheel",e=>{if(e.isTrusted&&!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&e.deltaY!==0){markInput("wheel");wheelBudget+=Math.abs(e.deltaY)*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1)*1.5;}},{passive:true,capture:true});
 listen<TouchEvent>(window,"touchstart",e=>{if(e.isTrusted&&e.touches.length===1)touch={x:e.touches[0]!.clientX,y:e.touches[0]!.clientY,vertical:false};else touch=null;},{passive:true,capture:true});
 listen<TouchEvent>(window,"touchmove",e=>{if(!e.isTrusted||!touch||e.touches.length!==1){touch=null;return;}const point=e.touches[0]!,dy=point.clientY-touch.y,dx=point.clientX-touch.x;if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>3){touch.vertical=true;markInput("touch");}},{passive:true,capture:true});
 listen<TouchEvent>(window,"touchend",()=>{if(touch?.vertical)lastInput=performance.now();touch=null;},{passive:true,capture:true});
 listen<TouchEvent>(window,"touchcancel",()=>{touch=null;},{passive:true,capture:true});
 listen<KeyboardEvent>(window,"keydown",e=>{
  if(!e.isTrusted||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==="Tab"&&mode==="parked"&&!isExternal()){
   const active=document.activeElement;
   const focusables=(root:ParentNode)=>[...root.querySelectorAll<HTMLElement>("a[href],button,input,select,textarea,[tabindex],summary")].filter(n=>n.tabIndex>=0&&!n.matches(":disabled")&&!n.closest('[inert],[hidden],[aria-hidden="true"]')&&n.getClientRects().length>0&&getComputedStyle(n).visibility==="visible");
   const headerItems=focusables(header);
   // WebKit can exclude offscreen fixed controls from its next-focus calculation.
   // Keep the natural DOM order at the two boundaries, without trapping the tab key.
   const firstAfter=e.shiftKey?focusables(document).find(n=>!header.contains(n)&&Boolean(header.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING)):undefined;
   const next=!e.shiftKey&&active?.matches("a.skip")?headerItems[0]:e.shiftKey&&active===firstAfter?headerItems.at(-1):undefined;
   if(next){e.preventDefault();settleForMenu();focusProtected=true;next.focus({preventScroll:true});return;}
  }
  const node=e.target instanceof Element?e.target:null;if(node?.closest(editable)||e.key===" "&&node?.closest(controls))return;
  if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key))markInput("keyboard");
 });
 listen<PointerEvent>(window,"pointerdown",e=>{if(e.isTrusted&&e.pointerType==="mouse"&&e.clientX>=document.documentElement.clientWidth){scrollbar=true;markInput("scrollbar");}if(header.contains(e.target as Node)){focusProtected=false;schedule();}},{passive:true,capture:true});
 listen<PointerEvent>(window,"pointerup",()=>{if(scrollbar){scrollbar=false;lastInput=performance.now();}},{passive:true});
 listen(window,"scroll",schedule,{passive:true});
 listen(window,"scrollend",()=>{scrollEnded=true;schedule();},{passive:true});
 listen(window,"resize",schedule,{passive:true});
 if(window.visualViewport){listen(window.visualViewport,"resize",schedule,{passive:true});listen(window.visualViewport,"scroll",schedule,{passive:true});}
 listen(window,"popstate",()=>requestReset("reset-destination"),true);listen(window,"hashchange",()=>requestReset("reset-destination"));listen<PageTransitionEvent>(window,"pageshow",e=>{if(e.persisted||suspended)resume();else requestReset("reset-destination");});listen(window,"pagehide",suspend);listen(window,"focus",resume);
 listen(window,"editorial-query-change",()=>requestReset("reset-destination"));
 listen(document,"visibilitychange",visibility);listen(document,"fullscreenchange",schedule);
 listen<MouseEvent>(document,"click",e=>{
  if(e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  const a=(e.target instanceof Element?e.target.closest<HTMLAnchorElement>("a[href]"):null);if(!a||a.target&&a.target!=="_self"||a.hasAttribute("download"))return;
  const destination=new URL(a.href,location.href);if(destination.origin===location.origin&&destination.pathname===location.pathname&&destination.search===location.search&&destination.hash){
   queueMicrotask(()=>{if(!e.defaultPrevented)requestReset("reset-destination");});
  }
 },true);
 listen<FocusEvent>(document,"focusin",e=>{
  if(header.contains(e.target as Node)&&!isExternal()){
   const active=e.target as HTMLElement;focusProtected=mode==="parked"||active.matches(":focus-visible")||document.documentElement.dataset.focusInput==="keyboard";
   if(focusProtected||mode==="parked")settleForMenu();
  }else{focusProtected=false;rebase();}
  schedule();
 },true);
 listen(document,"focusout",schedule,true);
 listen(media,"change",()=>{if(media.matches&&motion&&measured)settle(target,measured);schedule();});
 function priorityChanged(){if(isExternal()&&!prioritySnapshot)prioritySnapshot={identity:options.identity,scrollY:options.store?.headerPriorityOrigin?.()??measured?.scrollY??rootY(),target};schedule();}
 let stopStore=options.store?.subscribe(priorityChanged);
 const stopBus=subscribeHeaderScroll(document,e=>{if(e.type==="rebase")requestReset(e.policy);else if(e.type==="automatic")rebase();else if(headerScrollSnapshot(document).controlledDepth)markInput("controlled-user");schedule();});
 const resize=new ResizeObserver(schedule);resize.observe(header);resize.observe(origin);resize.observe(frame);if(parent)resize.observe(parent);
 const observer=new MutationObserver(schedule);if(parent)observer.observe(parent,{attributes:true,attributeFilter:["inert","hidden","data-editorial-immersive","data-editorial-closing","aria-hidden"],childList:true,subtree:true});
 if(parent?.parentElement)observer.observe(parent.parentElement,{attributes:true,attributeFilter:["inert","hidden"]});
 const g=measure();if(g){settle(destinationTarget(g),g);priority("none");}
 return {sync,settleForMenu,dispose(){
  disposed=true;cancelAnimationFrame(pendingFrame);resize.disconnect();observer.disconnect();stopStore?.();stopBus();for(const cleanup of cleanups)cleanup();
  if(measured)settle("natural",measured);header.removeAttribute("data-header-scroll-state");header.removeAttribute("data-header-scroll-priority");
  origin.style.removeProperty("--header-natural-height");origin.style.removeProperty("--header-reveal-anchor-offset");
 }};
}
export function useHeaderScrollReveal(header:Ref<HTMLElement>,origin:Ref<HTMLDivElement>,frame:Ref<HTMLDivElement>,options:Options){
 const controller=useRef<Controller|null>(null),latest=useRef(options);
 useLayoutEffect(()=>{latest.current=options;controller.current?.sync(options);},[options]);
 useLayoutEffect(()=>{
  if(!header.current||!origin.current||!frame.current||typeof ResizeObserver==="undefined"||typeof MutationObserver==="undefined"||typeof matchMedia==="undefined")return;
  const value=createController(header.current,origin.current,frame.current,latest.current);controller.current=value;
  return()=>{value.dispose();controller.current=null;};
 },[header,origin,frame]);
 return {settleForMenu:()=>controller.current?.settleForMenu()??effectiveHeaderAppearance(options.immersive)};
}
