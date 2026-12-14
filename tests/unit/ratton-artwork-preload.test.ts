import {it,expect} from 'vitest';
import {preloadRattonArtworkImages} from '../../lib/artworks/ratton-artwork-preload';
const photos=Array.from({length:8},(_,i)=>({id:'00000000-0000-4000-8000-'+String(i+1).padStart(12,'0'),width:1200,height:900}));
function harness(){const jobs:{image:HTMLImageElement;resolve:()=>void;reject:()=>void}[]=[],declarations:string[][]=[];
 const create=()=>{const declarationsForImage:string[]=[];declarations.push(declarationsForImage);let resolve!:()=>void,reject!:()=>void;const promise=new Promise<void>((yes,no)=>{resolve=yes;reject=()=>no(Error('transfer_failed'));});
  const image={decoding:'',fetchPriority:'',sizes:'',set srcset(value:string){declarationsForImage.push('srcset:'+value);},set src(value:string){declarationsForImage.push('src:'+value);},decode:()=>promise,removeAttribute:()=>reject()} as unknown as HTMLImageElement;jobs.push({image,resolve,reject});return image;
 };return {jobs,declarations,create};}
it('warms the whole series with at most three outstanding decodes and responsive sources declared before src',async()=>{
 const h=harness(),warm=preloadRattonArtworkImages(photos,false,h.create);expect(h.jobs).toHaveLength(3);
 for(let i=0;i<photos.length;i++){expect(h.jobs.length-i).toBeLessThanOrEqual(3);h.jobs[i]!.resolve();await Promise.resolve();await Promise.resolve();}
 await warm.done;expect(h.jobs).toHaveLength(photos.length);for(const [i,job] of h.jobs.entries()){expect(job.image.fetchPriority).toBe('low');expect(job.image.sizes).toContain('40svh');expect(h.declarations[i]![0]).toMatch(/^srcset:.*image=/);expect(h.declarations[i]![1]).toMatch(/^src:.*image=/);}
});
it('continues after a failed speculative image and stops queuing when the visit closes',async()=>{
 const h=harness(),warm=preloadRattonArtworkImages(photos,true,h.create);h.jobs[0]!.reject();await Promise.resolve();await Promise.resolve();expect(h.jobs).toHaveLength(4);expect(h.jobs[0]!.image.sizes).toContain('100dvh');warm.dispose();await warm.done;expect(h.jobs).toHaveLength(4);
});
it('warms a single background candidate and reuses the same 046 path on the next schedule',async()=>{
 const h=harness(),decoded=new Set<string>();
 const options={concurrency:1,durable:true,navigation:true,decoded};
 const first=preloadRattonArtworkImages(photos.slice(0,2),false,h.create,options);
 expect(h.jobs).toHaveLength(1);
 expect(h.declarations[0]![0]).toContain('/public-media/v1/artwork/');
 expect(h.jobs[0]!.image.sizes).toContain('40svh - 48px');
 h.jobs[0]!.resolve();
 await Promise.resolve();
 h.jobs[1]!.resolve();
 await first.done;
 await preloadRattonArtworkImages(photos.slice(0,2),false,h.create,options).done;
 expect(h.jobs).toHaveLength(2);
});
