import {describe,it,expect} from "vitest";
import {effectiveHeaderAppearance,freezeMenuAppearance} from "../../lib/header/glass-presentation";
describe("glass presentation",()=>{
 it("only natural immersive stays immersive; SSR is natural",()=>{
  expect(effectiveHeaderAppearance(true)).toBe("immersive");
  expect(effectiveHeaderAppearance(false)).toBe("standard");
  for(const mode of ["parked","entering","floating","leaving"] as const)expect(effectiveHeaderAppearance(true,mode)).toBe("standard");
 });
 it("captures settled appearance once through interruption, releases when closed",()=>{
  expect(freezeMenuAppearance(null,"standard")).toBe("standard");
  expect(freezeMenuAppearance("standard","immersive")).toBe("standard");
  expect(freezeMenuAppearance("immersive","standard")).toBe("immersive");
  expect(freezeMenuAppearance(null,"immersive")).toBe("immersive");
 });
});
