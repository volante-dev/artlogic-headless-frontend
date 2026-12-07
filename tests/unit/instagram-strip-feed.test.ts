import {describe,it,expect} from "vitest";
import {instagramFixture} from "../fixtures/instagram-strip";
import {authorizedItems,acceptPublicRefresh,focusReplacement} from "../../components/instagram-strip/feed-state";
describe("Instagram feed freshness and recovery",()=>{
 it("does not extend validity or display previously authorized items after deadline",()=>{
  const now=Date.now(),current=instagramFixture(15,now);
  expect(authorizedItems(current,now+239999)).toHaveLength(15);
  expect(authorizedItems(current,now+240000)).toHaveLength(0);
  expect(authorizedItems({...current,feed:{...current.feed!,state:"unavailable"}},now)).toHaveLength(0);
 });
 it("retains only mounted, same-slot occurrences when release changes",()=>{
  const old=instagramFixture(),refresh=instagramFixture();refresh.releaseId="00000000-0000-4000-8000-000000000095";
  refresh.placements.push({...refresh.placements[0]!,id:"00000000-0000-4000-8000-000000000096",order:1});
  expect(acceptPublicRefresh(old,refresh).placements).toEqual(old.placements);
  expect(acceptPublicRefresh(old,{...refresh,resolvedTeamPlacement:{id:"00000000-0000-4000-8000-000000000097",afterSectionId:null}}).placements).toEqual([]);
  expect(acceptPublicRefresh(old,{...refresh,placements:[{...old.placements[0]!,order:2}]}).placements).toEqual([]);
 });
 it("transfers focus forward, then backward, without stealing unrelated focus",()=>{
  expect(focusReplacement(["a","b","c"],["a","c"],"b")).toBe("c");
  expect(focusReplacement(["a","b"],["a"],"b")).toBe("a");
  expect(focusReplacement(["a","b"],["a"],"external")).toBe(null);
  expect(focusReplacement(["a","b"],[],"b")).toBe(null);
 });
});
