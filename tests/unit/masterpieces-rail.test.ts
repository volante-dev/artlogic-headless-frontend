import {it,expect} from 'vitest';
import {masterpiecesRailProgress as progress} from '../../components/masterpieces/motion.js';
const base={top:100,height:2000,lastMarker:1600,viewport:800,scroll:0,maxScroll:3000};
it('keeps the existing pen position until the final year marker is reached',()=>{
 expect(progress(base)).toBeCloseTo((800*.68-100)/2000);
 const atMarker={...base,top:-1000,lastMarker:800*.68,scroll:1100};
 expect(progress(atMarker)).toBeCloseTo((800*.68+1000)/2000);
});
it('completes when the bottom of the final object reaches the lower viewport edge',()=>{
 const reached={...base,top:-1224,lastMarker:300,scroll:1324};
 expect(progress(reached)).toBe(1); // Rail bottom 776, viewport bottom minus 24.
 const before={...reached,top:reached.top+100,lastMarker:400,scroll:1224};
 expect(progress(before)).toBeLessThan(1);
 expect(progress(before)).toBeGreaterThan((800*.68-before.top)/before.height);
});
it('clamps the end to the reachable page scroll and never overshoots',()=>{
 expect(progress({...base,top:-1000,lastMarker:400,scroll:1100,maxScroll:1100})).toBe(1);
 expect(progress({...base,top:1000,lastMarker:2500})).toBe(0);
 expect(progress({...base,height:0})).toBe(0);
});
