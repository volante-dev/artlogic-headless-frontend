import {expect,it,vi} from "vitest";
import {manifestFingerprints} from "../../clients/manifests/fingerprints.generated";
import theme from "../../clients/default/projection.json";
import {initialMessages} from "../../lib/i18n/messages.generated";
import {canonicalJson} from "../../lib/config/env";
import {messageRegistry} from "../../lib/i18n/messages.generated";
import {createHash} from "node:crypto";

vi.mock("server-only",()=>({}));
vi.mock("../../lib/config/env",async importOriginal=>({
 ...await importOriginal<typeof import("../../lib/config/env")>(),
 loadConfig:()=>({SITE_ID:"11111111-1111-4111-8111-111111111111"})
}));
import {validateArtworkDocumentShape,validateArtworkDocument} from "../../lib/artworks/artwork-document-schemas.generated";
import {validatePublicArtworkDocument} from "../../lib/artworks/artwork-document-validate";

const siteId="11111111-1111-4111-8111-111111111111";
const artworkId="22222222-2222-4222-8222-222222222222";
const releaseId="33333333-3333-4333-8333-333333333333";
const sectionId="44444444-4444-4444-8444-444444444444";
const hash="a".repeat(64);
const locale="fr",profileId="default",reference="objet-test",path="/artworks/"+reference,context="ctx.test";
const catalogue="legacy-002-"+createHash("sha256").update(canonicalJson(messageRegistry)).digest("hex");
function fixture(){
 const issuedAt=new Date().toISOString();
 const policy={contractVersion:1 as const,siteId,mode:"managed" as const,publicRevision:"1",defaultLocale:locale,
  locales:[{code:locale,label:"Français",intlLocale:"fr",direction:"ltr" as const}],
  retiredCodes:[],catalogueId:catalogue,issuedAt,validUntil:new Date(Date.parse(issuedAt)+30000).toISOString()
 };
 const body={
  schemaVersion:1,scope:"public",siteId,dataNamespace:hash,locale,catalogueId:catalogue,profileId,manifestFingerprint:manifestFingerprints.default,
  releaseId,catalogRevision:"1",addressRevision:"1",mode:"fresh",contextProof:hash,artworkProof:hash,
  siteContent:{contractVersion:1,contentRevision:"1",locale,policy,messages:initialMessages(locale),logo:null,whiteLogo:null,legalPage:null,selectedCatalogueId:catalogue},
  experience:{scope:"public",artwork:{id:artworkId,title:"Objet test",artist:null,year:null,medium:null,dimensions:null,
   slug:reference+"-22222222222242228222222222222222",media:[]},locale,description:null,descriptionLocale:null,
   presentationReleaseId:releaseId,catalogRevision:1,artworkAddresses:{schemaVersion:1,mode:"active",addressRevision:"1",contextRevision:context,
    items:[{artworkId,locale,slug:reference,canonicalPath:path,alternates:[{locale,slug:reference,path}]}]}},
  essentialPresentation:{schemaVersion:1,releaseId,profileId,manifestFingerprint:manifestFingerprints.default,locale,pageKey:"artworkDetail",
   theme,fontFiles:[],sections:[{schemaVersion:1,id:sectionId,type:"artworkDetails",variant:"standard",props:{}}],loader:null},
  loaderPreview:null,supplemental:"not_requested"
 };
 const expected={siteId,profileId,locale,catalogue,reference,policy,resolvedPath:path,resolvedId:artworkId,resolvedContext:context};
 return {body,expected,headers:new Headers({date:new Date(issuedAt).toUTCString()})};
}

it("adopts the strict public document with the matching routing proof",()=>{
 const {body,expected,headers}=fixture();
 expect(validateArtworkDocumentShape(body)).toBe(true);
 expect(validateArtworkDocument(body)).toBe(true);
 expect(validatePublicArtworkDocument(body,expected,headers,0).experience.artwork.id).toBe(artworkId);
 expect(()=>validatePublicArtworkDocument(body,{...expected,resolvedContext:"wrong"},headers,0)).toThrow(expect.objectContaining({status:409}));
});
it("fails closed if the site, profile, lease or loader descriptor is inconsistent",()=>{
 const {body,expected,headers}=fixture();
 for(const value of [
  {...body,scope:"preview"},
  {...body,siteId:releaseId},
  {...body,profileId:"demo-gallery"},
  {...body,siteContent:{...body.siteContent,policy:{...expected.policy,validUntil:expected.policy.issuedAt}}},
  {...body,loaderPreview:{assetId:artworkId,version:hash,width:192,height:96,byteSize:81921,path:"/api/artwork-loader/"+artworkId+"/"+hash}},
  {...body,loaderPreview:{assetId:artworkId,version:hash,width:192,height:96,byteSize:81920,path:"https://cdn.invalid/loader.webp"}}
 ])expect(()=>validatePublicArtworkDocument(value,expected,headers,0)).toThrow(expect.objectContaining({status:503}));
});
