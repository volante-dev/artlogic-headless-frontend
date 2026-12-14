import {afterEach,describe,expect,it,vi} from "vitest";
import {createArtworkServerBudget,parseArtworkDeadline,artworkFetchSignal,ARTWORK_VISITOR_BUDGET_MS} from "../../lib/artworks/artwork-document-budget";
import {ArtworkVisitState} from "../../lib/artworks/artwork-visit-state";
afterEach(()=>vi.useRealTimers());
describe("048 fixed deadlines",()=>{
 it("never enlarges a server deadline or backend allowance at each attempt",()=>{
  expect(ARTWORK_VISITOR_BUDGET_MS).toBe(10000);
  const budget=createArtworkServerBudget(2000);
  expect(budget.deadline).toBe(10000);
  expect(budget.apiRemaining(2000)).toBe(7000);
  expect(budget.apiRemaining(9000)).toBe(0);
  expect(parseArtworkDeadline("9000",2000)?.deadline).toBe(9000);
  expect(parseArtworkDeadline("20000",2000)).toBeNull();
  expect(parseArtworkDeadline("invalid",2000)).toBeNull();
 });
 it("uses min remaining and local deadline plus caller signal",()=>{
  const c=new AbortController(),signal=artworkFetchSignal(100,c.signal);
  expect(signal.aborted).toBe(false);c.abort();expect(signal.aborted).toBe(true);
  expect(artworkFetchSignal(0).aborted).toBe(true);
 });
 it("a pending or essentialReady visit times out from activation; invalidates late completion or old generation",()=>{
  vi.useFakeTimers();let failure=0;
  const visits=new ArtworkVisitState(()=>failure++);
  const a=visits.start("a","fr",performance.now());expect(visits.essentialReady(a.generation)).toBe(true);
  vi.advanceTimersByTime(10000);expect(visits.snapshot()?.state).toBe("error");expect(failure).toBe(1);
  expect(visits.ready(a.generation)).toBe(false);
  const b=visits.start("b","fr",performance.now());expect(visits.ready(a.generation)).toBe(false);expect(visits.ready(b.generation)).toBe(true);
  vi.advanceTimersByTime(10000);expect(failure).toBe(1);visits.dispose();
 });
 it("cancels superseded and abandoned generations without running old timer",()=>{
  vi.useFakeTimers();const onError=vi.fn(),v=new ArtworkVisitState(onError);
  const a=v.start("a","fr",performance.now());vi.advanceTimersByTime(1000);const b=v.start("b","fr",performance.now());
  expect(a.signal.aborted).toBe(true);expect(v.cancel(b.generation)).toBe(true);vi.advanceTimersByTime(12000);expect(onError).not.toHaveBeenCalled();expect(b.signal.aborted).toBe(true);v.dispose();
 });
});
