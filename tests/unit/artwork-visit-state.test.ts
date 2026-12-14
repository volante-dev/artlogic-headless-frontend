import {afterEach,describe,expect,it,vi} from "vitest";
import {ArtworkVisitState} from "../../lib/artworks/artwork-visit-state";
import {documentBootTransition} from "../../lib/artworks/document-state";
afterEach(()=>vi.useRealTimers());

describe("048 navigation-owned attempts",()=>{
  it("retains an absolute deadline through essential receipt and canonical routing",()=>{
    vi.useFakeTimers();
    const expired=vi.fn(),visits=new ArtworkVisitState(expired),attempt=visits.start("old","fr",performance.now());
    vi.advanceTimersByTime(4_000);
    expect(visits.essentialReady(attempt.generation)).toBe(true);
    expect(visits.rebind(attempt.generation,"canonical","fr")).toBe(true);
    expect(visits.snapshot()?.deadline).toBe(attempt.deadline);
    expect(visits.accepts(attempt.generation,"old","fr")).toBe(false);
    expect(visits.accepts(attempt.generation,"canonical","fr")).toBe(true);
    vi.advanceTimersByTime(6_000);
    expect(visits.snapshot()?.state).toBe("error");
    expect(visits.accepts(attempt.generation)).toBe(false);
    expect(attempt.signal.aborted).toBe(true);
    expect(expired).toHaveBeenCalledOnce();
  });
  it("accepts a healthy ready generation but cancels it and rejects late completion on replacement",()=>{
    vi.useFakeTimers();
    const expired=vi.fn(),visits=new ArtworkVisitState(expired),a=visits.start("a","fr");
    expect(visits.ready(a.generation)).toBe(true);
    expect(visits.accepts(a.generation,"a","fr")).toBe(true);
    expect(visits.cancel(a.generation)).toBe(true);
    expect(a.signal.aborted).toBe(true);
    expect(visits.accepts(a.generation)).toBe(false);
    const b=visits.start("b","fr");
    expect(visits.ready(a.generation)).toBe(false);
    expect(visits.rebind(a.generation,"stray","fr")).toBe(false);
    expect(visits.ready(b.generation)).toBe(true);
    vi.advanceTimersByTime(12_000);
    expect(expired).not.toHaveBeenCalled();
    visits.dispose();
  });
  it("explicit retry starts a new generation; old error cannot revive",()=>{
    vi.useFakeTimers();
    const expired=vi.fn(),visits=new ArtworkVisitState(expired),a=visits.start("a","fr");
    vi.advanceTimersByTime(10_000);
    const b=visits.start("a","fr");
    expect(b.generation).toBeGreaterThan(a.generation);
    expect(b.deadline).toBeGreaterThan(a.deadline);
    expect(visits.ready(a.generation)).toBe(false);
    expect(visits.ready(b.generation)).toBe(true);
    expect(expired).toHaveBeenCalledOnce();
    visits.dispose();
  });
  it("an already-expired direct navigation cannot adopt late hydration success",()=>{
    vi.useFakeTimers();
    const expired=vi.fn(),visits=new ArtworkVisitState(expired);
    const a=visits.start("a","fr",performance.now()-10_001);
    expect(visits.ready(a.generation)).toBe(false);
    expect(visits.snapshot()?.state).toBe("error");
    expect(expired).toHaveBeenCalledOnce();
    visits.dispose();
  });
  it("a terminal direct timeout is a confirmed native fallback or an explicit error, never claimable",()=>{
    expect(documentBootTransition("preparing","timeout-native")).toBe("static");
    expect(documentBootTransition("preparing","timeout-error")).toBe("cancelled");
    expect(documentBootTransition("owned","timeout-error")).toBe("cancelled");
    expect(documentBootTransition("cancelled","claim")).toBe("cancelled");
  });
});
