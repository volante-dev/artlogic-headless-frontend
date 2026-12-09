import {it,expect} from 'vitest';import {selectVideoRepresentation} from '../../lib/media/progressive-video/selection';import type {Representation} from '../../lib/media/progressive-video/authorization';
const r=(role:string,width:number,height:number,hasAudio:boolean):Representation=>({id:'00000000-0000-4000-8000-000000000046',version:'a'.repeat(64),role,width,height,hasAudio,mimeType:'video/mp4',durationMs:10000,byteSize:width*height});const list=[r('mp4-480',854,480,true),r('mp4-720',1280,720,true),r('mp4-1080',1920,1080,true),r('silent-480',854,480,false),r('silent-720',1280,720,false)];
it('selects one useful variant, preserves audio when required, and uses economical option',()=>{expect(selectVideoRepresentation(list,{width:390,height:844,devicePixelRatio:1,fit:'cover',decorative:false,saveData:false})?.role).toBe('mp4-1080');expect(selectVideoRepresentation(list,{width:390,height:220,devicePixelRatio:2,fit:'contain',decorative:true,saveData:false})?.role).toBe('silent-480');expect(selectVideoRepresentation(list,{width:1440,height:800,devicePixelRatio:2,fit:'cover',decorative:false,saveData:true})?.role).toBe('mp4-480');});

it('caps decorative compact video at 720p but preserves desktop and explicit audio',()=>{
 const ready=[...list,r('silent-1080',1920,1080,false)];
 const compact={width:390,height:844,devicePixelRatio:2,fit:'cover' as const,decorative:true,saveData:false,compactViewport:true};
 expect(selectVideoRepresentation(ready,compact)?.role).toBe('silent-720');
 expect(selectVideoRepresentation(ready,{...compact,compactViewport:false})?.role).toBe('silent-1080');
 expect(selectVideoRepresentation(ready,{...compact,decorative:false})?.role).toBe('mp4-1080');
 expect(selectVideoRepresentation([ready.at(-1)!],compact)?.role).toBe('silent-1080');
 expect(selectVideoRepresentation(ready,{...compact,saveData:true})?.role).toBe('silent-480');
});
