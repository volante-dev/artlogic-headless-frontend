import{it,expect}from'vitest';import{EditorialSuspensions}from'../../lib/editorial/immersive/suspension';
it('keeps nested leases independent and does not inert the owning fullscreen player',()=>{const s=new EditorialSuspensions(),full=s.acquire('fullscreen');expect(s.snapshot()).toBe(1);expect(s.foregroundFullscreen()).toBe(true);const hidden=s.acquire('hidden');expect(s.foregroundFullscreen()).toBe(false);hidden();hidden();expect(s.foregroundFullscreen()).toBe(true);const modal=s.acquire();full();expect(s.snapshot()).toBe(1);expect(s.foregroundFullscreen()).toBe(false);modal();expect(s.snapshot()).toBe(0);});
it('separates header-only priorities and the header menu from the reader',()=>{
 const s=new EditorialSuspensions(),menu=s.acquire("header-menu");expect(s.snapshot()).toBe(1);expect(s.headerPrioritySnapshot()).toBe(0);
 const modal=s.acquire("header-only");expect(s.snapshot()).toBe(1);expect(s.headerPrioritySnapshot()).toBe(1);
 menu();expect(s.snapshot()).toBe(0);expect(s.canRestoreFocus(s.focusEpoch())).toBe(false);modal();modal();expect(s.headerPrioritySnapshot()).toBe(0);expect(s.canRestoreFocus(s.focusEpoch())).toBe(true);
 const full=s.acquire("fullscreen"),extra=s.acquire("header-only");expect(s.foregroundFullscreen()).toBe(true);expect(s.headerPrioritySnapshot()).toBe(2);extra();full();
});
it('invalidates a deferred focus restoration after a new surface even if already closed',()=>{
 const s=new EditorialSuspensions(),author=s.acquire();author();const epoch=s.focusEpoch();expect(s.canRestoreFocus(epoch)).toBe(true);
 const later=s.acquire("header-only");expect(s.canRestoreFocus(epoch)).toBe(false);later();expect(s.canRestoreFocus(epoch)).toBe(false);expect(s.canRestoreFocus(s.focusEpoch())).toBe(true);
});
it("retains the exact opening owner scroll origin through nested artwork and dialog handoffs",()=>{
 const s=new EditorialSuspensions(),menu=s.acquire("header-menu");expect(s.headerPriorityOrigin()).toBeUndefined();
 const artwork=s.acquire("surface",529.25),next=s.acquire("header-only",12);expect(s.headerPriorityOrigin()).toBe(529.25);
 artwork();expect(s.headerPriorityOrigin()).toBe(529.25);next();expect(s.headerPriorityOrigin()).toBeUndefined();menu();
 const direct=s.acquire("surface");expect(s.headerPriorityOrigin()).toBeUndefined();direct();
});
