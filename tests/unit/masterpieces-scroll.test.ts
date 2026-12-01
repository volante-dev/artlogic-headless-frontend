import {it,expect} from 'vitest';
import {masterpiecesScrollStep as step,masterpiecesScrollSpeed as speed} from '../../components/masterpieces/scroll.js';
it('caps large scroll gestures by elapsed time on mobile, desktop and high refresh displays',()=>{
 for(const viewport of [568,844,1000,1600])for(const ms of [8.33,16.67,33.33,1000])for(const direction of [1,-1]){
  const movement=step(direction*10000,ms,viewport);
  expect(Math.abs(movement)).toBeLessThanOrEqual(speed(viewport)*(Math.min(ms,50)/1000));
  expect(Math.sign(movement)).toBe(direction);
 }
});
it('eases the final movement without overshooting or running backwards in time',()=>{
 expect(step(0,16,844)).toBe(0);expect(step(100,0,844)).toBe(0);expect(step(100,-10,844)).toBe(0);
 expect(step(1,16,844)).toBeGreaterThan(0);expect(step(1,16,844)).toBeLessThan(1);
 expect(speed(844)).toBeCloseTo(801.8);expect(speed(1000)).toBe(950);
});

import {vi,afterEach} from 'vitest';
import {mountMasterpiecesScroll} from '../../components/masterpieces/scroll.js';
afterEach(()=>{vi.unstubAllGlobals();vi.restoreAllMocks();});
it('limits only the opening, reactivates on return and preserves mobile resize and zoom',()=>{
 let tick:(()=>void)|undefined,resize:(()=>void)|undefined,time=0;
 let input:{onChangeY:(s:{deltaY:number;event:{type:string}})=>void;ignoreCheck:(event:object)=>boolean}|undefined;
 const zoom={scale:1,addEventListener:vi.fn((_name:string,fn:()=>void)=>{resize=fn;}),removeEventListener:vi.fn()};
 const remove=vi.fn(),kill=vi.fn();
 vi.stubGlobal('scrollY',0);vi.stubGlobal('scrollX',0);vi.stubGlobal('innerHeight',844);
 vi.stubGlobal('getComputedStyle',()=>({overflowY:'auto'}));
 vi.stubGlobal('document',{hidden:false,documentElement:{scrollHeight:6000},addEventListener:vi.fn(),removeEventListener:vi.fn()});
 vi.stubGlobal('window',{visualViewport:zoom,addEventListener:vi.fn(),removeEventListener:vi.fn(),scrollTo:({top}:{top:number})=>{globalThis.scrollY=Math.round(top);}});
 vi.spyOn(performance,'now').mockImplementation(()=>time);
 let markerTop=1200;
 const root={querySelector:()=>({getBoundingClientRect:()=>({top:markerTop,height:24})}),style:{touchAction:''},isConnected:true,checkVisibility:()=>true,closest:()=>null,addEventListener:vi.fn(),removeEventListener:vi.fn()};
 const gsap={ticker:{add:vi.fn((fn:()=>void)=>{tick=fn;}),remove}};
 const enable=vi.fn(),disable=vi.fn();
 const observer={create:vi.fn(options=>{input=options;return {kill,enable,disable};})};
 const controller=mountMasterpiecesScroll(root,gsap,observer,vi.fn());
 expect(input!.ignoreCheck({type:'wheel',target:{closest:()=>null},deltaX:9000,deltaY:8000})).toBe(false);
 expect(observer.create.mock.calls[0]![0].target).toBe(document);
 expect(observer.create.mock.calls[0]![0].capture).toBe(true);
 input!.onChangeY({deltaY:2,event:{type:'wheel'}});
 resize!();expect(remove).not.toHaveBeenCalled(); // Browser chrome resizing at scale 1.
 // Rounded native scroll positions must still settle, without leaving an idle ticker running.
 for(let i=0;i<100&&!remove.mock.calls.length;i++){time+=16;tick!();}
 expect(remove).toHaveBeenCalledTimes(1);
 input!.onChangeY({deltaY:600,event:{type:'wheel'}});zoom.scale=2;resize!();
 expect(root.style.touchAction).toBe('auto');expect(remove).toHaveBeenCalledTimes(2);
 zoom.scale=1;resize!();expect(root.style.touchAction).toBe('pan-x pinch-zoom');
 markerTop=300;resize!();expect(root.style.touchAction).toBe('auto');expect(disable).toHaveBeenCalledTimes(2);expect(input!.ignoreCheck({type:'wheel',target:{closest:()=>null},deltaY:8000})).toBe(true);
 markerTop=1200;resize!();expect(root.style.touchAction).toBe('pan-x pinch-zoom');expect(enable).toHaveBeenCalledTimes(3);
 root.checkVisibility=()=>false;expect(input!.ignoreCheck({type:'wheel',target:{closest:()=>null},deltaY:8000})).toBe(true);
 controller.destroy();expect(root.style.touchAction).toBe('');expect(kill).toHaveBeenCalledOnce();expect(zoom.removeEventListener).toHaveBeenCalledWith('resize',resize);
});
