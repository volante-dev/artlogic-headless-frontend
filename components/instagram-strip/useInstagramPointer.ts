"use client";
import {useRef} from "react";
import type {PointerEvent,MouseEvent} from "react";
export function useInstagramPointer(active:boolean,move:(dx:number)=>void,onEngage:(value:boolean)=>void){
 const pointer=useRef<{id:number;x:number;y:number;lastX:number;mode:"pending"|"horizontal"|"vertical"}|null>(null),suppress=useRef(false);
 function down(event:PointerEvent<HTMLElement>){
  if(!active||event.button!==0||!event.isPrimary||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  suppress.current=false;pointer.current={id:event.pointerId,x:event.clientX,y:event.clientY,lastX:event.clientX,mode:"pending"};onEngage(true);
 }
 function change(event:PointerEvent<HTMLElement>){
  const p=pointer.current;if(!p||p.id!==event.pointerId)return;
  if(p.mode==="pending"){
   const dx=event.clientX-p.x,dy=event.clientY-p.y;if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
   if(Math.abs(dx)>Math.abs(dy)*1.25){p.mode="horizontal";suppress.current=true;try{event.currentTarget.setPointerCapture(event.pointerId);}catch{/* Pointer already ended. */}}
   else if(Math.abs(dy)>Math.abs(dx)){p.mode="vertical";onEngage(false);}
   else return;
  }
  if(p.mode==="horizontal"){event.preventDefault();move(p.lastX-event.clientX);}p.lastX=event.clientX;
 }
 function finish(event:PointerEvent<HTMLElement>){
  if(pointer.current?.id!==event.pointerId)return;
  try{if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}catch{/* UA may have released capture. */}
  pointer.current=null;onEngage(false);
 }
 function click(event:MouseEvent<HTMLElement>){if(suppress.current&&event.detail!==0){suppress.current=false;event.preventDefault();event.stopPropagation();}}
 return {onPointerDown:down,onPointerMove:change,onPointerUp:finish,onPointerCancel:finish,onLostPointerCapture:finish,onPointerLeave:(event:PointerEvent<HTMLElement>)=>{if(pointer.current?.mode!=="horizontal")finish(event);},onClickCapture:click};
}
