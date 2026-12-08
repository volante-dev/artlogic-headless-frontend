import {describe,it,expect} from "vitest";
import {subscribeHeaderScroll,beginAutomaticScroll,beginControlledUserScroll,headerScrollSnapshot,rebaseHeaderScroll} from "../../lib/header/scroll-intent";
describe("document-local intent bus",()=>{
 it("keeps nested automatic scopes independent and records the strongest reset policy",()=>{
  const doc={} as Document,events:unknown[]=[];const stop=subscribeHeaderScroll(doc,event=>events.push(event));
  const a=beginAutomaticScroll("layout","preserve",doc),b=beginAutomaticScroll("anchor","reset-destination",doc);
  expect(headerScrollSnapshot(doc).autoDepth).toBe(2);a();a();expect(headerScrollSnapshot(doc).autoDepth).toBe(1);
  b();expect(headerScrollSnapshot(doc).autoDepth).toBe(0);expect(events.at(-1)).toMatchObject({type:"rebase",policy:"reset-destination"});stop();
 });
 it("separates controlled gesture and documents; cleanup is idempotent",()=>{
  const doc={} as Document,other={} as Document;let heard=0;const stop=subscribeHeaderScroll(other,()=>heard++);
  const release=beginControlledUserScroll("masterpieces",doc);expect(headerScrollSnapshot(doc).controlledDepth).toBe(1);expect(headerScrollSnapshot(other).controlledDepth).toBe(0);
  release();release();expect(headerScrollSnapshot(doc).controlledDepth).toBe(0);expect(heard).toBe(0);
  rebaseHeaderScroll("layout","preserve",other);expect(heard).toBe(1);stop();rebaseHeaderScroll("layout","preserve",other);expect(heard).toBe(1);
 });
});

it("an explicit accepted destination overrides nested layout scopes independently of release order",()=>{
 const doc={} as Document,events:unknown[]=[];const stop=subscribeHeaderScroll(doc,e=>events.push(e));
 const reset=beginAutomaticScroll("locale","reset-destination",doc),layout=beginAutomaticScroll("resize","preserve",doc),focus=beginAutomaticScroll("focus","preserve",doc);
 reset();layout();expect(headerScrollSnapshot(doc).autoDepth).toBe(1);expect(events.filter(e=>(e as {type:string}).type==="rebase")).toHaveLength(0);
 focus();expect(events.at(-1)).toMatchObject({type:"rebase",policy:"reset-destination"});
 const next=beginAutomaticScroll("layout","preserve",doc);next();expect(events.at(-1)).toMatchObject({type:"rebase",policy:"preserve"});stop();
});
