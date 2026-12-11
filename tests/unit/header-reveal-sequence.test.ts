import {expect,it} from "vitest";
import {revealSequence} from "../../lib/header/reveal-sequence";
import {transitionDuration} from "../../lib/header/scroll-reveal-state";

it("reveals the glass completely before starting the header content",()=>{
 const plan=revealSequence({glass:0,content:0},true);
 expect(plan.glass).toEqual({from:0,to:1,duration:120,delay:0});
 expect(plan.content).toEqual({from:0,to:1,duration:140,delay:120});
 expect(plan.duration).toBe(transitionDuration);
});
it("removes content before fading the glass",()=>{
 const plan=revealSequence({glass:1,content:1},false);
 expect(plan.content).toEqual({from:1,to:0,duration:140,delay:0});
 expect(plan.glass).toEqual({from:1,to:0,duration:120,delay:140});
 expect(plan.duration).toBe(transitionDuration);
});
it("reverses from the actual painted opacity without reviving an absent channel",()=>{
 const leave=revealSequence({glass:.5,content:0},false);
 expect(leave.content.duration).toBe(0);expect(leave.glass).toEqual({from:.5,to:0,duration:60,delay:0});
 const enter=revealSequence({glass:1,content:.4},true);
 expect(enter.glass.duration).toBe(0);expect(enter.content).toEqual({from:.4,to:1,duration:84,delay:0});
 expect(revealSequence({glass:0,content:0},false).duration).toBe(0);
 expect(revealSequence({glass:1,content:1},true).duration).toBe(0);
});
