// @ts-nocheck
// Generated from the canonical home schema by scripts/lib/home-contracts.ts.
import * as dependency0Module from "ajv/dist/runtime/ucs2length.js";
const dependency0 = typeof dependency0Module.default === 'function' ? dependency0Module : dependency0Module.default;
import * as dependency1 from "ajv-formats/dist/formats.js";
"use strict";
export const validate = validate20;
export default validate20;
const schema31 = {"$ref":"#/$defs/HomePublicCore","$defs":{"HomePublicError":{"anyOf":[{"$ref":"#/$defs/HomeHttpError"},{"$ref":"#/$defs/HomeLanguageError"}]},"HomeHttpError":{"type":"object","additionalProperties":false,"required":["error"],"properties":{"error":{"type":"object","additionalProperties":false,"required":["code","message","requestId"],"properties":{"code":{"type":"string"},"message":{"type":"string"},"requestId":{"type":"string","format":"uuid"},"details":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["field","reason"],"properties":{"field":{"type":"string"},"reason":{"type":"string"}}}}}}},"example":{"error":{"code":"not_found","message":"Ressource introuvable.","requestId":"33333333-3333-4333-8333-333333333333"}}},"HomeLanguageError":{"type":"object","additionalProperties":false,"properties":{"error":{"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","maxLength":100},"message":{"type":"string","maxLength":500},"requestId":{"type":"string","format":"uuid"},"operationId":{"type":"string","format":"uuid"},"details":{"type":"array","items":{"$ref":"#/$defs/HomeLanguageError/$defs/Le44cfbfb4e636a3945edfed7"},"maxItems":64}},"required":["code","message","requestId"]}},"required":["error"],"$defs":{"Le44cfbfb4e636a3945edfed7":{"type":"object","additionalProperties":false,"properties":{"field":{"type":"string","maxLength":200},"reason":{"type":"string","maxLength":100},"languageId":{"type":"string","format":"uuid"},"family":{"type":"string","enum":["interface","legal_site","presentation","artwork","team","editorial","taxonomy","form","commerce_product","delivery","commerce_legal","link_in_bio","notification"]},"ownerId":{"type":"string","minLength":1,"maxLength":160},"sourceVersionId":{"type":"string","minLength":1,"maxLength":160},"correctionPath":{"type":"string","pattern":"^/(?!/)[^\\r\\n]*$","maxLength":2048}},"required":["field","reason"]}}},"HomePresentationPublic":{"type":"object","additionalProperties":false,"properties":{"releaseId":{"type":"string","format":"uuid"},"schemaVersion":{"const":1},"profileId":{"type":"string","maxLength":64},"manifestFingerprint":{"type":"string","pattern":"^[0-9a-f]{64}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"},"theme":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTheme"},"fontFiles":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},"maxItems":216},"sections":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationSection"},"maxItems":30},"galeristNavigation":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation"},{"type":"null"}]},"pageIdentity":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity"},"footer":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolved"},{"type":"null"}]},"metaDescription":{"type":"string","minLength":1,"maxLength":320},"loader":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}],"description":"Only returned when X-Presentation-Animated-Webp: 1 is requested. The historical response is preserved otherwise."},"metaTitle":{"type":"string","minLength":1,"maxLength":160},"artworkAddresses":{"$ref":"#/$defs/HomeAddressSet"}},"required":["releaseId","schemaVersion","profileId","manifestFingerprint","locale","pageKey","theme","fontFiles","sections","artworkAddresses"],"$defs":{"PresentationPageKey":{"type":"string","enum":["home","news","artworks","exhibitions","publications","expertise","contact","artworkDetail","galerist"]},"PresentationTheme":{"type":"object","additionalProperties":false,"properties":{"colors":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationColors"},"typography":{"type":"object","additionalProperties":false,"properties":{"h1":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"h2":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"h3":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"body":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"caption":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"navigation":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"button":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"}},"required":["h1","h2","h3","body","caption","navigation","button"]},"fonts":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily"},"maxItems":12},"loaderImageId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["colors","typography","fonts"]},"PresentationColors":{"type":"object","additionalProperties":false,"properties":{"background":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"surface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"text":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"disabledText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"accent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onAccent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"link":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"linkHover":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"border":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"focus":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"selection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSelection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"error":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onError":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"success":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSuccess":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"warning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onWarning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"}},"required":["background","surface","mutedSurface","inverseSurface","text","mutedText","inverseText","disabledText","accent","onAccent","link","linkHover","border","focus","selection","onSelection","error","onError","success","onSuccess","warning","onWarning"]},"PresentationTypographyRole":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","pattern":"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]},"minSizeRem":{"type":"number","minimum":0.625,"maximum":6},"maxSizeRem":{"type":"number","minimum":0.625,"maximum":6},"lineHeight":{"type":"number","minimum":1,"maximum":2.5},"letterSpacingEm":{"type":"number","minimum":-0.05,"maximum":0.3}},"required":["familyId","weight","style","minSizeRem","maxSizeRem","lineHeight","letterSpacingEm"]},"PresentationFontFamily":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"faces":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"}},"required":["assetId"]},"maxItems":18}},"required":["id","label","faces"]},"PresentationPublicAsset":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor"},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor"}},"required":["font"]}}]},"PresentationFontDescriptor":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"ResolvedPresentationSection":{"oneOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationHeroMediaSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationTextSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationTextImageSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkSelectionSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationEditorialCardsSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationImageGallerySection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationContactSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkCatalogSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArticleSelectionSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormImageSection"}]},"ResolvedPresentationHeroMediaSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"heroMedia"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["immersive","centered"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"poster":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"video":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"mobileVideo":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"overlay":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationLink":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"page"},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"},"artworkId":{"type":"string","format":"uuid"},"href":{"type":"string","pattern":"^/(?!/)","maxLength":2048}},"required":["kind","pageKey"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"external"},"url":{"type":"string","format":"uri","pattern":"^https://","maxLength":2048}},"required":["kind","url"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"email"},"value":{"type":"string","format":"email","maxLength":254}},"required":["kind","value"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"phone"},"value":{"type":"string","pattern":"^\\+?[0-9 ()-]{3,32}$"}},"required":["kind","value"]}]},"PresentationFocalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]},"ResolvedPresentationTextSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"text"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard","narrow"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationTextImageSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"textImage"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["imageLeft","imageRight"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArtworkSelectionSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkSelection"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","strip"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"artworks":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PublicArtwork"},"maxItems":12},"imageFit":{"type":"string","enum":["cover","contain"]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"PublicArtwork":{"type":"object","additionalProperties":false,"required":["id","title","artist","year","medium","dimensions","media"],"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":["string","null"]},"artist":{"type":["string","null"]},"year":{"type":["string","null"]},"medium":{"type":["string","null"]},"dimensions":{"type":["string","null"]},"media":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PublicMedia"}}},"example":{"id":"11111111-1111-4111-8111-111111111111","title":"Étude 01","artist":"Artiste de démonstration","year":"2026","medium":"Encre sur papier","dimensions":"30 × 40 cm","media":[{"id":"22222222-2222-4222-8222-222222222222","alt":"Étude abstraite de démonstration","width":800,"height":600,"path":"/v1/public/media/22222222-2222-4222-8222-222222222222"}]}},"PublicMedia":{"type":"object","additionalProperties":false,"required":["id","alt","width","height","path"],"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":["string","null"]},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"path":{"type":"string","pattern":"^/v1/public/media/"}}},"ResolvedPresentationEditorialCardsSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"editorialCards"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","list"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"items":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"heading":{"type":"string","maxLength":120},"excerpt":{"type":"string","maxLength":500},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["id"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationImageGallerySection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"imageGallery"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","strip"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"items":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["id"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationContactSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"contact"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["compact","split"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"links":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"}},"required":["id","label","destination"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArtworkCatalogSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkCatalog"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid"]},"props":{"type":"object","additionalProperties":false,"properties":{"columns":{"type":"integer","minimum":2,"maximum":4},"emptyMessage":{"type":"string","maxLength":5000},"emptyLinkLabel":{"type":"string","maxLength":80},"emptyLink":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArtworkDetailsSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkDetails"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard"]},"props":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArticleSelectionSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"articleSelection"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","compact"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"articles":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialArticleCard"},"maxItems":12}},"required":["articles"]}},"required":["id","type","schemaVersion","variant","props"]},"EditorialArticleCard":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","maxLength":36,"format":"uuid"},"kind":{"type":"string","enum":["publication","news","exhibition"]},"canonicalPath":{"type":"string","maxLength":2048,"pattern":"^/(?!/)"},"title":{"type":"string","maxLength":240,"minLength":1},"summary":{"anyOf":[{"type":"string","maxLength":2000},{"type":"null"}]},"editorialDate":{"type":"string","maxLength":10,"format":"date"},"cover":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"srcPath":{"type":"string","maxLength":2048,"pattern":"^/(?!/)"},"alt":{"type":"string","maxLength":4000},"image":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata"},"focalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]}},"required":["srcPath","alt"]},{"type":"null"}]},"authors":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard"},"maxItems":10,"minItems":0},"exhibitionPeriod":{"type":"object","additionalProperties":false,"required":["startsOn","endsOn"],"properties":{"startsOn":{"type":"string","format":"date","pattern":"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"},"endsOn":{"type":"string","format":"date","pattern":"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"}}}},"required":["id","kind","canonicalPath","title","summary","editorialDate","cover","authors"],"allOf":[{"if":{"properties":{"kind":{"const":"exhibition"}},"required":["kind"],"type":"object"},"then":{"required":["exhibitionPeriod"],"properties":{"exhibitionPeriod":{}},"type":"object"},"else":{"not":{"required":["exhibitionPeriod"],"properties":{"exhibitionPeriod":{}},"type":"object"},"type":"object"}}]},"EditorialImageMetadata":{"type":"object","additionalProperties":false,"description":"Immutable physical source facts for native SSR src/srcset. No storage key or signed delivery URL.","required":["sourceVersion","width","height","mimeType"],"properties":{"sourceVersion":{"type":"string","maxLength":128,"pattern":"^[A-Za-z0-9._-]+$"},"width":{"type":"integer","minimum":1,"maximum":100000},"height":{"type":"integer","minimum":1,"maximum":100000},"mimeType":{"type":"string","enum":["image/webp","image/jpeg","image/png","image/gif","image/svg+xml"]},"byteSize":{"type":"integer","minimum":1}}},"EditorialAuthorCard":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","maxLength":36,"format":"uuid"},"name":{"type":"string","maxLength":240,"minLength":1},"hasProfile":{"type":"boolean"}},"required":["id","name","hasProfile"]},"ResolvedPresentationFormSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"form"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["default"]},"props":{"type":"object","additionalProperties":false,"properties":{"formId":{"type":"string","format":"uuid"},"hideTitle":{"type":"boolean","description":"Hide the form heading at this placement only; omitted means visible."}},"required":["formId"]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationFormImageSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"formImage"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["default"]},"props":{"type":"object","additionalProperties":false,"properties":{"formId":{"type":"string","format":"uuid"},"alt":{"type":"string","maxLength":500},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageSide":{"type":"string","enum":["left","right"]},"hideTitle":{"type":"boolean","description":"Hide the form heading at this placement only; omitted means visible."},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["formId","imageSide"]}},"required":["id","type","schemaVersion","variant","props"]},"PresentationGaleristNavigation":{"type":"object","additionalProperties":false,"properties":{"pageKey":{"const":"galerist"},"name":{"type":"string","maxLength":120},"href":{"type":"string","maxLength":2048},"alternatePaths":{"type":"object","additionalProperties":{"type":"string","maxLength":2048}}},"required":["pageKey","name","href","alternatePaths"]},"PresentationGaleristIdentity":{"type":"object","additionalProperties":false,"properties":{"pageKey":{"const":"galerist"},"name":{"type":"string","maxLength":120},"canonicalPath":{"type":"string","maxLength":2048},"alternatePaths":{"type":"object","additionalProperties":{"type":"string","maxLength":2048}}},"required":["pageKey","name","canonicalPath","alternatePaths"]},"PresentationFooterResolved":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"scope":{"enum":["public","preview"]},"locale":{"type":"string","minLength":2,"maxLength":35},"services":{"type":"array","maxItems":3,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedService"}},"groups":{"type":"array","maxItems":4,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedGroup"}},"socialLinks":{"type":"array","maxItems":8,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedLink"}},"showLanguageSelector":{"type":"boolean"},"showDescription":{"type":"boolean"},"address":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichText"},{"type":"null"}]},"credit":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichText"},{"type":"null"}],"description":"Optional footer credit. Localized rich text in the draft, resolved to the requested locale in public and preview snapshots. Empty or absent content is hidden; there is no brand default."},"location":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationResolved"}},"required":["schemaVersion","scope","locale","services","groups","socialLinks","showLanguageSelector","showDescription"]},"PresentationFooterResolvedService":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":"string","minLength":1,"maxLength":160},"description":{"anyOf":[{"type":"string","maxLength":600},{"type":"null"}]},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterDestination"}},"required":["id","title","description","destination"]},"PresentationFooterDestination":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"page"},"href":{"type":"string","format":"uri-reference","pattern":"^/(?!/)","maxLength":4096},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"}},"required":["kind","href","pageKey"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"external"},"href":{"type":"string","format":"uri-reference","pattern":"^https://","maxLength":2048}},"required":["kind","href"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"email"},"href":{"type":"string","format":"uri-reference","pattern":"^mailto:","maxLength":270}},"required":["kind","href"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"phone"},"href":{"type":"string","format":"uri-reference","pattern":"^tel:","maxLength":64}},"required":["kind","href"]}]},"PresentationFooterResolvedGroup":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":"string","minLength":1,"maxLength":160},"links":{"type":"array","minItems":1,"maxItems":12,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedLink"}}},"required":["id","title","links"]},"PresentationFooterResolvedLink":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","minLength":1,"maxLength":600},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterDestination"}},"required":["id","label","destination"]},"PresentationFooterRichText":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type","content"]},"PresentationFooterRichNode":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"PresentationFooterRichMark":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]},"PresentationFooterLocationResolved":{"type":"object","additionalProperties":false,"required":["contractVersion","addressLines","query","precision","showMap","confirmed"],"properties":{"contractVersion":{"const":1},"addressLines":{"type":"array","minItems":1,"maxItems":5,"items":{"type":"string","minLength":1,"maxLength":200}},"query":{"type":"string","maxLength":810},"precision":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision"},{"type":"null"}]},"showMap":{"type":"boolean"},"confirmed":{"type":"boolean"}}},"PresentationFooterLocationPrecision":{"type":"object","additionalProperties":false,"required":["latitude","longitude"],"properties":{"latitude":{"type":"number","minimum":-90,"maximum":90},"longitude":{"type":"number","minimum":-180,"maximum":180}}}}},"HomeAddressSet":{"$ref":"#/$defs/HomeAddressSet/$defs/AddressSet","$defs":{"AddressSet":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"mode":{"enum":["legacy","active"]},"addressRevision":{"type":"string","pattern":"^(0|[1-9][0-9]*)$","maxLength":30},"contextRevision":{"type":"string","pattern":"^[A-Za-z0-9_.:-]{1,160}$"},"items":{"type":"array","items":{"$ref":"#/$defs/HomeAddressSet/$defs/Address"}}},"required":["schemaVersion","mode","addressRevision","contextRevision","items"],"description":"Extension top-level artworkAddresses négociée. Liste bornée par la réponse métier et ses limites existantes ; dédupliquée par artworkId. Allocation en lots <=100, jamais un scan global.","allOf":[{"if":{"properties":{"mode":{"const":"active"}}},"then":{"properties":{"items":{"items":{"properties":{"slug":{"$ref":"#/$defs/HomeAddressSet/$defs/ShortSlug"},"alternates":{"items":{"properties":{"slug":{"$ref":"#/$defs/HomeAddressSet/$defs/ShortSlug"}}}}}}}}}},{"if":{"properties":{"mode":{"const":"legacy"}}},"then":{"properties":{"items":{"items":{"allOf":[{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}},{"properties":{"alternates":{"items":{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}}}}}]}}}}}],"examples":[{"schemaVersion":1,"mode":"active","addressRevision":"51","contextRevision":"ctx.17","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan","canonicalPath":"/artworks/masque-dan","alternates":[{"locale":"fr","slug":"masque-dan","path":"/artworks/masque-dan"},{"locale":"en","slug":"dan-mask","path":"/en/artworks/dan-mask"}]}]},{"schemaVersion":1,"mode":"legacy","addressRevision":"50","contextRevision":"ctx.16","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan-11111111111141118111111111111111","canonicalPath":"/artworks/masque-dan-11111111111141118111111111111111","alternates":[{"locale":"en","slug":"masque-dan-11111111111141118111111111111111","path":"/en/artworks/masque-dan-11111111111141118111111111111111"}]}]}]},"Address":{"type":"object","additionalProperties":false,"properties":{"artworkId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"canonicalPath":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048},"alternates":{"type":"array","items":{"$ref":"#/$defs/HomeAddressSet/$defs/LocalizedPath"},"maxItems":8}},"required":["artworkId","locale","slug","canonicalPath","alternates"],"description":"Chemins serveur du même UUID, locales publiques seulement. Mode actif : slug <=80 ; forme, locale, identité et chemins vérifiés ensemble par le lecteur."},"LocalizedPath":{"type":"object","additionalProperties":false,"properties":{"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"path":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048}},"required":["locale","slug","path"]},"ShortSlug":{"type":"string","minLength":1,"maxLength":80,"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","not":{"anyOf":[{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},{"pattern":"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"}]},"description":"Format V0 réservé, même non attribué ; UUID propre exclu aussi par validation sémantique."}}},"RuntimeContent":{"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"contentRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"policy":{"$ref":"#/$defs/RuntimeContent/$defs/L86b16b620b19895d98662d9d"},"messages":{"type":"object","maxProperties":5000,"additionalProperties":{"type":"string","maxLength":20000}},"logo":{"anyOf":[{"$ref":"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"whiteLogo":{"anyOf":[{"$ref":"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"legalPage":{"anyOf":[{"$ref":"#/$defs/RuntimeContent/$defs/L8c56f85cd5762622f3610933"},{"type":"null"}]},"selectedCatalogueId":{"type":"string","minLength":1,"maxLength":160}},"required":["contractVersion","contentRevision","locale","policy","messages","logo","whiteLogo","legalPage","selectedCatalogueId"],"description":"Runtime profile only. No new properties or message keys are injected into the legacy SiteContentPublic contract.","$defs":{"L1c70fdf6ece3d8c2a9b37403":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"byteSize":{"type":"integer","minimum":1},"mimeType":{"type":"string","enum":["image/webp"]}},"required":["id","width","height","byteSize","mimeType"]},"L224f209b9c4018c1dcfdb81e":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","content"]},"L86b16b620b19895d98662d9d":{"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"siteId":{"type":"string","format":"uuid"},"mode":{"type":"string","enum":["bootstrap","managed"]},"publicRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"defaultLocale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"locales":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083"},"maxItems":8,"minItems":1},"retiredCodes":{"type":"array","items":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"issuedAt":{"type":"string","format":"date-time"},"validUntil":{"type":"string","format":"date-time"}},"required":["contractVersion","siteId","mode","publicRevision","defaultLocale","locales","retiredCodes","catalogueId","issuedAt","validUntil"]},"L8c56f85cd5762622f3610933":{"type":"object","additionalProperties":false,"properties":{"title":{"type":"string","minLength":1,"maxLength":160},"body":{"$ref":"#/$defs/RuntimeContent/$defs/L224f209b9c4018c1dcfdb81e"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"required":["title","body","locale"]},"La091aba45f3b19a703a51a0b":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]},"Lc3b184bffa7e5fdc29c6e6c5":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"Lc930bf0efb5201b3fc169083":{"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"intlLocale":{"type":"string","maxLength":35},"label":{"type":"string","minLength":1,"maxLength":80},"direction":{"type":"string","enum":["ltr"]}},"required":["code","intlLocale","label","direction"]}}},"NavigationPublicProjection":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"type":"integer","const":1},"scope":{"type":"string","const":"public"},"revision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$","maxLength":19},"releaseId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"items":{"type":"array","minItems":0,"maxItems":7,"items":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"news"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?news$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"artworks"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?artworks$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"exhibitions"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?exhibitions$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"publications"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?publications$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"expertise"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?expertise$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"contact"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?contact$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"galerist"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?[^/\\\\?#\\s]+$"},"name":{"type":"string","minLength":1,"maxLength":120}},"required":["pageKey","href","name"]}]},"allOf":[{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"galerist"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"news"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"artworks"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"exhibitions"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"publications"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"expertise"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"contact"}},"required":["pageKey"]},"minContains":0,"maxContains":1}]}},"required":["schemaVersion","scope","revision","releaseId","locale","items"]},"NavigationModulesPublicProjection":{"$ref":"#/$defs/NavigationModulesPublicProjection/$defs/NavigationModulesPublicProjection","$defs":{"NavigationModulesPublicProjection":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":2},"scope":{"const":"public"},"revision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"releaseId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"items":{"type":"array","maxItems":8,"items":{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","enum":["galerist","news","artworks","exhibitions","publications","expertise","contact","masterpieces"]},"href":{"type":"string","minLength":1,"maxLength":2048},"name":{"type":"string","minLength":1,"maxLength":240}},"required":["pageKey","href"]}}},"required":["schemaVersion","scope","revision","releaseId","locale","items"]}}},"OurTeamPublicProjection":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"releaseId":{"type":"string","format":"uuid"},"pageKey":{"type":"string","enum":["home","news","artworks","exhibitions","publications","expertise","contact","artworkDetail","galerist"]},"locale":{"type":"string"},"section":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"afterSectionId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]},"title":{"type":"string","maxLength":200},"founders":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"firstName":{"type":"string","minLength":1,"maxLength":100},"lastName":{"type":"string","minLength":1,"maxLength":100},"photo":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]}},"required":["font"]}}]},"focalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]},"email":{"type":"string","format":"email","maxLength":254},"phone":{"type":"string","maxLength":64},"position":{"type":"string","minLength":1,"maxLength":120}},"required":["id","firstName","lastName","photo","focalPoint"]}},"members":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"firstName":{"type":"string","minLength":1,"maxLength":100},"lastName":{"type":"string","minLength":1,"maxLength":100},"photo":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]}},"required":["font"]}}]},"focalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]},"email":{"type":"string","format":"email","maxLength":254},"phone":{"type":"string","maxLength":64},"position":{"type":"string","minLength":1,"maxLength":120}},"required":["id","firstName","lastName","photo","focalPoint"]}}},"required":["id","afterSectionId","title","founders","members"]},{"type":"null"}]}},"required":["schemaVersion","releaseId","pageKey","locale","section"]},"InstagramStripResolvedPlacement":{"$ref":"#/$defs/InstagramStripResolvedPlacement/$defs/InstagramStripResolvedPlacement","$defs":{"InstagramStripResolvedPlacement":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"afterSectionId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]},"side":{"type":"string","enum":["beforeTeam","afterTeam"]},"order":{"type":"integer","minimum":0}},"required":["id","afterSectionId","side","order"]}}},"InstagramStripResolvedTeamPlacement":{"$ref":"#/$defs/InstagramStripResolvedTeamPlacement/$defs/InstagramStripResolvedTeamPlacement","$defs":{"InstagramStripResolvedTeamPlacement":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"afterSectionId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["id","afterSectionId"]}}},"HomePublicCore":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"scope":{"const":"public"},"siteId":{"type":"string","format":"uuid"},"dataNamespace":{"type":"string","minLength":1,"maxLength":160},"locale":{"type":"string","minLength":2,"maxLength":35,"pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},"releaseId":{"type":"string","format":"uuid"},"fenceDigest":{"type":"string","pattern":"^[0-9a-f]{64}$"},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"profileId":{"type":"string","minLength":1,"maxLength":160},"manifestFingerprint":{"type":"string","pattern":"^[0-9a-f]{64}$"},"mode":{"enum":["prepared","fresh"]},"presentation":{"$ref":"#/$defs/HomePresentationPublic"},"siteContent":{"$ref":"#/$defs/RuntimeContent"},"navigation":{"oneOf":[{"$ref":"#/$defs/NavigationPublicProjection"},{"$ref":"#/$defs/NavigationModulesPublicProjection"}]},"team":{"$ref":"#/$defs/HomeTeamState"},"instagram":{"$ref":"#/$defs/HomeInstagramPlacementState"}},"required":["schemaVersion","scope","siteId","dataNamespace","locale","releaseId","fenceDigest","catalogueId","profileId","manifestFingerprint","mode","presentation","siteContent","navigation","team","instagram"]},"HomeTeamState":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"state":{"const":"disabled"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"unavailable"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"ready"},"projection":{"$ref":"#/$defs/OurTeamPublicProjection"}},"required":["state","projection"]}]},"HomeInstagramPlacementState":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"state":{"const":"disabled"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"unavailable"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"available"},"placements":{"type":"array","maxItems":30,"items":{"$ref":"#/$defs/InstagramStripResolvedPlacement"}},"resolvedTeamPlacement":{"anyOf":[{"$ref":"#/$defs/InstagramStripResolvedTeamPlacement"},{"type":"null"}]}},"required":["state","placements","resolvedTeamPlacement"]}]}}};
const schema32 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"scope":{"const":"public"},"siteId":{"type":"string","format":"uuid"},"dataNamespace":{"type":"string","minLength":1,"maxLength":160},"locale":{"type":"string","minLength":2,"maxLength":35,"pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},"releaseId":{"type":"string","format":"uuid"},"fenceDigest":{"type":"string","pattern":"^[0-9a-f]{64}$"},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"profileId":{"type":"string","minLength":1,"maxLength":160},"manifestFingerprint":{"type":"string","pattern":"^[0-9a-f]{64}$"},"mode":{"enum":["prepared","fresh"]},"presentation":{"$ref":"#/$defs/HomePresentationPublic"},"siteContent":{"$ref":"#/$defs/RuntimeContent"},"navigation":{"oneOf":[{"$ref":"#/$defs/NavigationPublicProjection"},{"$ref":"#/$defs/NavigationModulesPublicProjection"}]},"team":{"$ref":"#/$defs/HomeTeamState"},"instagram":{"$ref":"#/$defs/HomeInstagramPlacementState"}},"required":["schemaVersion","scope","siteId","dataNamespace","locale","releaseId","fenceDigest","catalogueId","profileId","manifestFingerprint","mode","presentation","siteContent","navigation","team","instagram"]};
const schema100 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"type":"integer","const":1},"scope":{"type":"string","const":"public"},"revision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$","maxLength":19},"releaseId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"items":{"type":"array","minItems":0,"maxItems":7,"items":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"news"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?news$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"artworks"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?artworks$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"exhibitions"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?exhibitions$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"publications"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?publications$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"expertise"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?expertise$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"contact"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?contact$"}},"required":["pageKey","href"]},{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","const":"galerist"},"href":{"type":"string","maxLength":2048,"pattern":"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?[^/\\\\?#\\s]+$"},"name":{"type":"string","minLength":1,"maxLength":120}},"required":["pageKey","href","name"]}]},"allOf":[{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"galerist"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"news"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"artworks"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"exhibitions"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"publications"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"expertise"}},"required":["pageKey"]},"minContains":0,"maxContains":1},{"type":"array","contains":{"type":"object","properties":{"pageKey":{"const":"contact"}},"required":["pageKey"]},"minContains":0,"maxContains":1}]}},"required":["schemaVersion","scope","revision","releaseId","locale","items"]};
const schema101 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":2},"scope":{"const":"public"},"revision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"releaseId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"items":{"type":"array","maxItems":8,"items":{"type":"object","additionalProperties":false,"properties":{"pageKey":{"type":"string","enum":["galerist","news","artworks","exhibitions","publications","expertise","contact","masterpieces"]},"href":{"type":"string","minLength":1,"maxLength":2048},"name":{"type":"string","minLength":1,"maxLength":240}},"required":["pageKey","href"]}}},"required":["schemaVersion","scope","revision","releaseId","locale","items"]};
const func1 = Object.prototype.hasOwnProperty;
const func2 = dependency0.default;
const formats0 = /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const pattern4 = new RegExp("^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$", "u");
const pattern5 = new RegExp("^[0-9a-f]{64}$", "u");
const pattern71 = new RegExp("^[1-9][0-9]{0,18}$", "u");
const pattern81 = new RegExp("^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?news$", "u");
const pattern82 = new RegExp("^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?artworks$", "u");
const pattern83 = new RegExp("^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?exhibitions$", "u");
const pattern84 = new RegExp("^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?publications$", "u");
const pattern85 = new RegExp("^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?expertise$", "u");
const pattern86 = new RegExp("^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?contact$", "u");
const pattern87 = new RegExp("^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?[^/\\\\?#\\s]+$", "u");
const schema33 = {"type":"object","additionalProperties":false,"properties":{"releaseId":{"type":"string","format":"uuid"},"schemaVersion":{"const":1},"profileId":{"type":"string","maxLength":64},"manifestFingerprint":{"type":"string","pattern":"^[0-9a-f]{64}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"},"theme":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTheme"},"fontFiles":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},"maxItems":216},"sections":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationSection"},"maxItems":30},"galeristNavigation":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation"},{"type":"null"}]},"pageIdentity":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity"},"footer":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolved"},{"type":"null"}]},"metaDescription":{"type":"string","minLength":1,"maxLength":320},"loader":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}],"description":"Only returned when X-Presentation-Animated-Webp: 1 is requested. The historical response is preserved otherwise."},"metaTitle":{"type":"string","minLength":1,"maxLength":160},"artworkAddresses":{"$ref":"#/$defs/HomeAddressSet"}},"required":["releaseId","schemaVersion","profileId","manifestFingerprint","locale","pageKey","theme","fontFiles","sections","artworkAddresses"],"$defs":{"PresentationPageKey":{"type":"string","enum":["home","news","artworks","exhibitions","publications","expertise","contact","artworkDetail","galerist"]},"PresentationTheme":{"type":"object","additionalProperties":false,"properties":{"colors":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationColors"},"typography":{"type":"object","additionalProperties":false,"properties":{"h1":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"h2":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"h3":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"body":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"caption":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"navigation":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"button":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"}},"required":["h1","h2","h3","body","caption","navigation","button"]},"fonts":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily"},"maxItems":12},"loaderImageId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["colors","typography","fonts"]},"PresentationColors":{"type":"object","additionalProperties":false,"properties":{"background":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"surface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"text":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"disabledText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"accent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onAccent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"link":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"linkHover":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"border":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"focus":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"selection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSelection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"error":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onError":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"success":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSuccess":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"warning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onWarning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"}},"required":["background","surface","mutedSurface","inverseSurface","text","mutedText","inverseText","disabledText","accent","onAccent","link","linkHover","border","focus","selection","onSelection","error","onError","success","onSuccess","warning","onWarning"]},"PresentationTypographyRole":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","pattern":"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]},"minSizeRem":{"type":"number","minimum":0.625,"maximum":6},"maxSizeRem":{"type":"number","minimum":0.625,"maximum":6},"lineHeight":{"type":"number","minimum":1,"maximum":2.5},"letterSpacingEm":{"type":"number","minimum":-0.05,"maximum":0.3}},"required":["familyId","weight","style","minSizeRem","maxSizeRem","lineHeight","letterSpacingEm"]},"PresentationFontFamily":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"faces":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"}},"required":["assetId"]},"maxItems":18}},"required":["id","label","faces"]},"PresentationPublicAsset":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor"},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor"}},"required":["font"]}}]},"PresentationFontDescriptor":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"ResolvedPresentationSection":{"oneOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationHeroMediaSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationTextSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationTextImageSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkSelectionSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationEditorialCardsSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationImageGallerySection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationContactSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkCatalogSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArticleSelectionSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormImageSection"}]},"ResolvedPresentationHeroMediaSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"heroMedia"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["immersive","centered"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"poster":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"video":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"mobileVideo":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"overlay":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationLink":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"page"},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"},"artworkId":{"type":"string","format":"uuid"},"href":{"type":"string","pattern":"^/(?!/)","maxLength":2048}},"required":["kind","pageKey"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"external"},"url":{"type":"string","format":"uri","pattern":"^https://","maxLength":2048}},"required":["kind","url"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"email"},"value":{"type":"string","format":"email","maxLength":254}},"required":["kind","value"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"phone"},"value":{"type":"string","pattern":"^\\+?[0-9 ()-]{3,32}$"}},"required":["kind","value"]}]},"PresentationFocalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]},"ResolvedPresentationTextSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"text"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard","narrow"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationTextImageSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"textImage"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["imageLeft","imageRight"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArtworkSelectionSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkSelection"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","strip"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"artworks":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PublicArtwork"},"maxItems":12},"imageFit":{"type":"string","enum":["cover","contain"]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"PublicArtwork":{"type":"object","additionalProperties":false,"required":["id","title","artist","year","medium","dimensions","media"],"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":["string","null"]},"artist":{"type":["string","null"]},"year":{"type":["string","null"]},"medium":{"type":["string","null"]},"dimensions":{"type":["string","null"]},"media":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PublicMedia"}}},"example":{"id":"11111111-1111-4111-8111-111111111111","title":"Étude 01","artist":"Artiste de démonstration","year":"2026","medium":"Encre sur papier","dimensions":"30 × 40 cm","media":[{"id":"22222222-2222-4222-8222-222222222222","alt":"Étude abstraite de démonstration","width":800,"height":600,"path":"/v1/public/media/22222222-2222-4222-8222-222222222222"}]}},"PublicMedia":{"type":"object","additionalProperties":false,"required":["id","alt","width","height","path"],"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":["string","null"]},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"path":{"type":"string","pattern":"^/v1/public/media/"}}},"ResolvedPresentationEditorialCardsSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"editorialCards"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","list"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"items":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"heading":{"type":"string","maxLength":120},"excerpt":{"type":"string","maxLength":500},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["id"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationImageGallerySection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"imageGallery"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","strip"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"items":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["id"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationContactSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"contact"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["compact","split"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"links":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"}},"required":["id","label","destination"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArtworkCatalogSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkCatalog"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid"]},"props":{"type":"object","additionalProperties":false,"properties":{"columns":{"type":"integer","minimum":2,"maximum":4},"emptyMessage":{"type":"string","maxLength":5000},"emptyLinkLabel":{"type":"string","maxLength":80},"emptyLink":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArtworkDetailsSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkDetails"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard"]},"props":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationArticleSelectionSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"articleSelection"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","compact"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"articles":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialArticleCard"},"maxItems":12}},"required":["articles"]}},"required":["id","type","schemaVersion","variant","props"]},"EditorialArticleCard":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","maxLength":36,"format":"uuid"},"kind":{"type":"string","enum":["publication","news","exhibition"]},"canonicalPath":{"type":"string","maxLength":2048,"pattern":"^/(?!/)"},"title":{"type":"string","maxLength":240,"minLength":1},"summary":{"anyOf":[{"type":"string","maxLength":2000},{"type":"null"}]},"editorialDate":{"type":"string","maxLength":10,"format":"date"},"cover":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"srcPath":{"type":"string","maxLength":2048,"pattern":"^/(?!/)"},"alt":{"type":"string","maxLength":4000},"image":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata"},"focalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]}},"required":["srcPath","alt"]},{"type":"null"}]},"authors":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard"},"maxItems":10,"minItems":0},"exhibitionPeriod":{"type":"object","additionalProperties":false,"required":["startsOn","endsOn"],"properties":{"startsOn":{"type":"string","format":"date","pattern":"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"},"endsOn":{"type":"string","format":"date","pattern":"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"}}}},"required":["id","kind","canonicalPath","title","summary","editorialDate","cover","authors"],"allOf":[{"if":{"properties":{"kind":{"const":"exhibition"}},"required":["kind"],"type":"object"},"then":{"required":["exhibitionPeriod"],"properties":{"exhibitionPeriod":{}},"type":"object"},"else":{"not":{"required":["exhibitionPeriod"],"properties":{"exhibitionPeriod":{}},"type":"object"},"type":"object"}}]},"EditorialImageMetadata":{"type":"object","additionalProperties":false,"description":"Immutable physical source facts for native SSR src/srcset. No storage key or signed delivery URL.","required":["sourceVersion","width","height","mimeType"],"properties":{"sourceVersion":{"type":"string","maxLength":128,"pattern":"^[A-Za-z0-9._-]+$"},"width":{"type":"integer","minimum":1,"maximum":100000},"height":{"type":"integer","minimum":1,"maximum":100000},"mimeType":{"type":"string","enum":["image/webp","image/jpeg","image/png","image/gif","image/svg+xml"]},"byteSize":{"type":"integer","minimum":1}}},"EditorialAuthorCard":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","maxLength":36,"format":"uuid"},"name":{"type":"string","maxLength":240,"minLength":1},"hasProfile":{"type":"boolean"}},"required":["id","name","hasProfile"]},"ResolvedPresentationFormSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"form"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["default"]},"props":{"type":"object","additionalProperties":false,"properties":{"formId":{"type":"string","format":"uuid"},"hideTitle":{"type":"boolean","description":"Hide the form heading at this placement only; omitted means visible."}},"required":["formId"]}},"required":["id","type","schemaVersion","variant","props"]},"ResolvedPresentationFormImageSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"formImage"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["default"]},"props":{"type":"object","additionalProperties":false,"properties":{"formId":{"type":"string","format":"uuid"},"alt":{"type":"string","maxLength":500},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageSide":{"type":"string","enum":["left","right"]},"hideTitle":{"type":"boolean","description":"Hide the form heading at this placement only; omitted means visible."},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["formId","imageSide"]}},"required":["id","type","schemaVersion","variant","props"]},"PresentationGaleristNavigation":{"type":"object","additionalProperties":false,"properties":{"pageKey":{"const":"galerist"},"name":{"type":"string","maxLength":120},"href":{"type":"string","maxLength":2048},"alternatePaths":{"type":"object","additionalProperties":{"type":"string","maxLength":2048}}},"required":["pageKey","name","href","alternatePaths"]},"PresentationGaleristIdentity":{"type":"object","additionalProperties":false,"properties":{"pageKey":{"const":"galerist"},"name":{"type":"string","maxLength":120},"canonicalPath":{"type":"string","maxLength":2048},"alternatePaths":{"type":"object","additionalProperties":{"type":"string","maxLength":2048}}},"required":["pageKey","name","canonicalPath","alternatePaths"]},"PresentationFooterResolved":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"scope":{"enum":["public","preview"]},"locale":{"type":"string","minLength":2,"maxLength":35},"services":{"type":"array","maxItems":3,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedService"}},"groups":{"type":"array","maxItems":4,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedGroup"}},"socialLinks":{"type":"array","maxItems":8,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedLink"}},"showLanguageSelector":{"type":"boolean"},"showDescription":{"type":"boolean"},"address":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichText"},{"type":"null"}]},"credit":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichText"},{"type":"null"}],"description":"Optional footer credit. Localized rich text in the draft, resolved to the requested locale in public and preview snapshots. Empty or absent content is hidden; there is no brand default."},"location":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationResolved"}},"required":["schemaVersion","scope","locale","services","groups","socialLinks","showLanguageSelector","showDescription"]},"PresentationFooterResolvedService":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":"string","minLength":1,"maxLength":160},"description":{"anyOf":[{"type":"string","maxLength":600},{"type":"null"}]},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterDestination"}},"required":["id","title","description","destination"]},"PresentationFooterDestination":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"page"},"href":{"type":"string","format":"uri-reference","pattern":"^/(?!/)","maxLength":4096},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"}},"required":["kind","href","pageKey"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"external"},"href":{"type":"string","format":"uri-reference","pattern":"^https://","maxLength":2048}},"required":["kind","href"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"email"},"href":{"type":"string","format":"uri-reference","pattern":"^mailto:","maxLength":270}},"required":["kind","href"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"phone"},"href":{"type":"string","format":"uri-reference","pattern":"^tel:","maxLength":64}},"required":["kind","href"]}]},"PresentationFooterResolvedGroup":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":"string","minLength":1,"maxLength":160},"links":{"type":"array","minItems":1,"maxItems":12,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedLink"}}},"required":["id","title","links"]},"PresentationFooterResolvedLink":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","minLength":1,"maxLength":600},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterDestination"}},"required":["id","label","destination"]},"PresentationFooterRichText":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type","content"]},"PresentationFooterRichNode":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"PresentationFooterRichMark":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]},"PresentationFooterLocationResolved":{"type":"object","additionalProperties":false,"required":["contractVersion","addressLines","query","precision","showMap","confirmed"],"properties":{"contractVersion":{"const":1},"addressLines":{"type":"array","minItems":1,"maxItems":5,"items":{"type":"string","minLength":1,"maxLength":200}},"query":{"type":"string","maxLength":810},"precision":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision"},{"type":"null"}]},"showMap":{"type":"boolean"},"confirmed":{"type":"boolean"}}},"PresentationFooterLocationPrecision":{"type":"object","additionalProperties":false,"required":["latitude","longitude"],"properties":{"latitude":{"type":"number","minimum":-90,"maximum":90},"longitude":{"type":"number","minimum":-180,"maximum":180}}}}};
const schema34 = {"type":"string","enum":["home","news","artworks","exhibitions","publications","expertise","contact","artworkDetail","galerist"]};
const schema73 = {"type":"object","additionalProperties":false,"properties":{"pageKey":{"const":"galerist"},"name":{"type":"string","maxLength":120},"href":{"type":"string","maxLength":2048},"alternatePaths":{"type":"object","additionalProperties":{"type":"string","maxLength":2048}}},"required":["pageKey","name","href","alternatePaths"]};
const schema74 = {"type":"object","additionalProperties":false,"properties":{"pageKey":{"const":"galerist"},"name":{"type":"string","maxLength":120},"canonicalPath":{"type":"string","maxLength":2048},"alternatePaths":{"type":"object","additionalProperties":{"type":"string","maxLength":2048}}},"required":["pageKey","name","canonicalPath","alternatePaths"]};
const schema35 = {"type":"object","additionalProperties":false,"properties":{"colors":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationColors"},"typography":{"type":"object","additionalProperties":false,"properties":{"h1":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"h2":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"h3":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"body":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"caption":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"navigation":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"},"button":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole"}},"required":["h1","h2","h3","body","caption","navigation","button"]},"fonts":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily"},"maxItems":12},"loaderImageId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["colors","typography","fonts"]};
const schema36 = {"type":"object","additionalProperties":false,"properties":{"background":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"surface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"text":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"disabledText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"accent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onAccent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"link":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"linkHover":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"border":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"focus":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"selection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSelection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"error":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onError":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"success":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSuccess":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"warning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onWarning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"}},"required":["background","surface","mutedSurface","inverseSurface","text","mutedText","inverseText","disabledText","accent","onAccent","link","linkHover","border","focus","selection","onSelection","error","onError","success","onSuccess","warning","onWarning"]};
const schema37 = {"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","pattern":"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]},"minSizeRem":{"type":"number","minimum":0.625,"maximum":6},"maxSizeRem":{"type":"number","minimum":0.625,"maximum":6},"lineHeight":{"type":"number","minimum":1,"maximum":2.5},"letterSpacingEm":{"type":"number","minimum":-0.05,"maximum":0.3}},"required":["familyId","weight","style","minSizeRem","maxSizeRem","lineHeight","letterSpacingEm"]};
const schema44 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"faces":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"}},"required":["assetId"]},"maxItems":18}},"required":["id","label","faces"]};
const pattern9 = new RegExp("^#[0-9a-fA-F]{6}$", "u");
const pattern31 = new RegExp("^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$", "u");

function validate23(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate23.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((data.colors === undefined) && (missing0 = "colors")) || ((data.typography === undefined) && (missing0 = "typography"))) || ((data.fonts === undefined) && (missing0 = "fonts"))){
validate23.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((((key0 === "colors") || (key0 === "typography")) || (key0 === "fonts")) || (key0 === "loaderImageId"))){
validate23.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.colors !== undefined){
let data0 = data.colors;
const _errs2 = errors;
const _errs3 = errors;
if(errors === _errs3){
if(data0 && typeof data0 == "object" && !Array.isArray(data0)){
let missing1;
if(((((((((((((((((((((((data0.background === undefined) && (missing1 = "background")) || ((data0.surface === undefined) && (missing1 = "surface"))) || ((data0.mutedSurface === undefined) && (missing1 = "mutedSurface"))) || ((data0.inverseSurface === undefined) && (missing1 = "inverseSurface"))) || ((data0.text === undefined) && (missing1 = "text"))) || ((data0.mutedText === undefined) && (missing1 = "mutedText"))) || ((data0.inverseText === undefined) && (missing1 = "inverseText"))) || ((data0.disabledText === undefined) && (missing1 = "disabledText"))) || ((data0.accent === undefined) && (missing1 = "accent"))) || ((data0.onAccent === undefined) && (missing1 = "onAccent"))) || ((data0.link === undefined) && (missing1 = "link"))) || ((data0.linkHover === undefined) && (missing1 = "linkHover"))) || ((data0.border === undefined) && (missing1 = "border"))) || ((data0.focus === undefined) && (missing1 = "focus"))) || ((data0.selection === undefined) && (missing1 = "selection"))) || ((data0.onSelection === undefined) && (missing1 = "onSelection"))) || ((data0.error === undefined) && (missing1 = "error"))) || ((data0.onError === undefined) && (missing1 = "onError"))) || ((data0.success === undefined) && (missing1 = "success"))) || ((data0.onSuccess === undefined) && (missing1 = "onSuccess"))) || ((data0.warning === undefined) && (missing1 = "warning"))) || ((data0.onWarning === undefined) && (missing1 = "onWarning"))){
validate23.errors = [{instancePath:instancePath+"/colors",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs5 = errors;
for(const key1 in data0){
if(!(func1.call(schema36.properties, key1))){
validate23.errors = [{instancePath:instancePath+"/colors",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs5 === errors){
if(data0.background !== undefined){
let data1 = data0.background;
const _errs6 = errors;
if(errors === _errs6){
if(typeof data1 === "string"){
if(!pattern9.test(data1)){
validate23.errors = [{instancePath:instancePath+"/colors/background",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/background/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/background",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/background/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs6 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.surface !== undefined){
let data2 = data0.surface;
const _errs8 = errors;
if(errors === _errs8){
if(typeof data2 === "string"){
if(!pattern9.test(data2)){
validate23.errors = [{instancePath:instancePath+"/colors/surface",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/surface/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/surface",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/surface/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs8 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.mutedSurface !== undefined){
let data3 = data0.mutedSurface;
const _errs10 = errors;
if(errors === _errs10){
if(typeof data3 === "string"){
if(!pattern9.test(data3)){
validate23.errors = [{instancePath:instancePath+"/colors/mutedSurface",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/mutedSurface/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/mutedSurface",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/mutedSurface/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs10 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.inverseSurface !== undefined){
let data4 = data0.inverseSurface;
const _errs12 = errors;
if(errors === _errs12){
if(typeof data4 === "string"){
if(!pattern9.test(data4)){
validate23.errors = [{instancePath:instancePath+"/colors/inverseSurface",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/inverseSurface/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/inverseSurface",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/inverseSurface/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs12 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.text !== undefined){
let data5 = data0.text;
const _errs14 = errors;
if(errors === _errs14){
if(typeof data5 === "string"){
if(!pattern9.test(data5)){
validate23.errors = [{instancePath:instancePath+"/colors/text",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/text/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/text",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/text/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs14 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.mutedText !== undefined){
let data6 = data0.mutedText;
const _errs16 = errors;
if(errors === _errs16){
if(typeof data6 === "string"){
if(!pattern9.test(data6)){
validate23.errors = [{instancePath:instancePath+"/colors/mutedText",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/mutedText/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/mutedText",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/mutedText/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs16 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.inverseText !== undefined){
let data7 = data0.inverseText;
const _errs18 = errors;
if(errors === _errs18){
if(typeof data7 === "string"){
if(!pattern9.test(data7)){
validate23.errors = [{instancePath:instancePath+"/colors/inverseText",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/inverseText/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/inverseText",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/inverseText/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs18 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.disabledText !== undefined){
let data8 = data0.disabledText;
const _errs20 = errors;
if(errors === _errs20){
if(typeof data8 === "string"){
if(!pattern9.test(data8)){
validate23.errors = [{instancePath:instancePath+"/colors/disabledText",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/disabledText/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/disabledText",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/disabledText/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs20 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.accent !== undefined){
let data9 = data0.accent;
const _errs22 = errors;
if(errors === _errs22){
if(typeof data9 === "string"){
if(!pattern9.test(data9)){
validate23.errors = [{instancePath:instancePath+"/colors/accent",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/accent/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/accent",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/accent/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs22 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.onAccent !== undefined){
let data10 = data0.onAccent;
const _errs24 = errors;
if(errors === _errs24){
if(typeof data10 === "string"){
if(!pattern9.test(data10)){
validate23.errors = [{instancePath:instancePath+"/colors/onAccent",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onAccent/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/onAccent",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onAccent/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs24 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.link !== undefined){
let data11 = data0.link;
const _errs26 = errors;
if(errors === _errs26){
if(typeof data11 === "string"){
if(!pattern9.test(data11)){
validate23.errors = [{instancePath:instancePath+"/colors/link",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/link/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/link",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/link/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs26 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.linkHover !== undefined){
let data12 = data0.linkHover;
const _errs28 = errors;
if(errors === _errs28){
if(typeof data12 === "string"){
if(!pattern9.test(data12)){
validate23.errors = [{instancePath:instancePath+"/colors/linkHover",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/linkHover/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/linkHover",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/linkHover/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs28 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.border !== undefined){
let data13 = data0.border;
const _errs30 = errors;
if(errors === _errs30){
if(typeof data13 === "string"){
if(!pattern9.test(data13)){
validate23.errors = [{instancePath:instancePath+"/colors/border",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/border/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/border",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/border/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs30 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.focus !== undefined){
let data14 = data0.focus;
const _errs32 = errors;
if(errors === _errs32){
if(typeof data14 === "string"){
if(!pattern9.test(data14)){
validate23.errors = [{instancePath:instancePath+"/colors/focus",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/focus/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/focus",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/focus/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs32 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.selection !== undefined){
let data15 = data0.selection;
const _errs34 = errors;
if(errors === _errs34){
if(typeof data15 === "string"){
if(!pattern9.test(data15)){
validate23.errors = [{instancePath:instancePath+"/colors/selection",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/selection/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/selection",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/selection/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs34 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.onSelection !== undefined){
let data16 = data0.onSelection;
const _errs36 = errors;
if(errors === _errs36){
if(typeof data16 === "string"){
if(!pattern9.test(data16)){
validate23.errors = [{instancePath:instancePath+"/colors/onSelection",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onSelection/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/onSelection",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onSelection/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs36 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.error !== undefined){
let data17 = data0.error;
const _errs38 = errors;
if(errors === _errs38){
if(typeof data17 === "string"){
if(!pattern9.test(data17)){
validate23.errors = [{instancePath:instancePath+"/colors/error",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/error/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/error",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/error/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs38 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.onError !== undefined){
let data18 = data0.onError;
const _errs40 = errors;
if(errors === _errs40){
if(typeof data18 === "string"){
if(!pattern9.test(data18)){
validate23.errors = [{instancePath:instancePath+"/colors/onError",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onError/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/onError",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onError/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs40 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.success !== undefined){
let data19 = data0.success;
const _errs42 = errors;
if(errors === _errs42){
if(typeof data19 === "string"){
if(!pattern9.test(data19)){
validate23.errors = [{instancePath:instancePath+"/colors/success",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/success/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/success",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/success/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs42 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.onSuccess !== undefined){
let data20 = data0.onSuccess;
const _errs44 = errors;
if(errors === _errs44){
if(typeof data20 === "string"){
if(!pattern9.test(data20)){
validate23.errors = [{instancePath:instancePath+"/colors/onSuccess",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onSuccess/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/onSuccess",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onSuccess/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs44 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.warning !== undefined){
let data21 = data0.warning;
const _errs46 = errors;
if(errors === _errs46){
if(typeof data21 === "string"){
if(!pattern9.test(data21)){
validate23.errors = [{instancePath:instancePath+"/colors/warning",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/warning/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/warning",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/warning/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs46 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.onWarning !== undefined){
let data22 = data0.onWarning;
const _errs48 = errors;
if(errors === _errs48){
if(typeof data22 === "string"){
if(!pattern9.test(data22)){
validate23.errors = [{instancePath:instancePath+"/colors/onWarning",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onWarning/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors/onWarning",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/properties/onWarning/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs48 === errors;
}
else {
var valid2 = true;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/colors",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationColors/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.typography !== undefined){
let data23 = data.typography;
const _errs50 = errors;
if(errors === _errs50){
if(data23 && typeof data23 == "object" && !Array.isArray(data23)){
let missing2;
if((((((((data23.h1 === undefined) && (missing2 = "h1")) || ((data23.h2 === undefined) && (missing2 = "h2"))) || ((data23.h3 === undefined) && (missing2 = "h3"))) || ((data23.body === undefined) && (missing2 = "body"))) || ((data23.caption === undefined) && (missing2 = "caption"))) || ((data23.navigation === undefined) && (missing2 = "navigation"))) || ((data23.button === undefined) && (missing2 = "button"))){
validate23.errors = [{instancePath:instancePath+"/typography",schemaPath:"#/properties/typography/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs52 = errors;
for(const key2 in data23){
if(!(((((((key2 === "h1") || (key2 === "h2")) || (key2 === "h3")) || (key2 === "body")) || (key2 === "caption")) || (key2 === "navigation")) || (key2 === "button"))){
validate23.errors = [{instancePath:instancePath+"/typography",schemaPath:"#/properties/typography/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs52 === errors){
if(data23.h1 !== undefined){
let data24 = data23.h1;
const _errs53 = errors;
const _errs54 = errors;
if(errors === _errs54){
if(data24 && typeof data24 == "object" && !Array.isArray(data24)){
let missing3;
if((((((((data24.familyId === undefined) && (missing3 = "familyId")) || ((data24.weight === undefined) && (missing3 = "weight"))) || ((data24.style === undefined) && (missing3 = "style"))) || ((data24.minSizeRem === undefined) && (missing3 = "minSizeRem"))) || ((data24.maxSizeRem === undefined) && (missing3 = "maxSizeRem"))) || ((data24.lineHeight === undefined) && (missing3 = "lineHeight"))) || ((data24.letterSpacingEm === undefined) && (missing3 = "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/h1",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"}];
return false;
}
else {
const _errs56 = errors;
for(const key3 in data24){
if(!(((((((key3 === "familyId") || (key3 === "weight")) || (key3 === "style")) || (key3 === "minSizeRem")) || (key3 === "maxSizeRem")) || (key3 === "lineHeight")) || (key3 === "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/h1",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs56 === errors){
if(data24.familyId !== undefined){
let data25 = data24.familyId;
const _errs57 = errors;
if(errors === _errs57){
if(typeof data25 === "string"){
if(!pattern31.test(data25)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h1/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid5 = _errs57 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data24.weight !== undefined){
let data26 = data24.weight;
const _errs59 = errors;
if(!(((typeof data26 == "number") && (!(data26 % 1) && !isNaN(data26))) && (isFinite(data26)))){
validate23.errors = [{instancePath:instancePath+"/typography/h1/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data26 === 100) || (data26 === 200)) || (data26 === 300)) || (data26 === 400)) || (data26 === 500)) || (data26 === 600)) || (data26 === 700)) || (data26 === 800)) || (data26 === 900))){
validate23.errors = [{instancePath:instancePath+"/typography/h1/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema37.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid5 = _errs59 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data24.style !== undefined){
let data27 = data24.style;
const _errs61 = errors;
if(typeof data27 !== "string"){
validate23.errors = [{instancePath:instancePath+"/typography/h1/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data27 === "normal") || (data27 === "italic"))){
validate23.errors = [{instancePath:instancePath+"/typography/h1/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema37.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid5 = _errs61 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data24.minSizeRem !== undefined){
let data28 = data24.minSizeRem;
const _errs63 = errors;
if(errors === _errs63){
if((typeof data28 == "number") && (isFinite(data28))){
if(data28 > 6 || isNaN(data28)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data28 < 0.625 || isNaN(data28)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h1/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs63 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data24.maxSizeRem !== undefined){
let data29 = data24.maxSizeRem;
const _errs65 = errors;
if(errors === _errs65){
if((typeof data29 == "number") && (isFinite(data29))){
if(data29 > 6 || isNaN(data29)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data29 < 0.625 || isNaN(data29)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h1/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs65 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data24.lineHeight !== undefined){
let data30 = data24.lineHeight;
const _errs67 = errors;
if(errors === _errs67){
if((typeof data30 == "number") && (isFinite(data30))){
if(data30 > 2.5 || isNaN(data30)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data30 < 1 || isNaN(data30)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h1/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs67 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data24.letterSpacingEm !== undefined){
let data31 = data24.letterSpacingEm;
const _errs69 = errors;
if(errors === _errs69){
if((typeof data31 == "number") && (isFinite(data31))){
if(data31 > 0.3 || isNaN(data31)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data31 < -0.05 || isNaN(data31)){
validate23.errors = [{instancePath:instancePath+"/typography/h1/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h1/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs69 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h1",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs53 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data23.h2 !== undefined){
let data32 = data23.h2;
const _errs71 = errors;
const _errs72 = errors;
if(errors === _errs72){
if(data32 && typeof data32 == "object" && !Array.isArray(data32)){
let missing4;
if((((((((data32.familyId === undefined) && (missing4 = "familyId")) || ((data32.weight === undefined) && (missing4 = "weight"))) || ((data32.style === undefined) && (missing4 = "style"))) || ((data32.minSizeRem === undefined) && (missing4 = "minSizeRem"))) || ((data32.maxSizeRem === undefined) && (missing4 = "maxSizeRem"))) || ((data32.lineHeight === undefined) && (missing4 = "lineHeight"))) || ((data32.letterSpacingEm === undefined) && (missing4 = "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/h2",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"}];
return false;
}
else {
const _errs74 = errors;
for(const key4 in data32){
if(!(((((((key4 === "familyId") || (key4 === "weight")) || (key4 === "style")) || (key4 === "minSizeRem")) || (key4 === "maxSizeRem")) || (key4 === "lineHeight")) || (key4 === "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/h2",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs74 === errors){
if(data32.familyId !== undefined){
let data33 = data32.familyId;
const _errs75 = errors;
if(errors === _errs75){
if(typeof data33 === "string"){
if(!pattern31.test(data33)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h2/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid7 = _errs75 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data32.weight !== undefined){
let data34 = data32.weight;
const _errs77 = errors;
if(!(((typeof data34 == "number") && (!(data34 % 1) && !isNaN(data34))) && (isFinite(data34)))){
validate23.errors = [{instancePath:instancePath+"/typography/h2/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data34 === 100) || (data34 === 200)) || (data34 === 300)) || (data34 === 400)) || (data34 === 500)) || (data34 === 600)) || (data34 === 700)) || (data34 === 800)) || (data34 === 900))){
validate23.errors = [{instancePath:instancePath+"/typography/h2/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema37.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid7 = _errs77 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data32.style !== undefined){
let data35 = data32.style;
const _errs79 = errors;
if(typeof data35 !== "string"){
validate23.errors = [{instancePath:instancePath+"/typography/h2/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data35 === "normal") || (data35 === "italic"))){
validate23.errors = [{instancePath:instancePath+"/typography/h2/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema37.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid7 = _errs79 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data32.minSizeRem !== undefined){
let data36 = data32.minSizeRem;
const _errs81 = errors;
if(errors === _errs81){
if((typeof data36 == "number") && (isFinite(data36))){
if(data36 > 6 || isNaN(data36)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data36 < 0.625 || isNaN(data36)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h2/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid7 = _errs81 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data32.maxSizeRem !== undefined){
let data37 = data32.maxSizeRem;
const _errs83 = errors;
if(errors === _errs83){
if((typeof data37 == "number") && (isFinite(data37))){
if(data37 > 6 || isNaN(data37)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data37 < 0.625 || isNaN(data37)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h2/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid7 = _errs83 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data32.lineHeight !== undefined){
let data38 = data32.lineHeight;
const _errs85 = errors;
if(errors === _errs85){
if((typeof data38 == "number") && (isFinite(data38))){
if(data38 > 2.5 || isNaN(data38)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data38 < 1 || isNaN(data38)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h2/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid7 = _errs85 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data32.letterSpacingEm !== undefined){
let data39 = data32.letterSpacingEm;
const _errs87 = errors;
if(errors === _errs87){
if((typeof data39 == "number") && (isFinite(data39))){
if(data39 > 0.3 || isNaN(data39)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data39 < -0.05 || isNaN(data39)){
validate23.errors = [{instancePath:instancePath+"/typography/h2/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h2/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid7 = _errs87 === errors;
}
else {
var valid7 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h2",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs71 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data23.h3 !== undefined){
let data40 = data23.h3;
const _errs89 = errors;
const _errs90 = errors;
if(errors === _errs90){
if(data40 && typeof data40 == "object" && !Array.isArray(data40)){
let missing5;
if((((((((data40.familyId === undefined) && (missing5 = "familyId")) || ((data40.weight === undefined) && (missing5 = "weight"))) || ((data40.style === undefined) && (missing5 = "style"))) || ((data40.minSizeRem === undefined) && (missing5 = "minSizeRem"))) || ((data40.maxSizeRem === undefined) && (missing5 = "maxSizeRem"))) || ((data40.lineHeight === undefined) && (missing5 = "lineHeight"))) || ((data40.letterSpacingEm === undefined) && (missing5 = "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/h3",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"}];
return false;
}
else {
const _errs92 = errors;
for(const key5 in data40){
if(!(((((((key5 === "familyId") || (key5 === "weight")) || (key5 === "style")) || (key5 === "minSizeRem")) || (key5 === "maxSizeRem")) || (key5 === "lineHeight")) || (key5 === "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/h3",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs92 === errors){
if(data40.familyId !== undefined){
let data41 = data40.familyId;
const _errs93 = errors;
if(errors === _errs93){
if(typeof data41 === "string"){
if(!pattern31.test(data41)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h3/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid9 = _errs93 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data40.weight !== undefined){
let data42 = data40.weight;
const _errs95 = errors;
if(!(((typeof data42 == "number") && (!(data42 % 1) && !isNaN(data42))) && (isFinite(data42)))){
validate23.errors = [{instancePath:instancePath+"/typography/h3/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data42 === 100) || (data42 === 200)) || (data42 === 300)) || (data42 === 400)) || (data42 === 500)) || (data42 === 600)) || (data42 === 700)) || (data42 === 800)) || (data42 === 900))){
validate23.errors = [{instancePath:instancePath+"/typography/h3/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema37.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid9 = _errs95 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data40.style !== undefined){
let data43 = data40.style;
const _errs97 = errors;
if(typeof data43 !== "string"){
validate23.errors = [{instancePath:instancePath+"/typography/h3/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data43 === "normal") || (data43 === "italic"))){
validate23.errors = [{instancePath:instancePath+"/typography/h3/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema37.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid9 = _errs97 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data40.minSizeRem !== undefined){
let data44 = data40.minSizeRem;
const _errs99 = errors;
if(errors === _errs99){
if((typeof data44 == "number") && (isFinite(data44))){
if(data44 > 6 || isNaN(data44)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data44 < 0.625 || isNaN(data44)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h3/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid9 = _errs99 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data40.maxSizeRem !== undefined){
let data45 = data40.maxSizeRem;
const _errs101 = errors;
if(errors === _errs101){
if((typeof data45 == "number") && (isFinite(data45))){
if(data45 > 6 || isNaN(data45)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data45 < 0.625 || isNaN(data45)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h3/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid9 = _errs101 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data40.lineHeight !== undefined){
let data46 = data40.lineHeight;
const _errs103 = errors;
if(errors === _errs103){
if((typeof data46 == "number") && (isFinite(data46))){
if(data46 > 2.5 || isNaN(data46)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data46 < 1 || isNaN(data46)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h3/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid9 = _errs103 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data40.letterSpacingEm !== undefined){
let data47 = data40.letterSpacingEm;
const _errs105 = errors;
if(errors === _errs105){
if((typeof data47 == "number") && (isFinite(data47))){
if(data47 > 0.3 || isNaN(data47)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data47 < -0.05 || isNaN(data47)){
validate23.errors = [{instancePath:instancePath+"/typography/h3/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h3/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid9 = _errs105 === errors;
}
else {
var valid9 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/h3",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs89 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data23.body !== undefined){
let data48 = data23.body;
const _errs107 = errors;
const _errs108 = errors;
if(errors === _errs108){
if(data48 && typeof data48 == "object" && !Array.isArray(data48)){
let missing6;
if((((((((data48.familyId === undefined) && (missing6 = "familyId")) || ((data48.weight === undefined) && (missing6 = "weight"))) || ((data48.style === undefined) && (missing6 = "style"))) || ((data48.minSizeRem === undefined) && (missing6 = "minSizeRem"))) || ((data48.maxSizeRem === undefined) && (missing6 = "maxSizeRem"))) || ((data48.lineHeight === undefined) && (missing6 = "lineHeight"))) || ((data48.letterSpacingEm === undefined) && (missing6 = "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/body",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing6},message:"must have required property '"+missing6+"'"}];
return false;
}
else {
const _errs110 = errors;
for(const key6 in data48){
if(!(((((((key6 === "familyId") || (key6 === "weight")) || (key6 === "style")) || (key6 === "minSizeRem")) || (key6 === "maxSizeRem")) || (key6 === "lineHeight")) || (key6 === "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/body",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key6},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs110 === errors){
if(data48.familyId !== undefined){
let data49 = data48.familyId;
const _errs111 = errors;
if(errors === _errs111){
if(typeof data49 === "string"){
if(!pattern31.test(data49)){
validate23.errors = [{instancePath:instancePath+"/typography/body/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/body/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid11 = _errs111 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data48.weight !== undefined){
let data50 = data48.weight;
const _errs113 = errors;
if(!(((typeof data50 == "number") && (!(data50 % 1) && !isNaN(data50))) && (isFinite(data50)))){
validate23.errors = [{instancePath:instancePath+"/typography/body/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data50 === 100) || (data50 === 200)) || (data50 === 300)) || (data50 === 400)) || (data50 === 500)) || (data50 === 600)) || (data50 === 700)) || (data50 === 800)) || (data50 === 900))){
validate23.errors = [{instancePath:instancePath+"/typography/body/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema37.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid11 = _errs113 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data48.style !== undefined){
let data51 = data48.style;
const _errs115 = errors;
if(typeof data51 !== "string"){
validate23.errors = [{instancePath:instancePath+"/typography/body/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data51 === "normal") || (data51 === "italic"))){
validate23.errors = [{instancePath:instancePath+"/typography/body/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema37.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid11 = _errs115 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data48.minSizeRem !== undefined){
let data52 = data48.minSizeRem;
const _errs117 = errors;
if(errors === _errs117){
if((typeof data52 == "number") && (isFinite(data52))){
if(data52 > 6 || isNaN(data52)){
validate23.errors = [{instancePath:instancePath+"/typography/body/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data52 < 0.625 || isNaN(data52)){
validate23.errors = [{instancePath:instancePath+"/typography/body/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/body/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid11 = _errs117 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data48.maxSizeRem !== undefined){
let data53 = data48.maxSizeRem;
const _errs119 = errors;
if(errors === _errs119){
if((typeof data53 == "number") && (isFinite(data53))){
if(data53 > 6 || isNaN(data53)){
validate23.errors = [{instancePath:instancePath+"/typography/body/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data53 < 0.625 || isNaN(data53)){
validate23.errors = [{instancePath:instancePath+"/typography/body/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/body/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid11 = _errs119 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data48.lineHeight !== undefined){
let data54 = data48.lineHeight;
const _errs121 = errors;
if(errors === _errs121){
if((typeof data54 == "number") && (isFinite(data54))){
if(data54 > 2.5 || isNaN(data54)){
validate23.errors = [{instancePath:instancePath+"/typography/body/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data54 < 1 || isNaN(data54)){
validate23.errors = [{instancePath:instancePath+"/typography/body/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/body/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid11 = _errs121 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data48.letterSpacingEm !== undefined){
let data55 = data48.letterSpacingEm;
const _errs123 = errors;
if(errors === _errs123){
if((typeof data55 == "number") && (isFinite(data55))){
if(data55 > 0.3 || isNaN(data55)){
validate23.errors = [{instancePath:instancePath+"/typography/body/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data55 < -0.05 || isNaN(data55)){
validate23.errors = [{instancePath:instancePath+"/typography/body/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/body/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid11 = _errs123 === errors;
}
else {
var valid11 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/body",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs107 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data23.caption !== undefined){
let data56 = data23.caption;
const _errs125 = errors;
const _errs126 = errors;
if(errors === _errs126){
if(data56 && typeof data56 == "object" && !Array.isArray(data56)){
let missing7;
if((((((((data56.familyId === undefined) && (missing7 = "familyId")) || ((data56.weight === undefined) && (missing7 = "weight"))) || ((data56.style === undefined) && (missing7 = "style"))) || ((data56.minSizeRem === undefined) && (missing7 = "minSizeRem"))) || ((data56.maxSizeRem === undefined) && (missing7 = "maxSizeRem"))) || ((data56.lineHeight === undefined) && (missing7 = "lineHeight"))) || ((data56.letterSpacingEm === undefined) && (missing7 = "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/caption",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing7},message:"must have required property '"+missing7+"'"}];
return false;
}
else {
const _errs128 = errors;
for(const key7 in data56){
if(!(((((((key7 === "familyId") || (key7 === "weight")) || (key7 === "style")) || (key7 === "minSizeRem")) || (key7 === "maxSizeRem")) || (key7 === "lineHeight")) || (key7 === "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/caption",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key7},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs128 === errors){
if(data56.familyId !== undefined){
let data57 = data56.familyId;
const _errs129 = errors;
if(errors === _errs129){
if(typeof data57 === "string"){
if(!pattern31.test(data57)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/caption/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid13 = _errs129 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data56.weight !== undefined){
let data58 = data56.weight;
const _errs131 = errors;
if(!(((typeof data58 == "number") && (!(data58 % 1) && !isNaN(data58))) && (isFinite(data58)))){
validate23.errors = [{instancePath:instancePath+"/typography/caption/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data58 === 100) || (data58 === 200)) || (data58 === 300)) || (data58 === 400)) || (data58 === 500)) || (data58 === 600)) || (data58 === 700)) || (data58 === 800)) || (data58 === 900))){
validate23.errors = [{instancePath:instancePath+"/typography/caption/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema37.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid13 = _errs131 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data56.style !== undefined){
let data59 = data56.style;
const _errs133 = errors;
if(typeof data59 !== "string"){
validate23.errors = [{instancePath:instancePath+"/typography/caption/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data59 === "normal") || (data59 === "italic"))){
validate23.errors = [{instancePath:instancePath+"/typography/caption/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema37.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid13 = _errs133 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data56.minSizeRem !== undefined){
let data60 = data56.minSizeRem;
const _errs135 = errors;
if(errors === _errs135){
if((typeof data60 == "number") && (isFinite(data60))){
if(data60 > 6 || isNaN(data60)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data60 < 0.625 || isNaN(data60)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/caption/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid13 = _errs135 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data56.maxSizeRem !== undefined){
let data61 = data56.maxSizeRem;
const _errs137 = errors;
if(errors === _errs137){
if((typeof data61 == "number") && (isFinite(data61))){
if(data61 > 6 || isNaN(data61)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data61 < 0.625 || isNaN(data61)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/caption/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid13 = _errs137 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data56.lineHeight !== undefined){
let data62 = data56.lineHeight;
const _errs139 = errors;
if(errors === _errs139){
if((typeof data62 == "number") && (isFinite(data62))){
if(data62 > 2.5 || isNaN(data62)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data62 < 1 || isNaN(data62)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/caption/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid13 = _errs139 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data56.letterSpacingEm !== undefined){
let data63 = data56.letterSpacingEm;
const _errs141 = errors;
if(errors === _errs141){
if((typeof data63 == "number") && (isFinite(data63))){
if(data63 > 0.3 || isNaN(data63)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data63 < -0.05 || isNaN(data63)){
validate23.errors = [{instancePath:instancePath+"/typography/caption/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/caption/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid13 = _errs141 === errors;
}
else {
var valid13 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/caption",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs125 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data23.navigation !== undefined){
let data64 = data23.navigation;
const _errs143 = errors;
const _errs144 = errors;
if(errors === _errs144){
if(data64 && typeof data64 == "object" && !Array.isArray(data64)){
let missing8;
if((((((((data64.familyId === undefined) && (missing8 = "familyId")) || ((data64.weight === undefined) && (missing8 = "weight"))) || ((data64.style === undefined) && (missing8 = "style"))) || ((data64.minSizeRem === undefined) && (missing8 = "minSizeRem"))) || ((data64.maxSizeRem === undefined) && (missing8 = "maxSizeRem"))) || ((data64.lineHeight === undefined) && (missing8 = "lineHeight"))) || ((data64.letterSpacingEm === undefined) && (missing8 = "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/navigation",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing8},message:"must have required property '"+missing8+"'"}];
return false;
}
else {
const _errs146 = errors;
for(const key8 in data64){
if(!(((((((key8 === "familyId") || (key8 === "weight")) || (key8 === "style")) || (key8 === "minSizeRem")) || (key8 === "maxSizeRem")) || (key8 === "lineHeight")) || (key8 === "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/navigation",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key8},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs146 === errors){
if(data64.familyId !== undefined){
let data65 = data64.familyId;
const _errs147 = errors;
if(errors === _errs147){
if(typeof data65 === "string"){
if(!pattern31.test(data65)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/navigation/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid15 = _errs147 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data64.weight !== undefined){
let data66 = data64.weight;
const _errs149 = errors;
if(!(((typeof data66 == "number") && (!(data66 % 1) && !isNaN(data66))) && (isFinite(data66)))){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data66 === 100) || (data66 === 200)) || (data66 === 300)) || (data66 === 400)) || (data66 === 500)) || (data66 === 600)) || (data66 === 700)) || (data66 === 800)) || (data66 === 900))){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema37.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid15 = _errs149 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data64.style !== undefined){
let data67 = data64.style;
const _errs151 = errors;
if(typeof data67 !== "string"){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data67 === "normal") || (data67 === "italic"))){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema37.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid15 = _errs151 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data64.minSizeRem !== undefined){
let data68 = data64.minSizeRem;
const _errs153 = errors;
if(errors === _errs153){
if((typeof data68 == "number") && (isFinite(data68))){
if(data68 > 6 || isNaN(data68)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data68 < 0.625 || isNaN(data68)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/navigation/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid15 = _errs153 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data64.maxSizeRem !== undefined){
let data69 = data64.maxSizeRem;
const _errs155 = errors;
if(errors === _errs155){
if((typeof data69 == "number") && (isFinite(data69))){
if(data69 > 6 || isNaN(data69)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data69 < 0.625 || isNaN(data69)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/navigation/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid15 = _errs155 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data64.lineHeight !== undefined){
let data70 = data64.lineHeight;
const _errs157 = errors;
if(errors === _errs157){
if((typeof data70 == "number") && (isFinite(data70))){
if(data70 > 2.5 || isNaN(data70)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data70 < 1 || isNaN(data70)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/navigation/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid15 = _errs157 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data64.letterSpacingEm !== undefined){
let data71 = data64.letterSpacingEm;
const _errs159 = errors;
if(errors === _errs159){
if((typeof data71 == "number") && (isFinite(data71))){
if(data71 > 0.3 || isNaN(data71)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data71 < -0.05 || isNaN(data71)){
validate23.errors = [{instancePath:instancePath+"/typography/navigation/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/navigation/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid15 = _errs159 === errors;
}
else {
var valid15 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/navigation",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs143 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data23.button !== undefined){
let data72 = data23.button;
const _errs161 = errors;
const _errs162 = errors;
if(errors === _errs162){
if(data72 && typeof data72 == "object" && !Array.isArray(data72)){
let missing9;
if((((((((data72.familyId === undefined) && (missing9 = "familyId")) || ((data72.weight === undefined) && (missing9 = "weight"))) || ((data72.style === undefined) && (missing9 = "style"))) || ((data72.minSizeRem === undefined) && (missing9 = "minSizeRem"))) || ((data72.maxSizeRem === undefined) && (missing9 = "maxSizeRem"))) || ((data72.lineHeight === undefined) && (missing9 = "lineHeight"))) || ((data72.letterSpacingEm === undefined) && (missing9 = "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/button",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing9},message:"must have required property '"+missing9+"'"}];
return false;
}
else {
const _errs164 = errors;
for(const key9 in data72){
if(!(((((((key9 === "familyId") || (key9 === "weight")) || (key9 === "style")) || (key9 === "minSizeRem")) || (key9 === "maxSizeRem")) || (key9 === "lineHeight")) || (key9 === "letterSpacingEm"))){
validate23.errors = [{instancePath:instancePath+"/typography/button",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key9},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs164 === errors){
if(data72.familyId !== undefined){
let data73 = data72.familyId;
const _errs165 = errors;
if(errors === _errs165){
if(typeof data73 === "string"){
if(!pattern31.test(data73)){
validate23.errors = [{instancePath:instancePath+"/typography/button/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/button/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid17 = _errs165 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data72.weight !== undefined){
let data74 = data72.weight;
const _errs167 = errors;
if(!(((typeof data74 == "number") && (!(data74 % 1) && !isNaN(data74))) && (isFinite(data74)))){
validate23.errors = [{instancePath:instancePath+"/typography/button/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data74 === 100) || (data74 === 200)) || (data74 === 300)) || (data74 === 400)) || (data74 === 500)) || (data74 === 600)) || (data74 === 700)) || (data74 === 800)) || (data74 === 900))){
validate23.errors = [{instancePath:instancePath+"/typography/button/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema37.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid17 = _errs167 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data72.style !== undefined){
let data75 = data72.style;
const _errs169 = errors;
if(typeof data75 !== "string"){
validate23.errors = [{instancePath:instancePath+"/typography/button/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data75 === "normal") || (data75 === "italic"))){
validate23.errors = [{instancePath:instancePath+"/typography/button/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema37.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid17 = _errs169 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data72.minSizeRem !== undefined){
let data76 = data72.minSizeRem;
const _errs171 = errors;
if(errors === _errs171){
if((typeof data76 == "number") && (isFinite(data76))){
if(data76 > 6 || isNaN(data76)){
validate23.errors = [{instancePath:instancePath+"/typography/button/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data76 < 0.625 || isNaN(data76)){
validate23.errors = [{instancePath:instancePath+"/typography/button/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/button/minSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid17 = _errs171 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data72.maxSizeRem !== undefined){
let data77 = data72.maxSizeRem;
const _errs173 = errors;
if(errors === _errs173){
if((typeof data77 == "number") && (isFinite(data77))){
if(data77 > 6 || isNaN(data77)){
validate23.errors = [{instancePath:instancePath+"/typography/button/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data77 < 0.625 || isNaN(data77)){
validate23.errors = [{instancePath:instancePath+"/typography/button/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/button/maxSizeRem",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid17 = _errs173 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data72.lineHeight !== undefined){
let data78 = data72.lineHeight;
const _errs175 = errors;
if(errors === _errs175){
if((typeof data78 == "number") && (isFinite(data78))){
if(data78 > 2.5 || isNaN(data78)){
validate23.errors = [{instancePath:instancePath+"/typography/button/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data78 < 1 || isNaN(data78)){
validate23.errors = [{instancePath:instancePath+"/typography/button/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/button/lineHeight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid17 = _errs175 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data72.letterSpacingEm !== undefined){
let data79 = data72.letterSpacingEm;
const _errs177 = errors;
if(errors === _errs177){
if((typeof data79 == "number") && (isFinite(data79))){
if(data79 > 0.3 || isNaN(data79)){
validate23.errors = [{instancePath:instancePath+"/typography/button/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data79 < -0.05 || isNaN(data79)){
validate23.errors = [{instancePath:instancePath+"/typography/button/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/button/letterSpacingEm",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid17 = _errs177 === errors;
}
else {
var valid17 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography/button",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs161 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/typography",schemaPath:"#/properties/typography/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs50 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.fonts !== undefined){
let data80 = data.fonts;
const _errs179 = errors;
if(errors === _errs179){
if(Array.isArray(data80)){
if(data80.length > 12){
validate23.errors = [{instancePath:instancePath+"/fonts",schemaPath:"#/properties/fonts/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
return false;
}
else {
var valid18 = true;
const len0 = data80.length;
for(let i0=0; i0<len0; i0++){
let data81 = data80[i0];
const _errs181 = errors;
const _errs182 = errors;
if(errors === _errs182){
if(data81 && typeof data81 == "object" && !Array.isArray(data81)){
let missing10;
if((((data81.id === undefined) && (missing10 = "id")) || ((data81.label === undefined) && (missing10 = "label"))) || ((data81.faces === undefined) && (missing10 = "faces"))){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/required",keyword:"required",params:{missingProperty: missing10},message:"must have required property '"+missing10+"'"}];
return false;
}
else {
const _errs184 = errors;
for(const key10 in data81){
if(!(((key10 === "id") || (key10 === "label")) || (key10 === "faces"))){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key10},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs184 === errors){
if(data81.id !== undefined){
let data82 = data81.id;
const _errs185 = errors;
if(errors === _errs185){
if(errors === _errs185){
if(typeof data82 === "string"){
if(!(formats0.test(data82))){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid20 = _errs185 === errors;
}
else {
var valid20 = true;
}
if(valid20){
if(data81.label !== undefined){
let data83 = data81.label;
const _errs187 = errors;
if(errors === _errs187){
if(typeof data83 === "string"){
if(func2(data83) > 80){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/label",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/label/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/label",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/label/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid20 = _errs187 === errors;
}
else {
var valid20 = true;
}
if(valid20){
if(data81.faces !== undefined){
let data84 = data81.faces;
const _errs189 = errors;
if(errors === _errs189){
if(Array.isArray(data84)){
if(data84.length > 18){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/faces/maxItems",keyword:"maxItems",params:{limit: 18},message:"must NOT have more than 18 items"}];
return false;
}
else {
var valid21 = true;
const len1 = data84.length;
for(let i1=0; i1<len1; i1++){
let data85 = data84[i1];
const _errs191 = errors;
if(errors === _errs191){
if(data85 && typeof data85 == "object" && !Array.isArray(data85)){
let missing11;
if((data85.assetId === undefined) && (missing11 = "assetId")){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/faces/items/required",keyword:"required",params:{missingProperty: missing11},message:"must have required property '"+missing11+"'"}];
return false;
}
else {
const _errs193 = errors;
for(const key11 in data85){
if(!(key11 === "assetId")){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/faces/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key11},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs193 === errors){
if(data85.assetId !== undefined){
let data86 = data85.assetId;
const _errs194 = errors;
if(errors === _errs194){
if(errors === _errs194){
if(typeof data86 === "string"){
if(!(formats0.test(data86))){
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1+"/assetId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/faces/items/properties/assetId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1+"/assetId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/faces/items/properties/assetId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/faces/items/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid21 = _errs191 === errors;
if(!valid21){
break;
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/properties/faces/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid20 = _errs189 === errors;
}
else {
var valid20 = true;
}
}
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/fonts/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontFamily/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid18 = _errs181 === errors;
if(!valid18){
break;
}
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/fonts",schemaPath:"#/properties/fonts/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs179 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.loaderImageId !== undefined){
let data87 = data.loaderImageId;
const _errs196 = errors;
const _errs197 = errors;
let valid23 = false;
const _errs198 = errors;
if(errors === _errs198){
if(errors === _errs198){
if(typeof data87 === "string"){
if(!(formats0.test(data87))){
const err0 = {instancePath:instancePath+"/loaderImageId",schemaPath:"#/properties/loaderImageId/anyOf/0/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
}
else {
const err1 = {instancePath:instancePath+"/loaderImageId",schemaPath:"#/properties/loaderImageId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
}
}
}
var _valid0 = _errs198 === errors;
valid23 = valid23 || _valid0;
const _errs200 = errors;
if(data87 !== null){
const err2 = {instancePath:instancePath+"/loaderImageId",schemaPath:"#/properties/loaderImageId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var _valid0 = _errs200 === errors;
valid23 = valid23 || _valid0;
if(!valid23){
const err3 = {instancePath:instancePath+"/loaderImageId",schemaPath:"#/properties/loaderImageId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
validate23.errors = vErrors;
return false;
}
else {
errors = _errs197;
if(vErrors !== null){
if(_errs197){
vErrors.length = _errs197;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs196 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
else {
validate23.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate23.errors = vErrors;
return errors === 0;
}
validate23.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema45 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor"},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor"}},"required":["font"]}}]};
const schema46 = {"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]};
const pattern38 = new RegExp("^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$", "u");
const pattern39 = new RegExp("^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$", "u");

function validate25(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate25.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs2 = errors;
let valid1 = true;
const _errs3 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((data.kind === undefined) && (missing0 = "kind")){
const err0 = {};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
if(data.kind !== undefined){
if("font" !== data.kind){
const err1 = {};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
}
}
}
}
var _valid0 = _errs3 === errors;
errors = _errs2;
if(vErrors !== null){
if(_errs2){
vErrors.length = _errs2;
}
else {
vErrors = null;
}
}
if(_valid0){
const _errs5 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
let missing1;
if((data.font === undefined) && (missing1 = "font")){
validate25.errors = [{instancePath,schemaPath:"#/allOf/0/then/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
if(data.font !== undefined){
let data1 = data.font;
const _errs7 = errors;
if(errors === _errs7){
if(data1 && typeof data1 == "object" && !Array.isArray(data1)){
let missing2;
if((((data1.familyId === undefined) && (missing2 = "familyId")) || ((data1.weight === undefined) && (missing2 = "weight"))) || ((data1.style === undefined) && (missing2 = "style"))){
validate25.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs9 = errors;
for(const key0 in data1){
if(!(((key0 === "familyId") || (key0 === "weight")) || (key0 === "style"))){
validate25.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs9 === errors){
if(data1.familyId !== undefined){
let data2 = data1.familyId;
const _errs10 = errors;
if(errors === _errs10){
if(errors === _errs10){
if(typeof data2 === "string"){
if(!(formats0.test(data2))){
validate25.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate25.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid5 = _errs10 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data1.weight !== undefined){
let data3 = data1.weight;
const _errs12 = errors;
if(!(((typeof data3 == "number") && (!(data3 % 1) && !isNaN(data3))) && (isFinite(data3)))){
validate25.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data3 === 100) || (data3 === 200)) || (data3 === 300)) || (data3 === 400)) || (data3 === 500)) || (data3 === 600)) || (data3 === 700)) || (data3 === 800)) || (data3 === 900))){
validate25.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/weight/enum",keyword:"enum",params:{allowedValues: schema46.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid5 = _errs12 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data1.style !== undefined){
let data4 = data1.style;
const _errs14 = errors;
if(typeof data4 !== "string"){
validate25.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data4 === "normal") || (data4 === "italic"))){
validate25.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/style/enum",keyword:"enum",params:{allowedValues: schema46.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid5 = _errs14 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
}
}
}
var _valid0 = _errs5 === errors;
valid1 = _valid0;
if(valid1){
var props0 = {};
props0.font = true;
props0.kind = true;
}
}
if(!valid1){
const err2 = {instancePath,schemaPath:"#/allOf/0/if",keyword:"if",params:{failingKeyword: "then"},message:"must match \"then\" schema"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
validate25.errors = vErrors;
return false;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing3;
if((((((data.id === undefined) && (missing3 = "id")) || ((data.kind === undefined) && (missing3 = "kind"))) || ((data.path === undefined) && (missing3 = "path"))) || ((data.mimeType === undefined) && (missing3 = "mimeType"))) || ((data.byteSize === undefined) && (missing3 = "byteSize"))){
validate25.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"}];
return false;
}
else {
const _errs16 = errors;
for(const key1 in data){
if(!(func1.call(schema45.properties, key1))){
validate25.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs16 === errors){
if(data.id !== undefined){
let data5 = data.id;
const _errs17 = errors;
if(errors === _errs17){
if(errors === _errs17){
if(typeof data5 === "string"){
if(!(formats0.test(data5))){
validate25.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate25.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid6 = _errs17 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.kind !== undefined){
let data6 = data.kind;
const _errs19 = errors;
if(typeof data6 !== "string"){
validate25.errors = [{instancePath:instancePath+"/kind",schemaPath:"#/properties/kind/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data6 === "image") || (data6 === "video")) || (data6 === "font"))){
validate25.errors = [{instancePath:instancePath+"/kind",schemaPath:"#/properties/kind/enum",keyword:"enum",params:{allowedValues: schema45.properties.kind.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid6 = _errs19 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.path !== undefined){
let data7 = data.path;
const _errs21 = errors;
if(errors === _errs21){
if(typeof data7 === "string"){
if(func2(data7) > 200){
validate25.errors = [{instancePath:instancePath+"/path",schemaPath:"#/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"}];
return false;
}
else {
if(!pattern38.test(data7)){
validate25.errors = [{instancePath:instancePath+"/path",schemaPath:"#/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""}];
return false;
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/path",schemaPath:"#/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid6 = _errs21 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.mimeType !== undefined){
let data8 = data.mimeType;
const _errs23 = errors;
if(errors === _errs23){
if(typeof data8 === "string"){
if(func2(data8) > 80){
validate25.errors = [{instancePath:instancePath+"/mimeType",schemaPath:"#/properties/mimeType/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(!pattern39.test(data8)){
validate25.errors = [{instancePath:instancePath+"/mimeType",schemaPath:"#/properties/mimeType/pattern",keyword:"pattern",params:{pattern: "^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"},message:"must match pattern \""+"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"+"\""}];
return false;
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/mimeType",schemaPath:"#/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid6 = _errs23 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.byteSize !== undefined){
let data9 = data.byteSize;
const _errs25 = errors;
if(!(((typeof data9 == "number") && (!(data9 % 1) && !isNaN(data9))) && (isFinite(data9)))){
validate25.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs25){
if((typeof data9 == "number") && (isFinite(data9))){
if(data9 > 20971520 || isNaN(data9)){
validate25.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/properties/byteSize/maximum",keyword:"maximum",params:{comparison: "<=", limit: 20971520},message:"must be <= 20971520"}];
return false;
}
else {
if(data9 < 1 || isNaN(data9)){
validate25.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
}
var valid6 = _errs25 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.width !== undefined){
let data10 = data.width;
const _errs27 = errors;
if(!(((typeof data10 == "number") && (!(data10 % 1) && !isNaN(data10))) && (isFinite(data10)))){
validate25.errors = [{instancePath:instancePath+"/width",schemaPath:"#/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs27){
if((typeof data10 == "number") && (isFinite(data10))){
if(data10 < 1 || isNaN(data10)){
validate25.errors = [{instancePath:instancePath+"/width",schemaPath:"#/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
var valid6 = _errs27 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.height !== undefined){
let data11 = data.height;
const _errs29 = errors;
if(!(((typeof data11 == "number") && (!(data11 % 1) && !isNaN(data11))) && (isFinite(data11)))){
validate25.errors = [{instancePath:instancePath+"/height",schemaPath:"#/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs29){
if((typeof data11 == "number") && (isFinite(data11))){
if(data11 < 1 || isNaN(data11)){
validate25.errors = [{instancePath:instancePath+"/height",schemaPath:"#/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
var valid6 = _errs29 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.font !== undefined){
let data12 = data.font;
const _errs31 = errors;
const _errs32 = errors;
if(errors === _errs32){
if(data12 && typeof data12 == "object" && !Array.isArray(data12)){
let missing4;
if((((data12.familyId === undefined) && (missing4 = "familyId")) || ((data12.weight === undefined) && (missing4 = "weight"))) || ((data12.style === undefined) && (missing4 = "style"))){
validate25.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"}];
return false;
}
else {
const _errs34 = errors;
for(const key2 in data12){
if(!(((key2 === "familyId") || (key2 === "weight")) || (key2 === "style"))){
validate25.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs34 === errors){
if(data12.familyId !== undefined){
let data13 = data12.familyId;
const _errs35 = errors;
if(errors === _errs35){
if(errors === _errs35){
if(typeof data13 === "string"){
if(!(formats0.test(data13))){
validate25.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate25.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid8 = _errs35 === errors;
}
else {
var valid8 = true;
}
if(valid8){
if(data12.weight !== undefined){
let data14 = data12.weight;
const _errs37 = errors;
if(!(((typeof data14 == "number") && (!(data14 % 1) && !isNaN(data14))) && (isFinite(data14)))){
validate25.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data14 === 100) || (data14 === 200)) || (data14 === 300)) || (data14 === 400)) || (data14 === 500)) || (data14 === 600)) || (data14 === 700)) || (data14 === 800)) || (data14 === 900))){
validate25.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/weight/enum",keyword:"enum",params:{allowedValues: schema46.properties.weight.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid8 = _errs37 === errors;
}
else {
var valid8 = true;
}
if(valid8){
if(data12.style !== undefined){
let data15 = data12.style;
const _errs39 = errors;
if(typeof data15 !== "string"){
validate25.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data15 === "normal") || (data15 === "italic"))){
validate25.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/properties/style/enum",keyword:"enum",params:{allowedValues: schema46.properties.style.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid8 = _errs39 === errors;
}
else {
var valid8 = true;
}
}
}
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFontDescriptor/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid6 = _errs31 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.variants !== undefined){
let data16 = data.variants;
const _errs41 = errors;
if(errors === _errs41){
if(Array.isArray(data16)){
if(data16.length > 3){
validate25.errors = [{instancePath:instancePath+"/variants",schemaPath:"#/properties/variants/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"}];
return false;
}
else {
var valid9 = true;
const len0 = data16.length;
for(let i0=0; i0<len0; i0++){
let data17 = data16[i0];
const _errs43 = errors;
if(errors === _errs43){
if(data17 && typeof data17 == "object" && !Array.isArray(data17)){
let missing5;
if(((((data17.variant === undefined) && (missing5 = "variant")) || ((data17.path === undefined) && (missing5 = "path"))) || ((data17.width === undefined) && (missing5 = "width"))) || ((data17.height === undefined) && (missing5 = "height"))){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0,schemaPath:"#/properties/variants/items/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"}];
return false;
}
else {
const _errs45 = errors;
for(const key3 in data17){
if(!((((key3 === "variant") || (key3 === "path")) || (key3 === "width")) || (key3 === "height"))){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0,schemaPath:"#/properties/variants/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs45 === errors){
if(data17.variant !== undefined){
let data18 = data17.variant;
const _errs46 = errors;
if(typeof data18 !== "string"){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/variant",schemaPath:"#/properties/variants/items/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data18 === "w640") || (data18 === "w1280")) || (data18 === "w1920"))){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/variant",schemaPath:"#/properties/variants/items/properties/variant/enum",keyword:"enum",params:{allowedValues: schema45.properties.variants.items.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid10 = _errs46 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data17.path !== undefined){
let data19 = data17.path;
const _errs48 = errors;
if(errors === _errs48){
if(typeof data19 === "string"){
if(func2(data19) > 200){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/path",schemaPath:"#/properties/variants/items/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"}];
return false;
}
else {
if(!pattern38.test(data19)){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/path",schemaPath:"#/properties/variants/items/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""}];
return false;
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/path",schemaPath:"#/properties/variants/items/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid10 = _errs48 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data17.width !== undefined){
let data20 = data17.width;
const _errs50 = errors;
if(!(((typeof data20 == "number") && (!(data20 % 1) && !isNaN(data20))) && (isFinite(data20)))){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/width",schemaPath:"#/properties/variants/items/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs50){
if((typeof data20 == "number") && (isFinite(data20))){
if(data20 < 1 || isNaN(data20)){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/width",schemaPath:"#/properties/variants/items/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
var valid10 = _errs50 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data17.height !== undefined){
let data21 = data17.height;
const _errs52 = errors;
if(!(((typeof data21 == "number") && (!(data21 % 1) && !isNaN(data21))) && (isFinite(data21)))){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/height",schemaPath:"#/properties/variants/items/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs52){
if((typeof data21 == "number") && (isFinite(data21))){
if(data21 < 1 || isNaN(data21)){
validate25.errors = [{instancePath:instancePath+"/variants/" + i0+"/height",schemaPath:"#/properties/variants/items/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
var valid10 = _errs52 === errors;
}
else {
var valid10 = true;
}
}
}
}
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/variants/" + i0,schemaPath:"#/properties/variants/items/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid9 = _errs43 === errors;
if(!valid9){
break;
}
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/variants",schemaPath:"#/properties/variants/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid6 = _errs41 === errors;
}
else {
var valid6 = true;
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate25.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate25.errors = vErrors;
return errors === 0;
}
validate25.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema48 = {"oneOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationHeroMediaSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationTextSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationTextImageSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkSelectionSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationEditorialCardsSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationImageGallerySection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationContactSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkCatalogSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArticleSelectionSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection"},{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormImageSection"}]};
const schema65 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkDetails"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard"]},"props":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};
const schema70 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"form"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["default"]},"props":{"type":"object","additionalProperties":false,"properties":{"formId":{"type":"string","format":"uuid"},"hideTitle":{"type":"boolean","description":"Hide the form heading at this placement only; omitted means visible."}},"required":["formId"]}},"required":["id","type","schemaVersion","variant","props"]};
const schema49 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"heroMedia"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["immersive","centered"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"poster":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"video":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"mobileVideo":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"overlay":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};
const schema52 = {"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]};
const schema50 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"page"},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"},"artworkId":{"type":"string","format":"uuid"},"href":{"type":"string","pattern":"^/(?!/)","maxLength":2048}},"required":["kind","pageKey"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"external"},"url":{"type":"string","format":"uri","pattern":"^https://","maxLength":2048}},"required":["kind","url"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"email"},"value":{"type":"string","format":"email","maxLength":254}},"required":["kind","value"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"phone"},"value":{"type":"string","pattern":"^\\+?[0-9 ()-]{3,32}$"}},"required":["kind","value"]}]};
const formats22 = dependency1.fullFormats.uri;
const formats24 = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
const pattern41 = new RegExp("^/(?!/)", "u");
const pattern42 = new RegExp("^https://", "u");
const pattern43 = new RegExp("^\\+?[0-9 ()-]{3,32}$", "u");

function validate29(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate29.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
let passing0 = null;
const _errs1 = errors;
if(errors === _errs1){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((data.kind === undefined) && (missing0 = "kind")) || ((data.pageKey === undefined) && (missing0 = "pageKey"))){
const err0 = {instancePath,schemaPath:"#/oneOf/0/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs3 = errors;
for(const key0 in data){
if(!((((key0 === "kind") || (key0 === "pageKey")) || (key0 === "artworkId")) || (key0 === "href"))){
const err1 = {instancePath,schemaPath:"#/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs3 === errors){
if(data.kind !== undefined){
const _errs4 = errors;
if("page" !== data.kind){
const err2 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/0/properties/kind/const",keyword:"const",params:{allowedValue: "page"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var valid1 = _errs4 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.pageKey !== undefined){
let data1 = data.pageKey;
const _errs5 = errors;
if(typeof data1 !== "string"){
const err3 = {instancePath:instancePath+"/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationPageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
if(!(((((((((data1 === "home") || (data1 === "news")) || (data1 === "artworks")) || (data1 === "exhibitions")) || (data1 === "publications")) || (data1 === "expertise")) || (data1 === "contact")) || (data1 === "artworkDetail")) || (data1 === "galerist"))){
const err4 = {instancePath:instancePath+"/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationPageKey/enum",keyword:"enum",params:{allowedValues: schema34.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
var valid1 = _errs5 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.artworkId !== undefined){
let data2 = data.artworkId;
const _errs8 = errors;
if(errors === _errs8){
if(errors === _errs8){
if(typeof data2 === "string"){
if(!(formats0.test(data2))){
const err5 = {instancePath:instancePath+"/artworkId",schemaPath:"#/oneOf/0/properties/artworkId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
else {
const err6 = {instancePath:instancePath+"/artworkId",schemaPath:"#/oneOf/0/properties/artworkId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
}
var valid1 = _errs8 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.href !== undefined){
let data3 = data.href;
const _errs10 = errors;
if(errors === _errs10){
if(typeof data3 === "string"){
if(func2(data3) > 2048){
const err7 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/0/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
else {
if(!pattern41.test(data3)){
const err8 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/0/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?!/)"},message:"must match pattern \""+"^/(?!/)"+"\""};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
}
}
else {
const err9 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/0/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
var valid1 = _errs10 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
}
else {
const err10 = {instancePath,schemaPath:"#/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
}
var _valid0 = _errs1 === errors;
if(_valid0){
valid0 = true;
passing0 = 0;
var props0 = true;
}
const _errs12 = errors;
if(errors === _errs12){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing1;
if(((data.kind === undefined) && (missing1 = "kind")) || ((data.url === undefined) && (missing1 = "url"))){
const err11 = {instancePath,schemaPath:"#/oneOf/1/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
else {
const _errs14 = errors;
for(const key1 in data){
if(!((key1 === "kind") || (key1 === "url"))){
const err12 = {instancePath,schemaPath:"#/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
break;
}
}
if(_errs14 === errors){
if(data.kind !== undefined){
const _errs15 = errors;
if("external" !== data.kind){
const err13 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/1/properties/kind/const",keyword:"const",params:{allowedValue: "external"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
var valid3 = _errs15 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data.url !== undefined){
let data5 = data.url;
const _errs16 = errors;
if(errors === _errs16){
if(errors === _errs16){
if(typeof data5 === "string"){
if(func2(data5) > 2048){
const err14 = {instancePath:instancePath+"/url",schemaPath:"#/oneOf/1/properties/url/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
else {
if(!pattern42.test(data5)){
const err15 = {instancePath:instancePath+"/url",schemaPath:"#/oneOf/1/properties/url/pattern",keyword:"pattern",params:{pattern: "^https://"},message:"must match pattern \""+"^https://"+"\""};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
else {
if(!(formats22(data5))){
const err16 = {instancePath:instancePath+"/url",schemaPath:"#/oneOf/1/properties/url/format",keyword:"format",params:{format: "uri"},message:"must match format \""+"uri"+"\""};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
}
}
}
else {
const err17 = {instancePath:instancePath+"/url",schemaPath:"#/oneOf/1/properties/url/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
}
}
var valid3 = _errs16 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
else {
const err18 = {instancePath,schemaPath:"#/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
}
var _valid0 = _errs12 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid0 = true;
passing0 = 1;
if(props0 !== true){
props0 = true;
}
}
const _errs18 = errors;
if(errors === _errs18){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing2;
if(((data.kind === undefined) && (missing2 = "kind")) || ((data.value === undefined) && (missing2 = "value"))){
const err19 = {instancePath,schemaPath:"#/oneOf/2/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
else {
const _errs20 = errors;
for(const key2 in data){
if(!((key2 === "kind") || (key2 === "value"))){
const err20 = {instancePath,schemaPath:"#/oneOf/2/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
break;
}
}
if(_errs20 === errors){
if(data.kind !== undefined){
const _errs21 = errors;
if("email" !== data.kind){
const err21 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/2/properties/kind/const",keyword:"const",params:{allowedValue: "email"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
var valid4 = _errs21 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.value !== undefined){
let data7 = data.value;
const _errs22 = errors;
if(errors === _errs22){
if(errors === _errs22){
if(typeof data7 === "string"){
if(func2(data7) > 254){
const err22 = {instancePath:instancePath+"/value",schemaPath:"#/oneOf/2/properties/value/maxLength",keyword:"maxLength",params:{limit: 254},message:"must NOT have more than 254 characters"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
else {
if(!(formats24.test(data7))){
const err23 = {instancePath:instancePath+"/value",schemaPath:"#/oneOf/2/properties/value/format",keyword:"format",params:{format: "email"},message:"must match format \""+"email"+"\""};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
}
}
else {
const err24 = {instancePath:instancePath+"/value",schemaPath:"#/oneOf/2/properties/value/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
}
var valid4 = _errs22 === errors;
}
else {
var valid4 = true;
}
}
}
}
}
else {
const err25 = {instancePath,schemaPath:"#/oneOf/2/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
}
var _valid0 = _errs18 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 2];
}
else {
if(_valid0){
valid0 = true;
passing0 = 2;
if(props0 !== true){
props0 = true;
}
}
const _errs24 = errors;
if(errors === _errs24){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing3;
if(((data.kind === undefined) && (missing3 = "kind")) || ((data.value === undefined) && (missing3 = "value"))){
const err26 = {instancePath,schemaPath:"#/oneOf/3/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
else {
const _errs26 = errors;
for(const key3 in data){
if(!((key3 === "kind") || (key3 === "value"))){
const err27 = {instancePath,schemaPath:"#/oneOf/3/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
break;
}
}
if(_errs26 === errors){
if(data.kind !== undefined){
const _errs27 = errors;
if("phone" !== data.kind){
const err28 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/3/properties/kind/const",keyword:"const",params:{allowedValue: "phone"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
var valid5 = _errs27 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data.value !== undefined){
let data9 = data.value;
const _errs28 = errors;
if(errors === _errs28){
if(typeof data9 === "string"){
if(!pattern43.test(data9)){
const err29 = {instancePath:instancePath+"/value",schemaPath:"#/oneOf/3/properties/value/pattern",keyword:"pattern",params:{pattern: "^\\+?[0-9 ()-]{3,32}$"},message:"must match pattern \""+"^\\+?[0-9 ()-]{3,32}$"+"\""};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
}
else {
const err30 = {instancePath:instancePath+"/value",schemaPath:"#/oneOf/3/properties/value/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
}
var valid5 = _errs28 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
else {
const err31 = {instancePath,schemaPath:"#/oneOf/3/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
var _valid0 = _errs24 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 3];
}
else {
if(_valid0){
valid0 = true;
passing0 = 3;
if(props0 !== true){
props0 = true;
}
}
}
}
}
if(!valid0){
const err32 = {instancePath,schemaPath:"#/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
validate29.errors = vErrors;
return false;
}
else {
errors = _errs0;
if(vErrors !== null){
if(_errs0){
vErrors.length = _errs0;
}
else {
vErrors = null;
}
}
}
validate29.errors = vErrors;
evaluated0.props = props0;
return errors === 0;
}
validate29.evaluated = {"dynamicProps":true,"dynamicItems":false};


function validate28(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate28.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate28.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate28.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate28.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate28.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("heroMedia" !== data.type){
validate28.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "heroMedia"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate28.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate28.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "immersive") || (data3 === "centered"))){
validate28.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema49.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!(func1.call(schema49.properties.props.properties, key1))){
validate28.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate28.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate28.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.introduction !== undefined){
let data6 = data4.introduction;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 500){
validate28.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate28.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.link !== undefined){
const _errs15 = errors;
if(!(validate29(data4.link, {instancePath:instancePath+"/props/link",parentData:data4,parentDataProperty:"link",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate29.errors : vErrors.concat(validate29.errors);
errors = vErrors.length;
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.linkLabel !== undefined){
let data8 = data4.linkLabel;
const _errs16 = errors;
if(errors === _errs16){
if(typeof data8 === "string"){
if(func2(data8) > 80){
validate28.errors = [{instancePath:instancePath+"/props/linkLabel",schemaPath:"#/properties/props/properties/linkLabel/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
}
else {
validate28.errors = [{instancePath:instancePath+"/props/linkLabel",schemaPath:"#/properties/props/properties/linkLabel/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs16 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.focalPoint !== undefined){
let data9 = data4.focalPoint;
const _errs18 = errors;
const _errs19 = errors;
if(errors === _errs19){
if(data9 && typeof data9 == "object" && !Array.isArray(data9)){
let missing1;
if(((data9.x === undefined) && (missing1 = "x")) || ((data9.y === undefined) && (missing1 = "y"))){
validate28.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs21 = errors;
for(const key2 in data9){
if(!((key2 === "x") || (key2 === "y"))){
validate28.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs21 === errors){
if(data9.x !== undefined){
let data10 = data9.x;
const _errs22 = errors;
if(errors === _errs22){
if((typeof data10 == "number") && (isFinite(data10))){
if(data10 > 1 || isNaN(data10)){
validate28.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data10 < 0 || isNaN(data10)){
validate28.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate28.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid3 = _errs22 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data9.y !== undefined){
let data11 = data9.y;
const _errs24 = errors;
if(errors === _errs24){
if((typeof data11 == "number") && (isFinite(data11))){
if(data11 > 1 || isNaN(data11)){
validate28.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data11 < 0 || isNaN(data11)){
validate28.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate28.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid3 = _errs24 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
else {
validate28.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid1 = _errs18 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.poster !== undefined){
let data12 = data4.poster;
const _errs26 = errors;
const _errs27 = errors;
let valid4 = false;
const _errs28 = errors;
if(!(validate25(data12, {instancePath:instancePath+"/props/poster",parentData:data4,parentDataProperty:"poster",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid0 = _errs28 === errors;
valid4 = valid4 || _valid0;
const _errs29 = errors;
if(data12 !== null){
const err0 = {instancePath:instancePath+"/props/poster",schemaPath:"#/properties/props/properties/poster/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
var _valid0 = _errs29 === errors;
valid4 = valid4 || _valid0;
if(!valid4){
const err1 = {instancePath:instancePath+"/props/poster",schemaPath:"#/properties/props/properties/poster/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate28.errors = vErrors;
return false;
}
else {
errors = _errs27;
if(vErrors !== null){
if(_errs27){
vErrors.length = _errs27;
}
else {
vErrors = null;
}
}
}
var valid1 = _errs26 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.video !== undefined){
let data13 = data4.video;
const _errs31 = errors;
const _errs32 = errors;
let valid5 = false;
const _errs33 = errors;
if(!(validate25(data13, {instancePath:instancePath+"/props/video",parentData:data4,parentDataProperty:"video",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid1 = _errs33 === errors;
valid5 = valid5 || _valid1;
const _errs34 = errors;
if(data13 !== null){
const err2 = {instancePath:instancePath+"/props/video",schemaPath:"#/properties/props/properties/video/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var _valid1 = _errs34 === errors;
valid5 = valid5 || _valid1;
if(!valid5){
const err3 = {instancePath:instancePath+"/props/video",schemaPath:"#/properties/props/properties/video/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
validate28.errors = vErrors;
return false;
}
else {
errors = _errs32;
if(vErrors !== null){
if(_errs32){
vErrors.length = _errs32;
}
else {
vErrors = null;
}
}
}
var valid1 = _errs31 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.mobileVideo !== undefined){
let data14 = data4.mobileVideo;
const _errs36 = errors;
const _errs37 = errors;
let valid6 = false;
const _errs38 = errors;
if(!(validate25(data14, {instancePath:instancePath+"/props/mobileVideo",parentData:data4,parentDataProperty:"mobileVideo",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid2 = _errs38 === errors;
valid6 = valid6 || _valid2;
const _errs39 = errors;
if(data14 !== null){
const err4 = {instancePath:instancePath+"/props/mobileVideo",schemaPath:"#/properties/props/properties/mobileVideo/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
var _valid2 = _errs39 === errors;
valid6 = valid6 || _valid2;
if(!valid6){
const err5 = {instancePath:instancePath+"/props/mobileVideo",schemaPath:"#/properties/props/properties/mobileVideo/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
validate28.errors = vErrors;
return false;
}
else {
errors = _errs37;
if(vErrors !== null){
if(_errs37){
vErrors.length = _errs37;
}
else {
vErrors = null;
}
}
}
var valid1 = _errs36 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.overlay !== undefined){
let data15 = data4.overlay;
const _errs41 = errors;
const _errs42 = errors;
let valid7 = false;
const _errs43 = errors;
if(!(validate25(data15, {instancePath:instancePath+"/props/overlay",parentData:data4,parentDataProperty:"overlay",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid3 = _errs43 === errors;
valid7 = valid7 || _valid3;
const _errs44 = errors;
if(data15 !== null){
const err6 = {instancePath:instancePath+"/props/overlay",schemaPath:"#/properties/props/properties/overlay/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
var _valid3 = _errs44 === errors;
valid7 = valid7 || _valid3;
if(!valid7){
const err7 = {instancePath:instancePath+"/props/overlay",schemaPath:"#/properties/props/properties/overlay/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
validate28.errors = vErrors;
return false;
}
else {
errors = _errs42;
if(vErrors !== null){
if(_errs42){
vErrors.length = _errs42;
}
else {
vErrors = null;
}
}
}
var valid1 = _errs41 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
}
}
}
}
}
else {
validate28.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate28.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate28.errors = vErrors;
return errors === 0;
}
validate28.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema53 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"text"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard","narrow"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};

function validate36(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate36.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate36.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate36.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate36.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate36.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("text" !== data.type){
validate36.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "text"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate36.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate36.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "standard") || (data3 === "narrow"))){
validate36.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema53.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!((((key1 === "heading") || (key1 === "body")) || (key1 === "link")) || (key1 === "linkLabel"))){
validate36.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate36.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate36.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.body !== undefined){
let data6 = data4.body;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 5000){
validate36.errors = [{instancePath:instancePath+"/props/body",schemaPath:"#/properties/props/properties/body/maxLength",keyword:"maxLength",params:{limit: 5000},message:"must NOT have more than 5000 characters"}];
return false;
}
}
else {
validate36.errors = [{instancePath:instancePath+"/props/body",schemaPath:"#/properties/props/properties/body/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.link !== undefined){
const _errs15 = errors;
if(!(validate29(data4.link, {instancePath:instancePath+"/props/link",parentData:data4,parentDataProperty:"link",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate29.errors : vErrors.concat(validate29.errors);
errors = vErrors.length;
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.linkLabel !== undefined){
let data8 = data4.linkLabel;
const _errs16 = errors;
if(errors === _errs16){
if(typeof data8 === "string"){
if(func2(data8) > 80){
validate36.errors = [{instancePath:instancePath+"/props/linkLabel",schemaPath:"#/properties/props/properties/linkLabel/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
}
else {
validate36.errors = [{instancePath:instancePath+"/props/linkLabel",schemaPath:"#/properties/props/properties/linkLabel/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs16 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
else {
validate36.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate36.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate36.errors = vErrors;
return errors === 0;
}
validate36.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema54 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"textImage"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["imageLeft","imageRight"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"linkLabel":{"type":"string","maxLength":80},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};

function validate39(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate39.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate39.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate39.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate39.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate39.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("textImage" !== data.type){
validate39.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "textImage"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate39.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate39.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "imageLeft") || (data3 === "imageRight"))){
validate39.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema54.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!(func1.call(schema54.properties.props.properties, key1))){
validate39.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate39.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.body !== undefined){
let data6 = data4.body;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 5000){
validate39.errors = [{instancePath:instancePath+"/props/body",schemaPath:"#/properties/props/properties/body/maxLength",keyword:"maxLength",params:{limit: 5000},message:"must NOT have more than 5000 characters"}];
return false;
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/body",schemaPath:"#/properties/props/properties/body/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.link !== undefined){
const _errs15 = errors;
if(!(validate29(data4.link, {instancePath:instancePath+"/props/link",parentData:data4,parentDataProperty:"link",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate29.errors : vErrors.concat(validate29.errors);
errors = vErrors.length;
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.linkLabel !== undefined){
let data8 = data4.linkLabel;
const _errs16 = errors;
if(errors === _errs16){
if(typeof data8 === "string"){
if(func2(data8) > 80){
validate39.errors = [{instancePath:instancePath+"/props/linkLabel",schemaPath:"#/properties/props/properties/linkLabel/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/linkLabel",schemaPath:"#/properties/props/properties/linkLabel/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs16 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.alt !== undefined){
let data9 = data4.alt;
const _errs18 = errors;
if(errors === _errs18){
if(typeof data9 === "string"){
if(func2(data9) > 500){
validate39.errors = [{instancePath:instancePath+"/props/alt",schemaPath:"#/properties/props/properties/alt/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/alt",schemaPath:"#/properties/props/properties/alt/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs18 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.caption !== undefined){
let data10 = data4.caption;
const _errs20 = errors;
if(errors === _errs20){
if(typeof data10 === "string"){
if(func2(data10) > 500){
validate39.errors = [{instancePath:instancePath+"/props/caption",schemaPath:"#/properties/props/properties/caption/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/caption",schemaPath:"#/properties/props/properties/caption/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs20 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.decorative !== undefined){
const _errs22 = errors;
if(typeof data4.decorative !== "boolean"){
validate39.errors = [{instancePath:instancePath+"/props/decorative",schemaPath:"#/properties/props/properties/decorative/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid1 = _errs22 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.focalPoint !== undefined){
let data12 = data4.focalPoint;
const _errs24 = errors;
const _errs25 = errors;
if(errors === _errs25){
if(data12 && typeof data12 == "object" && !Array.isArray(data12)){
let missing1;
if(((data12.x === undefined) && (missing1 = "x")) || ((data12.y === undefined) && (missing1 = "y"))){
validate39.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs27 = errors;
for(const key2 in data12){
if(!((key2 === "x") || (key2 === "y"))){
validate39.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs27 === errors){
if(data12.x !== undefined){
let data13 = data12.x;
const _errs28 = errors;
if(errors === _errs28){
if((typeof data13 == "number") && (isFinite(data13))){
if(data13 > 1 || isNaN(data13)){
validate39.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data13 < 0 || isNaN(data13)){
validate39.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid3 = _errs28 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data12.y !== undefined){
let data14 = data12.y;
const _errs30 = errors;
if(errors === _errs30){
if((typeof data14 == "number") && (isFinite(data14))){
if(data14 > 1 || isNaN(data14)){
validate39.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data14 < 0 || isNaN(data14)){
validate39.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid3 = _errs30 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid1 = _errs24 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.image !== undefined){
let data15 = data4.image;
const _errs32 = errors;
const _errs33 = errors;
let valid4 = false;
const _errs34 = errors;
if(!(validate25(data15, {instancePath:instancePath+"/props/image",parentData:data4,parentDataProperty:"image",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid0 = _errs34 === errors;
valid4 = valid4 || _valid0;
const _errs35 = errors;
if(data15 !== null){
const err0 = {instancePath:instancePath+"/props/image",schemaPath:"#/properties/props/properties/image/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
var _valid0 = _errs35 === errors;
valid4 = valid4 || _valid0;
if(!valid4){
const err1 = {instancePath:instancePath+"/props/image",schemaPath:"#/properties/props/properties/image/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate39.errors = vErrors;
return false;
}
else {
errors = _errs33;
if(vErrors !== null){
if(_errs33){
vErrors.length = _errs33;
}
else {
vErrors = null;
}
}
}
var valid1 = _errs32 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.imageVisibility !== undefined){
let data16 = data4.imageVisibility;
const _errs37 = errors;
if(typeof data16 !== "string"){
validate39.errors = [{instancePath:instancePath+"/props/imageVisibility",schemaPath:"#/properties/props/properties/imageVisibility/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data16 === "all") || (data16 === "desktop-only")) || (data16 === "mobile-only"))){
validate39.errors = [{instancePath:instancePath+"/props/imageVisibility",schemaPath:"#/properties/props/properties/imageVisibility/enum",keyword:"enum",params:{allowedValues: schema54.properties.props.properties.imageVisibility.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid1 = _errs37 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate39.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate39.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate39.errors = vErrors;
return errors === 0;
}
validate39.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema56 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkSelection"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","strip"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"artworks":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PublicArtwork"},"maxItems":12},"imageFit":{"type":"string","enum":["cover","contain"]}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};
const schema57 = {"type":"object","additionalProperties":false,"required":["id","title","artist","year","medium","dimensions","media"],"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":["string","null"]},"artist":{"type":["string","null"]},"year":{"type":["string","null"]},"medium":{"type":["string","null"]},"dimensions":{"type":["string","null"]},"media":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PublicMedia"}}},"example":{"id":"11111111-1111-4111-8111-111111111111","title":"Étude 01","artist":"Artiste de démonstration","year":"2026","medium":"Encre sur papier","dimensions":"30 × 40 cm","media":[{"id":"22222222-2222-4222-8222-222222222222","alt":"Étude abstraite de démonstration","width":800,"height":600,"path":"/v1/public/media/22222222-2222-4222-8222-222222222222"}]}};
const schema58 = {"type":"object","additionalProperties":false,"required":["id","alt","width","height","path"],"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":["string","null"]},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"path":{"type":"string","pattern":"^/v1/public/media/"}}};
const pattern44 = new RegExp("^/v1/public/media/", "u");

function validate44(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate44.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((((data.id === undefined) && (missing0 = "id")) || ((data.title === undefined) && (missing0 = "title"))) || ((data.artist === undefined) && (missing0 = "artist"))) || ((data.year === undefined) && (missing0 = "year"))) || ((data.medium === undefined) && (missing0 = "medium"))) || ((data.dimensions === undefined) && (missing0 = "dimensions"))) || ((data.media === undefined) && (missing0 = "media"))){
validate44.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs2 = errors;
for(const key0 in data){
if(!(((((((key0 === "id") || (key0 === "title")) || (key0 === "artist")) || (key0 === "year")) || (key0 === "medium")) || (key0 === "dimensions")) || (key0 === "media"))){
validate44.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs2 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs3 = errors;
if(errors === _errs3){
if(errors === _errs3){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate44.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate44.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs3 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.title !== undefined){
let data1 = data.title;
const _errs5 = errors;
if((typeof data1 !== "string") && (data1 !== null)){
validate44.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/type",keyword:"type",params:{type: schema57.properties.title.type},message:"must be string,null"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.artist !== undefined){
let data2 = data.artist;
const _errs7 = errors;
if((typeof data2 !== "string") && (data2 !== null)){
validate44.errors = [{instancePath:instancePath+"/artist",schemaPath:"#/properties/artist/type",keyword:"type",params:{type: schema57.properties.artist.type},message:"must be string,null"}];
return false;
}
var valid0 = _errs7 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.year !== undefined){
let data3 = data.year;
const _errs9 = errors;
if((typeof data3 !== "string") && (data3 !== null)){
validate44.errors = [{instancePath:instancePath+"/year",schemaPath:"#/properties/year/type",keyword:"type",params:{type: schema57.properties.year.type},message:"must be string,null"}];
return false;
}
var valid0 = _errs9 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.medium !== undefined){
let data4 = data.medium;
const _errs11 = errors;
if((typeof data4 !== "string") && (data4 !== null)){
validate44.errors = [{instancePath:instancePath+"/medium",schemaPath:"#/properties/medium/type",keyword:"type",params:{type: schema57.properties.medium.type},message:"must be string,null"}];
return false;
}
var valid0 = _errs11 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.dimensions !== undefined){
let data5 = data.dimensions;
const _errs13 = errors;
if((typeof data5 !== "string") && (data5 !== null)){
validate44.errors = [{instancePath:instancePath+"/dimensions",schemaPath:"#/properties/dimensions/type",keyword:"type",params:{type: schema57.properties.dimensions.type},message:"must be string,null"}];
return false;
}
var valid0 = _errs13 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.media !== undefined){
let data6 = data.media;
const _errs15 = errors;
if(errors === _errs15){
if(Array.isArray(data6)){
var valid1 = true;
const len0 = data6.length;
for(let i0=0; i0<len0; i0++){
let data7 = data6[i0];
const _errs17 = errors;
const _errs18 = errors;
if(errors === _errs18){
if(data7 && typeof data7 == "object" && !Array.isArray(data7)){
let missing1;
if((((((data7.id === undefined) && (missing1 = "id")) || ((data7.alt === undefined) && (missing1 = "alt"))) || ((data7.width === undefined) && (missing1 = "width"))) || ((data7.height === undefined) && (missing1 = "height"))) || ((data7.path === undefined) && (missing1 = "path"))){
validate44.errors = [{instancePath:instancePath+"/media/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs20 = errors;
for(const key1 in data7){
if(!(((((key1 === "id") || (key1 === "alt")) || (key1 === "width")) || (key1 === "height")) || (key1 === "path"))){
validate44.errors = [{instancePath:instancePath+"/media/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs20 === errors){
if(data7.id !== undefined){
let data8 = data7.id;
const _errs21 = errors;
if(errors === _errs21){
if(errors === _errs21){
if(typeof data8 === "string"){
if(!(formats0.test(data8))){
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid3 = _errs21 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.alt !== undefined){
let data9 = data7.alt;
const _errs23 = errors;
if((typeof data9 !== "string") && (data9 !== null)){
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/alt",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/alt/type",keyword:"type",params:{type: schema58.properties.alt.type},message:"must be string,null"}];
return false;
}
var valid3 = _errs23 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.width !== undefined){
let data10 = data7.width;
const _errs25 = errors;
if(!(((typeof data10 == "number") && (!(data10 % 1) && !isNaN(data10))) && (isFinite(data10)))){
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/width",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs25){
if((typeof data10 == "number") && (isFinite(data10))){
if(data10 < 1 || isNaN(data10)){
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/width",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
var valid3 = _errs25 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.height !== undefined){
let data11 = data7.height;
const _errs27 = errors;
if(!(((typeof data11 == "number") && (!(data11 % 1) && !isNaN(data11))) && (isFinite(data11)))){
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/height",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs27){
if((typeof data11 == "number") && (isFinite(data11))){
if(data11 < 1 || isNaN(data11)){
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/height",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
var valid3 = _errs27 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.path !== undefined){
let data12 = data7.path;
const _errs29 = errors;
if(errors === _errs29){
if(typeof data12 === "string"){
if(!pattern44.test(data12)){
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/path",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/public/media/"},message:"must match pattern \""+"^/v1/public/media/"+"\""}];
return false;
}
}
else {
validate44.errors = [{instancePath:instancePath+"/media/" + i0+"/path",schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs29 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
}
}
else {
validate44.errors = [{instancePath:instancePath+"/media/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PublicMedia/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid1 = _errs17 === errors;
if(!valid1){
break;
}
}
}
else {
validate44.errors = [{instancePath:instancePath+"/media",schemaPath:"#/properties/media/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs15 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate44.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate44.errors = vErrors;
return errors === 0;
}
validate44.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate43(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate43.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate43.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate43.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate43.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate43.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("artworkSelection" !== data.type){
validate43.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "artworkSelection"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate43.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate43.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "grid") || (data3 === "strip"))){
validate43.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema56.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!((((key1 === "heading") || (key1 === "introduction")) || (key1 === "artworks")) || (key1 === "imageFit"))){
validate43.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate43.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate43.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.introduction !== undefined){
let data6 = data4.introduction;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 500){
validate43.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate43.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.artworks !== undefined){
let data7 = data4.artworks;
const _errs15 = errors;
if(errors === _errs15){
if(Array.isArray(data7)){
if(data7.length > 12){
validate43.errors = [{instancePath:instancePath+"/props/artworks",schemaPath:"#/properties/props/properties/artworks/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
return false;
}
else {
var valid2 = true;
const len0 = data7.length;
for(let i0=0; i0<len0; i0++){
const _errs17 = errors;
if(!(validate44(data7[i0], {instancePath:instancePath+"/props/artworks/" + i0,parentData:data7,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate44.errors : vErrors.concat(validate44.errors);
errors = vErrors.length;
}
var valid2 = _errs17 === errors;
if(!valid2){
break;
}
}
}
}
else {
validate43.errors = [{instancePath:instancePath+"/props/artworks",schemaPath:"#/properties/props/properties/artworks/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.imageFit !== undefined){
let data9 = data4.imageFit;
const _errs18 = errors;
if(typeof data9 !== "string"){
validate43.errors = [{instancePath:instancePath+"/props/imageFit",schemaPath:"#/properties/props/properties/imageFit/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data9 === "cover") || (data9 === "contain"))){
validate43.errors = [{instancePath:instancePath+"/props/imageFit",schemaPath:"#/properties/props/properties/imageFit/enum",keyword:"enum",params:{allowedValues: schema56.properties.props.properties.imageFit.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid1 = _errs18 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
else {
validate43.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate43.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate43.errors = vErrors;
return errors === 0;
}
validate43.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema59 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"editorialCards"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","list"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"items":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"heading":{"type":"string","maxLength":120},"excerpt":{"type":"string","maxLength":500},"link":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["id"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};

function validate47(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate47.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate47.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate47.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate47.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("editorialCards" !== data.type){
validate47.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "editorialCards"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate47.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate47.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "grid") || (data3 === "list"))){
validate47.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema59.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!(((key1 === "heading") || (key1 === "introduction")) || (key1 === "items"))){
validate47.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate47.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.introduction !== undefined){
let data6 = data4.introduction;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 500){
validate47.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.items !== undefined){
let data7 = data4.items;
const _errs15 = errors;
if(errors === _errs15){
if(Array.isArray(data7)){
if(data7.length > 12){
validate47.errors = [{instancePath:instancePath+"/props/items",schemaPath:"#/properties/props/properties/items/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
return false;
}
else {
var valid2 = true;
const len0 = data7.length;
for(let i0=0; i0<len0; i0++){
let data8 = data7[i0];
const _errs17 = errors;
if(errors === _errs17){
if(data8 && typeof data8 == "object" && !Array.isArray(data8)){
let missing1;
if((data8.id === undefined) && (missing1 = "id")){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0,schemaPath:"#/properties/props/properties/items/items/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs19 = errors;
for(const key2 in data8){
if(!(func1.call(schema59.properties.props.properties.items.items.properties, key2))){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0,schemaPath:"#/properties/props/properties/items/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs19 === errors){
if(data8.id !== undefined){
let data9 = data8.id;
const _errs20 = errors;
if(errors === _errs20){
if(errors === _errs20){
if(typeof data9 === "string"){
if(!(formats0.test(data9))){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/id",schemaPath:"#/properties/props/properties/items/items/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/id",schemaPath:"#/properties/props/properties/items/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid3 = _errs20 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.heading !== undefined){
let data10 = data8.heading;
const _errs22 = errors;
if(errors === _errs22){
if(typeof data10 === "string"){
if(func2(data10) > 120){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/heading",schemaPath:"#/properties/props/properties/items/items/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/heading",schemaPath:"#/properties/props/properties/items/items/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs22 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.excerpt !== undefined){
let data11 = data8.excerpt;
const _errs24 = errors;
if(errors === _errs24){
if(typeof data11 === "string"){
if(func2(data11) > 500){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/excerpt",schemaPath:"#/properties/props/properties/items/items/properties/excerpt/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/excerpt",schemaPath:"#/properties/props/properties/items/items/properties/excerpt/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs24 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.link !== undefined){
const _errs26 = errors;
if(!(validate29(data8.link, {instancePath:instancePath+"/props/items/" + i0+"/link",parentData:data8,parentDataProperty:"link",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate29.errors : vErrors.concat(validate29.errors);
errors = vErrors.length;
}
var valid3 = _errs26 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.alt !== undefined){
let data13 = data8.alt;
const _errs27 = errors;
if(errors === _errs27){
if(typeof data13 === "string"){
if(func2(data13) > 500){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/alt",schemaPath:"#/properties/props/properties/items/items/properties/alt/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/alt",schemaPath:"#/properties/props/properties/items/items/properties/alt/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs27 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.caption !== undefined){
let data14 = data8.caption;
const _errs29 = errors;
if(errors === _errs29){
if(typeof data14 === "string"){
if(func2(data14) > 500){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/caption",schemaPath:"#/properties/props/properties/items/items/properties/caption/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/caption",schemaPath:"#/properties/props/properties/items/items/properties/caption/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs29 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.decorative !== undefined){
const _errs31 = errors;
if(typeof data8.decorative !== "boolean"){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/decorative",schemaPath:"#/properties/props/properties/items/items/properties/decorative/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid3 = _errs31 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.focalPoint !== undefined){
let data16 = data8.focalPoint;
const _errs33 = errors;
const _errs34 = errors;
if(errors === _errs34){
if(data16 && typeof data16 == "object" && !Array.isArray(data16)){
let missing2;
if(((data16.x === undefined) && (missing2 = "x")) || ((data16.y === undefined) && (missing2 = "y"))){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs36 = errors;
for(const key3 in data16){
if(!((key3 === "x") || (key3 === "y"))){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs36 === errors){
if(data16.x !== undefined){
let data17 = data16.x;
const _errs37 = errors;
if(errors === _errs37){
if((typeof data17 == "number") && (isFinite(data17))){
if(data17 > 1 || isNaN(data17)){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data17 < 0 || isNaN(data17)){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs37 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data16.y !== undefined){
let data18 = data16.y;
const _errs39 = errors;
if(errors === _errs39){
if((typeof data18 == "number") && (isFinite(data18))){
if(data18 > 1 || isNaN(data18)){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data18 < 0 || isNaN(data18)){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs39 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs33 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.image !== undefined){
let data19 = data8.image;
const _errs41 = errors;
const _errs42 = errors;
let valid6 = false;
const _errs43 = errors;
if(!(validate25(data19, {instancePath:instancePath+"/props/items/" + i0+"/image",parentData:data8,parentDataProperty:"image",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid0 = _errs43 === errors;
valid6 = valid6 || _valid0;
const _errs44 = errors;
if(data19 !== null){
const err0 = {instancePath:instancePath+"/props/items/" + i0+"/image",schemaPath:"#/properties/props/properties/items/items/properties/image/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
var _valid0 = _errs44 === errors;
valid6 = valid6 || _valid0;
if(!valid6){
const err1 = {instancePath:instancePath+"/props/items/" + i0+"/image",schemaPath:"#/properties/props/properties/items/items/properties/image/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate47.errors = vErrors;
return false;
}
else {
errors = _errs42;
if(vErrors !== null){
if(_errs42){
vErrors.length = _errs42;
}
else {
vErrors = null;
}
}
}
var valid3 = _errs41 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.imageVisibility !== undefined){
let data20 = data8.imageVisibility;
const _errs46 = errors;
if(typeof data20 !== "string"){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/imageVisibility",schemaPath:"#/properties/props/properties/items/items/properties/imageVisibility/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data20 === "all") || (data20 === "desktop-only")) || (data20 === "mobile-only"))){
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0+"/imageVisibility",schemaPath:"#/properties/props/properties/items/items/properties/imageVisibility/enum",keyword:"enum",params:{allowedValues: schema59.properties.props.properties.items.items.properties.imageVisibility.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid3 = _errs46 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items/" + i0,schemaPath:"#/properties/props/properties/items/items/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid2 = _errs17 === errors;
if(!valid2){
break;
}
}
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props/items",schemaPath:"#/properties/props/properties/items/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
else {
validate47.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate47.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate47.errors = vErrors;
return errors === 0;
}
validate47.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema61 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"imageGallery"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","strip"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"items":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":"string","maxLength":500},"caption":{"type":"string","maxLength":500},"decorative":{"type":"boolean"},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["id"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};

function validate51(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate51.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate51.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate51.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate51.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate51.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("imageGallery" !== data.type){
validate51.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "imageGallery"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate51.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate51.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "grid") || (data3 === "strip"))){
validate51.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema61.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!((key1 === "heading") || (key1 === "items"))){
validate51.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate51.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.items !== undefined){
let data6 = data4.items;
const _errs13 = errors;
if(errors === _errs13){
if(Array.isArray(data6)){
if(data6.length > 12){
validate51.errors = [{instancePath:instancePath+"/props/items",schemaPath:"#/properties/props/properties/items/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
return false;
}
else {
var valid2 = true;
const len0 = data6.length;
for(let i0=0; i0<len0; i0++){
let data7 = data6[i0];
const _errs15 = errors;
if(errors === _errs15){
if(data7 && typeof data7 == "object" && !Array.isArray(data7)){
let missing1;
if((data7.id === undefined) && (missing1 = "id")){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0,schemaPath:"#/properties/props/properties/items/items/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs17 = errors;
for(const key2 in data7){
if(!(((((((key2 === "id") || (key2 === "alt")) || (key2 === "caption")) || (key2 === "decorative")) || (key2 === "focalPoint")) || (key2 === "image")) || (key2 === "imageVisibility"))){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0,schemaPath:"#/properties/props/properties/items/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs17 === errors){
if(data7.id !== undefined){
let data8 = data7.id;
const _errs18 = errors;
if(errors === _errs18){
if(errors === _errs18){
if(typeof data8 === "string"){
if(!(formats0.test(data8))){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/id",schemaPath:"#/properties/props/properties/items/items/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/id",schemaPath:"#/properties/props/properties/items/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid3 = _errs18 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.alt !== undefined){
let data9 = data7.alt;
const _errs20 = errors;
if(errors === _errs20){
if(typeof data9 === "string"){
if(func2(data9) > 500){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/alt",schemaPath:"#/properties/props/properties/items/items/properties/alt/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/alt",schemaPath:"#/properties/props/properties/items/items/properties/alt/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs20 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.caption !== undefined){
let data10 = data7.caption;
const _errs22 = errors;
if(errors === _errs22){
if(typeof data10 === "string"){
if(func2(data10) > 500){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/caption",schemaPath:"#/properties/props/properties/items/items/properties/caption/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/caption",schemaPath:"#/properties/props/properties/items/items/properties/caption/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs22 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.decorative !== undefined){
const _errs24 = errors;
if(typeof data7.decorative !== "boolean"){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/decorative",schemaPath:"#/properties/props/properties/items/items/properties/decorative/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid3 = _errs24 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.focalPoint !== undefined){
let data12 = data7.focalPoint;
const _errs26 = errors;
const _errs27 = errors;
if(errors === _errs27){
if(data12 && typeof data12 == "object" && !Array.isArray(data12)){
let missing2;
if(((data12.x === undefined) && (missing2 = "x")) || ((data12.y === undefined) && (missing2 = "y"))){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs29 = errors;
for(const key3 in data12){
if(!((key3 === "x") || (key3 === "y"))){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs29 === errors){
if(data12.x !== undefined){
let data13 = data12.x;
const _errs30 = errors;
if(errors === _errs30){
if((typeof data13 == "number") && (isFinite(data13))){
if(data13 > 1 || isNaN(data13)){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data13 < 0 || isNaN(data13)){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs30 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data12.y !== undefined){
let data14 = data12.y;
const _errs32 = errors;
if(errors === _errs32){
if((typeof data14 == "number") && (isFinite(data14))){
if(data14 > 1 || isNaN(data14)){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data14 < 0 || isNaN(data14)){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid5 = _errs32 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid3 = _errs26 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.image !== undefined){
let data15 = data7.image;
const _errs34 = errors;
const _errs35 = errors;
let valid6 = false;
const _errs36 = errors;
if(!(validate25(data15, {instancePath:instancePath+"/props/items/" + i0+"/image",parentData:data7,parentDataProperty:"image",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid0 = _errs36 === errors;
valid6 = valid6 || _valid0;
const _errs37 = errors;
if(data15 !== null){
const err0 = {instancePath:instancePath+"/props/items/" + i0+"/image",schemaPath:"#/properties/props/properties/items/items/properties/image/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
var _valid0 = _errs37 === errors;
valid6 = valid6 || _valid0;
if(!valid6){
const err1 = {instancePath:instancePath+"/props/items/" + i0+"/image",schemaPath:"#/properties/props/properties/items/items/properties/image/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate51.errors = vErrors;
return false;
}
else {
errors = _errs35;
if(vErrors !== null){
if(_errs35){
vErrors.length = _errs35;
}
else {
vErrors = null;
}
}
}
var valid3 = _errs34 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.imageVisibility !== undefined){
let data16 = data7.imageVisibility;
const _errs39 = errors;
if(typeof data16 !== "string"){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/imageVisibility",schemaPath:"#/properties/props/properties/items/items/properties/imageVisibility/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data16 === "all") || (data16 === "desktop-only")) || (data16 === "mobile-only"))){
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0+"/imageVisibility",schemaPath:"#/properties/props/properties/items/items/properties/imageVisibility/enum",keyword:"enum",params:{allowedValues: schema61.properties.props.properties.items.items.properties.imageVisibility.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid3 = _errs39 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items/" + i0,schemaPath:"#/properties/props/properties/items/items/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid2 = _errs15 === errors;
if(!valid2){
break;
}
}
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props/items",schemaPath:"#/properties/props/properties/items/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
}
}
}
else {
validate51.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate51.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate51.errors = vErrors;
return errors === 0;
}
validate51.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema63 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"contact"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["compact","split"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"body":{"type":"string","maxLength":5000},"links":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"}},"required":["id","label","destination"]},"maxItems":12}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};

function validate54(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate54.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate54.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate54.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate54.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate54.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("contact" !== data.type){
validate54.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "contact"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate54.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate54.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "compact") || (data3 === "split"))){
validate54.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema63.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!(((key1 === "heading") || (key1 === "body")) || (key1 === "links"))){
validate54.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate54.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate54.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.body !== undefined){
let data6 = data4.body;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 5000){
validate54.errors = [{instancePath:instancePath+"/props/body",schemaPath:"#/properties/props/properties/body/maxLength",keyword:"maxLength",params:{limit: 5000},message:"must NOT have more than 5000 characters"}];
return false;
}
}
else {
validate54.errors = [{instancePath:instancePath+"/props/body",schemaPath:"#/properties/props/properties/body/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.links !== undefined){
let data7 = data4.links;
const _errs15 = errors;
if(errors === _errs15){
if(Array.isArray(data7)){
if(data7.length > 12){
validate54.errors = [{instancePath:instancePath+"/props/links",schemaPath:"#/properties/props/properties/links/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
return false;
}
else {
var valid2 = true;
const len0 = data7.length;
for(let i0=0; i0<len0; i0++){
let data8 = data7[i0];
const _errs17 = errors;
if(errors === _errs17){
if(data8 && typeof data8 == "object" && !Array.isArray(data8)){
let missing1;
if((((data8.id === undefined) && (missing1 = "id")) || ((data8.label === undefined) && (missing1 = "label"))) || ((data8.destination === undefined) && (missing1 = "destination"))){
validate54.errors = [{instancePath:instancePath+"/props/links/" + i0,schemaPath:"#/properties/props/properties/links/items/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs19 = errors;
for(const key2 in data8){
if(!(((key2 === "id") || (key2 === "label")) || (key2 === "destination"))){
validate54.errors = [{instancePath:instancePath+"/props/links/" + i0,schemaPath:"#/properties/props/properties/links/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs19 === errors){
if(data8.id !== undefined){
let data9 = data8.id;
const _errs20 = errors;
if(errors === _errs20){
if(errors === _errs20){
if(typeof data9 === "string"){
if(!(formats0.test(data9))){
validate54.errors = [{instancePath:instancePath+"/props/links/" + i0+"/id",schemaPath:"#/properties/props/properties/links/items/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate54.errors = [{instancePath:instancePath+"/props/links/" + i0+"/id",schemaPath:"#/properties/props/properties/links/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid3 = _errs20 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.label !== undefined){
let data10 = data8.label;
const _errs22 = errors;
if(errors === _errs22){
if(typeof data10 === "string"){
if(func2(data10) > 80){
validate54.errors = [{instancePath:instancePath+"/props/links/" + i0+"/label",schemaPath:"#/properties/props/properties/links/items/properties/label/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
}
else {
validate54.errors = [{instancePath:instancePath+"/props/links/" + i0+"/label",schemaPath:"#/properties/props/properties/links/items/properties/label/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs22 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data8.destination !== undefined){
const _errs24 = errors;
if(!(validate29(data8.destination, {instancePath:instancePath+"/props/links/" + i0+"/destination",parentData:data8,parentDataProperty:"destination",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate29.errors : vErrors.concat(validate29.errors);
errors = vErrors.length;
}
var valid3 = _errs24 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
else {
validate54.errors = [{instancePath:instancePath+"/props/links/" + i0,schemaPath:"#/properties/props/properties/links/items/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid2 = _errs17 === errors;
if(!valid2){
break;
}
}
}
}
else {
validate54.errors = [{instancePath:instancePath+"/props/links",schemaPath:"#/properties/props/properties/links/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
else {
validate54.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate54.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate54.errors = vErrors;
return errors === 0;
}
validate54.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema64 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkCatalog"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid"]},"props":{"type":"object","additionalProperties":false,"properties":{"columns":{"type":"integer","minimum":2,"maximum":4},"emptyMessage":{"type":"string","maxLength":5000},"emptyLinkLabel":{"type":"string","maxLength":80},"emptyLink":{"$ref":"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationLink"}},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};

function validate57(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate57.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate57.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate57.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate57.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate57.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("artworkCatalog" !== data.type){
validate57.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "artworkCatalog"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate57.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate57.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(data3 === "grid")){
validate57.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema64.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
const _errs10 = errors;
for(const key1 in data4){
if(!((((key1 === "columns") || (key1 === "emptyMessage")) || (key1 === "emptyLinkLabel")) || (key1 === "emptyLink"))){
validate57.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.columns !== undefined){
let data5 = data4.columns;
const _errs11 = errors;
if(!(((typeof data5 == "number") && (!(data5 % 1) && !isNaN(data5))) && (isFinite(data5)))){
validate57.errors = [{instancePath:instancePath+"/props/columns",schemaPath:"#/properties/props/properties/columns/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs11){
if((typeof data5 == "number") && (isFinite(data5))){
if(data5 > 4 || isNaN(data5)){
validate57.errors = [{instancePath:instancePath+"/props/columns",schemaPath:"#/properties/props/properties/columns/maximum",keyword:"maximum",params:{comparison: "<=", limit: 4},message:"must be <= 4"}];
return false;
}
else {
if(data5 < 2 || isNaN(data5)){
validate57.errors = [{instancePath:instancePath+"/props/columns",schemaPath:"#/properties/props/properties/columns/minimum",keyword:"minimum",params:{comparison: ">=", limit: 2},message:"must be >= 2"}];
return false;
}
}
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.emptyMessage !== undefined){
let data6 = data4.emptyMessage;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 5000){
validate57.errors = [{instancePath:instancePath+"/props/emptyMessage",schemaPath:"#/properties/props/properties/emptyMessage/maxLength",keyword:"maxLength",params:{limit: 5000},message:"must NOT have more than 5000 characters"}];
return false;
}
}
else {
validate57.errors = [{instancePath:instancePath+"/props/emptyMessage",schemaPath:"#/properties/props/properties/emptyMessage/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.emptyLinkLabel !== undefined){
let data7 = data4.emptyLinkLabel;
const _errs15 = errors;
if(errors === _errs15){
if(typeof data7 === "string"){
if(func2(data7) > 80){
validate57.errors = [{instancePath:instancePath+"/props/emptyLinkLabel",schemaPath:"#/properties/props/properties/emptyLinkLabel/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
}
else {
validate57.errors = [{instancePath:instancePath+"/props/emptyLinkLabel",schemaPath:"#/properties/props/properties/emptyLinkLabel/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.emptyLink !== undefined){
const _errs17 = errors;
if(!(validate29(data4.emptyLink, {instancePath:instancePath+"/props/emptyLink",parentData:data4,parentDataProperty:"emptyLink",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate29.errors : vErrors.concat(validate29.errors);
errors = vErrors.length;
}
var valid1 = _errs17 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
else {
validate57.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate57.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate57.errors = vErrors;
return errors === 0;
}
validate57.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema66 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"articleSelection"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["grid","compact"]},"props":{"type":"object","additionalProperties":false,"properties":{"heading":{"type":"string","maxLength":120},"introduction":{"type":"string","maxLength":500},"articles":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialArticleCard"},"maxItems":12}},"required":["articles"]}},"required":["id","type","schemaVersion","variant","props"]};
const schema67 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","maxLength":36,"format":"uuid"},"kind":{"type":"string","enum":["publication","news","exhibition"]},"canonicalPath":{"type":"string","maxLength":2048,"pattern":"^/(?!/)"},"title":{"type":"string","maxLength":240,"minLength":1},"summary":{"anyOf":[{"type":"string","maxLength":2000},{"type":"null"}]},"editorialDate":{"type":"string","maxLength":10,"format":"date"},"cover":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"srcPath":{"type":"string","maxLength":2048,"pattern":"^/(?!/)"},"alt":{"type":"string","maxLength":4000},"image":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata"},"focalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]}},"required":["srcPath","alt"]},{"type":"null"}]},"authors":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard"},"maxItems":10,"minItems":0},"exhibitionPeriod":{"type":"object","additionalProperties":false,"required":["startsOn","endsOn"],"properties":{"startsOn":{"type":"string","format":"date","pattern":"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"},"endsOn":{"type":"string","format":"date","pattern":"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"}}}},"required":["id","kind","canonicalPath","title","summary","editorialDate","cover","authors"],"allOf":[{"if":{"properties":{"kind":{"const":"exhibition"}},"required":["kind"],"type":"object"},"then":{"required":["exhibitionPeriod"],"properties":{"exhibitionPeriod":{}},"type":"object"},"else":{"not":{"required":["exhibitionPeriod"],"properties":{"exhibitionPeriod":{}},"type":"object"},"type":"object"}}]};
const schema68 = {"type":"object","additionalProperties":false,"description":"Immutable physical source facts for native SSR src/srcset. No storage key or signed delivery URL.","required":["sourceVersion","width","height","mimeType"],"properties":{"sourceVersion":{"type":"string","maxLength":128,"pattern":"^[A-Za-z0-9._-]+$"},"width":{"type":"integer","minimum":1,"maximum":100000},"height":{"type":"integer","minimum":1,"maximum":100000},"mimeType":{"type":"string","enum":["image/webp","image/jpeg","image/png","image/gif","image/svg+xml"]},"byteSize":{"type":"integer","minimum":1}}};
const schema69 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","maxLength":36,"format":"uuid"},"name":{"type":"string","maxLength":240,"minLength":1},"hasProfile":{"type":"boolean"}},"required":["id","name","hasProfile"]};
const formats56 = dependency1.fullFormats.date;
const pattern47 = new RegExp("^[A-Za-z0-9._-]+$", "u");
const pattern48 = new RegExp("^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$", "u");

function validate61(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate61.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs2 = errors;
let valid1 = true;
const _errs3 = errors;
if(errors === _errs3){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((data.kind === undefined) && (missing0 = "kind")){
const err0 = {};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
if(data.kind !== undefined){
if("exhibition" !== data.kind){
const err1 = {};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
}
}
}
}
else {
const err2 = {};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
}
var _valid0 = _errs3 === errors;
errors = _errs2;
if(vErrors !== null){
if(_errs2){
vErrors.length = _errs2;
}
else {
vErrors = null;
}
}
let ifClause0;
if(_valid0){
const _errs6 = errors;
if(errors === _errs6){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing1;
if((data.exhibitionPeriod === undefined) && (missing1 = "exhibitionPeriod")){
validate61.errors = [{instancePath,schemaPath:"#/allOf/0/then/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
}
else {
validate61.errors = [{instancePath,schemaPath:"#/allOf/0/then/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var _valid0 = _errs6 === errors;
valid1 = _valid0;
if(valid1){
var props0 = {};
props0.exhibitionPeriod = true;
props0.kind = true;
}
ifClause0 = "then";
}
else {
const _errs8 = errors;
if(!(data && typeof data == "object" && !Array.isArray(data))){
validate61.errors = [{instancePath,schemaPath:"#/allOf/0/else/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
const _errs10 = errors;
const _errs11 = errors;
if(errors === _errs11){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing2;
if((data.exhibitionPeriod === undefined) && (missing2 = "exhibitionPeriod")){
const err3 = {};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
}
else {
const err4 = {};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
}
var valid3 = _errs11 === errors;
if(valid3){
validate61.errors = [{instancePath,schemaPath:"#/allOf/0/else/not",keyword:"not",params:{},message:"must NOT be valid"}];
return false;
}
else {
errors = _errs10;
if(vErrors !== null){
if(_errs10){
vErrors.length = _errs10;
}
else {
vErrors = null;
}
}
}
var _valid0 = _errs8 === errors;
valid1 = _valid0;
ifClause0 = "else";
}
if(!valid1){
const err5 = {instancePath,schemaPath:"#/allOf/0/if",keyword:"if",params:{failingKeyword: ifClause0},message:"must match \""+ifClause0+"\" schema"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
validate61.errors = vErrors;
return false;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing3;
if(((((((((data.id === undefined) && (missing3 = "id")) || ((data.kind === undefined) && (missing3 = "kind"))) || ((data.canonicalPath === undefined) && (missing3 = "canonicalPath"))) || ((data.title === undefined) && (missing3 = "title"))) || ((data.summary === undefined) && (missing3 = "summary"))) || ((data.editorialDate === undefined) && (missing3 = "editorialDate"))) || ((data.cover === undefined) && (missing3 = "cover"))) || ((data.authors === undefined) && (missing3 = "authors"))){
validate61.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"}];
return false;
}
else {
const _errs13 = errors;
for(const key0 in data){
if(!(func1.call(schema67.properties, key0))){
validate61.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs13 === errors){
if(data.id !== undefined){
let data1 = data.id;
const _errs14 = errors;
if(errors === _errs14){
if(errors === _errs14){
if(typeof data1 === "string"){
if(func2(data1) > 36){
validate61.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/maxLength",keyword:"maxLength",params:{limit: 36},message:"must NOT have more than 36 characters"}];
return false;
}
else {
if(!(formats0.test(data1))){
validate61.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid4 = _errs14 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.kind !== undefined){
let data2 = data.kind;
const _errs16 = errors;
if(typeof data2 !== "string"){
validate61.errors = [{instancePath:instancePath+"/kind",schemaPath:"#/properties/kind/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data2 === "publication") || (data2 === "news")) || (data2 === "exhibition"))){
validate61.errors = [{instancePath:instancePath+"/kind",schemaPath:"#/properties/kind/enum",keyword:"enum",params:{allowedValues: schema67.properties.kind.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid4 = _errs16 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.canonicalPath !== undefined){
let data3 = data.canonicalPath;
const _errs18 = errors;
if(errors === _errs18){
if(typeof data3 === "string"){
if(func2(data3) > 2048){
validate61.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
else {
if(!pattern41.test(data3)){
validate61.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/pattern",keyword:"pattern",params:{pattern: "^/(?!/)"},message:"must match pattern \""+"^/(?!/)"+"\""}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs18 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.title !== undefined){
let data4 = data.title;
const _errs20 = errors;
if(errors === _errs20){
if(typeof data4 === "string"){
if(func2(data4) > 240){
validate61.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/maxLength",keyword:"maxLength",params:{limit: 240},message:"must NOT have more than 240 characters"}];
return false;
}
else {
if(func2(data4) < 1){
validate61.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs20 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.summary !== undefined){
let data5 = data.summary;
const _errs22 = errors;
const _errs23 = errors;
let valid5 = false;
const _errs24 = errors;
if(errors === _errs24){
if(typeof data5 === "string"){
if(func2(data5) > 2000){
const err6 = {instancePath:instancePath+"/summary",schemaPath:"#/properties/summary/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 2000},message:"must NOT have more than 2000 characters"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
else {
const err7 = {instancePath:instancePath+"/summary",schemaPath:"#/properties/summary/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
var _valid1 = _errs24 === errors;
valid5 = valid5 || _valid1;
const _errs26 = errors;
if(data5 !== null){
const err8 = {instancePath:instancePath+"/summary",schemaPath:"#/properties/summary/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
var _valid1 = _errs26 === errors;
valid5 = valid5 || _valid1;
if(!valid5){
const err9 = {instancePath:instancePath+"/summary",schemaPath:"#/properties/summary/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
validate61.errors = vErrors;
return false;
}
else {
errors = _errs23;
if(vErrors !== null){
if(_errs23){
vErrors.length = _errs23;
}
else {
vErrors = null;
}
}
}
var valid4 = _errs22 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.editorialDate !== undefined){
let data6 = data.editorialDate;
const _errs28 = errors;
if(errors === _errs28){
if(errors === _errs28){
if(typeof data6 === "string"){
if(func2(data6) > 10){
validate61.errors = [{instancePath:instancePath+"/editorialDate",schemaPath:"#/properties/editorialDate/maxLength",keyword:"maxLength",params:{limit: 10},message:"must NOT have more than 10 characters"}];
return false;
}
else {
if(!(formats56.validate(data6))){
validate61.errors = [{instancePath:instancePath+"/editorialDate",schemaPath:"#/properties/editorialDate/format",keyword:"format",params:{format: "date"},message:"must match format \""+"date"+"\""}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/editorialDate",schemaPath:"#/properties/editorialDate/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid4 = _errs28 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.cover !== undefined){
let data7 = data.cover;
const _errs30 = errors;
const _errs31 = errors;
let valid6 = false;
const _errs32 = errors;
if(errors === _errs32){
if(data7 && typeof data7 == "object" && !Array.isArray(data7)){
let missing4;
if(((data7.srcPath === undefined) && (missing4 = "srcPath")) || ((data7.alt === undefined) && (missing4 = "alt"))){
const err10 = {instancePath:instancePath+"/cover",schemaPath:"#/properties/cover/anyOf/0/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
else {
const _errs34 = errors;
for(const key1 in data7){
if(!((((key1 === "srcPath") || (key1 === "alt")) || (key1 === "image")) || (key1 === "focalPoint"))){
const err11 = {instancePath:instancePath+"/cover",schemaPath:"#/properties/cover/anyOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
break;
}
}
if(_errs34 === errors){
if(data7.srcPath !== undefined){
let data8 = data7.srcPath;
const _errs35 = errors;
if(errors === _errs35){
if(typeof data8 === "string"){
if(func2(data8) > 2048){
const err12 = {instancePath:instancePath+"/cover/srcPath",schemaPath:"#/properties/cover/anyOf/0/properties/srcPath/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
else {
if(!pattern41.test(data8)){
const err13 = {instancePath:instancePath+"/cover/srcPath",schemaPath:"#/properties/cover/anyOf/0/properties/srcPath/pattern",keyword:"pattern",params:{pattern: "^/(?!/)"},message:"must match pattern \""+"^/(?!/)"+"\""};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
}
}
else {
const err14 = {instancePath:instancePath+"/cover/srcPath",schemaPath:"#/properties/cover/anyOf/0/properties/srcPath/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
}
var valid7 = _errs35 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data7.alt !== undefined){
let data9 = data7.alt;
const _errs37 = errors;
if(errors === _errs37){
if(typeof data9 === "string"){
if(func2(data9) > 4000){
const err15 = {instancePath:instancePath+"/cover/alt",schemaPath:"#/properties/cover/anyOf/0/properties/alt/maxLength",keyword:"maxLength",params:{limit: 4000},message:"must NOT have more than 4000 characters"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
}
else {
const err16 = {instancePath:instancePath+"/cover/alt",schemaPath:"#/properties/cover/anyOf/0/properties/alt/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
}
var valid7 = _errs37 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data7.image !== undefined){
let data10 = data7.image;
const _errs39 = errors;
const _errs40 = errors;
if(errors === _errs40){
if(data10 && typeof data10 == "object" && !Array.isArray(data10)){
let missing5;
if(((((data10.sourceVersion === undefined) && (missing5 = "sourceVersion")) || ((data10.width === undefined) && (missing5 = "width"))) || ((data10.height === undefined) && (missing5 = "height"))) || ((data10.mimeType === undefined) && (missing5 = "mimeType"))){
const err17 = {instancePath:instancePath+"/cover/image",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
else {
const _errs42 = errors;
for(const key2 in data10){
if(!(((((key2 === "sourceVersion") || (key2 === "width")) || (key2 === "height")) || (key2 === "mimeType")) || (key2 === "byteSize"))){
const err18 = {instancePath:instancePath+"/cover/image",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
break;
}
}
if(_errs42 === errors){
if(data10.sourceVersion !== undefined){
let data11 = data10.sourceVersion;
const _errs43 = errors;
if(errors === _errs43){
if(typeof data11 === "string"){
if(func2(data11) > 128){
const err19 = {instancePath:instancePath+"/cover/image/sourceVersion",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/sourceVersion/maxLength",keyword:"maxLength",params:{limit: 128},message:"must NOT have more than 128 characters"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
else {
if(!pattern47.test(data11)){
const err20 = {instancePath:instancePath+"/cover/image/sourceVersion",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/sourceVersion/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9._-]+$"},message:"must match pattern \""+"^[A-Za-z0-9._-]+$"+"\""};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
}
}
else {
const err21 = {instancePath:instancePath+"/cover/image/sourceVersion",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/sourceVersion/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
}
var valid9 = _errs43 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data10.width !== undefined){
let data12 = data10.width;
const _errs45 = errors;
if(!(((typeof data12 == "number") && (!(data12 % 1) && !isNaN(data12))) && (isFinite(data12)))){
const err22 = {instancePath:instancePath+"/cover/image/width",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
if(errors === _errs45){
if((typeof data12 == "number") && (isFinite(data12))){
if(data12 > 100000 || isNaN(data12)){
const err23 = {instancePath:instancePath+"/cover/image/width",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 100000},message:"must be <= 100000"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
else {
if(data12 < 1 || isNaN(data12)){
const err24 = {instancePath:instancePath+"/cover/image/width",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
}
}
var valid9 = _errs45 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data10.height !== undefined){
let data13 = data10.height;
const _errs47 = errors;
if(!(((typeof data13 == "number") && (!(data13 % 1) && !isNaN(data13))) && (isFinite(data13)))){
const err25 = {instancePath:instancePath+"/cover/image/height",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
if(errors === _errs47){
if((typeof data13 == "number") && (isFinite(data13))){
if(data13 > 100000 || isNaN(data13)){
const err26 = {instancePath:instancePath+"/cover/image/height",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 100000},message:"must be <= 100000"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
else {
if(data13 < 1 || isNaN(data13)){
const err27 = {instancePath:instancePath+"/cover/image/height",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
}
}
}
var valid9 = _errs47 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data10.mimeType !== undefined){
let data14 = data10.mimeType;
const _errs49 = errors;
if(typeof data14 !== "string"){
const err28 = {instancePath:instancePath+"/cover/image/mimeType",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
if(!(((((data14 === "image/webp") || (data14 === "image/jpeg")) || (data14 === "image/png")) || (data14 === "image/gif")) || (data14 === "image/svg+xml"))){
const err29 = {instancePath:instancePath+"/cover/image/mimeType",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/mimeType/enum",keyword:"enum",params:{allowedValues: schema68.properties.mimeType.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
var valid9 = _errs49 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data10.byteSize !== undefined){
let data15 = data10.byteSize;
const _errs51 = errors;
if(!(((typeof data15 == "number") && (!(data15 % 1) && !isNaN(data15))) && (isFinite(data15)))){
const err30 = {instancePath:instancePath+"/cover/image/byteSize",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
if(errors === _errs51){
if((typeof data15 == "number") && (isFinite(data15))){
if(data15 < 1 || isNaN(data15)){
const err31 = {instancePath:instancePath+"/cover/image/byteSize",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
}
var valid9 = _errs51 === errors;
}
else {
var valid9 = true;
}
}
}
}
}
}
}
}
else {
const err32 = {instancePath:instancePath+"/cover/image",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialImageMetadata/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
}
var valid7 = _errs39 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data7.focalPoint !== undefined){
let data16 = data7.focalPoint;
const _errs53 = errors;
if(errors === _errs53){
if(data16 && typeof data16 == "object" && !Array.isArray(data16)){
let missing6;
if(((data16.x === undefined) && (missing6 = "x")) || ((data16.y === undefined) && (missing6 = "y"))){
const err33 = {instancePath:instancePath+"/cover/focalPoint",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/required",keyword:"required",params:{missingProperty: missing6},message:"must have required property '"+missing6+"'"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
else {
const _errs55 = errors;
for(const key3 in data16){
if(!((key3 === "x") || (key3 === "y"))){
const err34 = {instancePath:instancePath+"/cover/focalPoint",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
break;
}
}
if(_errs55 === errors){
if(data16.x !== undefined){
let data17 = data16.x;
const _errs56 = errors;
if(errors === _errs56){
if((typeof data17 == "number") && (isFinite(data17))){
if(data17 > 1 || isNaN(data17)){
const err35 = {instancePath:instancePath+"/cover/focalPoint/x",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
}
else {
if(data17 < 0 || isNaN(data17)){
const err36 = {instancePath:instancePath+"/cover/focalPoint/x",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err36];
}
else {
vErrors.push(err36);
}
errors++;
}
}
}
else {
const err37 = {instancePath:instancePath+"/cover/focalPoint/x",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err37];
}
else {
vErrors.push(err37);
}
errors++;
}
}
var valid10 = _errs56 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data16.y !== undefined){
let data18 = data16.y;
const _errs58 = errors;
if(errors === _errs58){
if((typeof data18 == "number") && (isFinite(data18))){
if(data18 > 1 || isNaN(data18)){
const err38 = {instancePath:instancePath+"/cover/focalPoint/y",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err38];
}
else {
vErrors.push(err38);
}
errors++;
}
else {
if(data18 < 0 || isNaN(data18)){
const err39 = {instancePath:instancePath+"/cover/focalPoint/y",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err39];
}
else {
vErrors.push(err39);
}
errors++;
}
}
}
else {
const err40 = {instancePath:instancePath+"/cover/focalPoint/y",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err40];
}
else {
vErrors.push(err40);
}
errors++;
}
}
var valid10 = _errs58 === errors;
}
else {
var valid10 = true;
}
}
}
}
}
else {
const err41 = {instancePath:instancePath+"/cover/focalPoint",schemaPath:"#/properties/cover/anyOf/0/properties/focalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err41];
}
else {
vErrors.push(err41);
}
errors++;
}
}
var valid7 = _errs53 === errors;
}
else {
var valid7 = true;
}
}
}
}
}
}
}
else {
const err42 = {instancePath:instancePath+"/cover",schemaPath:"#/properties/cover/anyOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err42];
}
else {
vErrors.push(err42);
}
errors++;
}
}
var _valid2 = _errs32 === errors;
valid6 = valid6 || _valid2;
const _errs60 = errors;
if(data7 !== null){
const err43 = {instancePath:instancePath+"/cover",schemaPath:"#/properties/cover/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err43];
}
else {
vErrors.push(err43);
}
errors++;
}
var _valid2 = _errs60 === errors;
valid6 = valid6 || _valid2;
if(!valid6){
const err44 = {instancePath:instancePath+"/cover",schemaPath:"#/properties/cover/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err44];
}
else {
vErrors.push(err44);
}
errors++;
validate61.errors = vErrors;
return false;
}
else {
errors = _errs31;
if(vErrors !== null){
if(_errs31){
vErrors.length = _errs31;
}
else {
vErrors = null;
}
}
}
var valid4 = _errs30 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.authors !== undefined){
let data19 = data.authors;
const _errs62 = errors;
if(errors === _errs62){
if(Array.isArray(data19)){
if(data19.length > 10){
validate61.errors = [{instancePath:instancePath+"/authors",schemaPath:"#/properties/authors/maxItems",keyword:"maxItems",params:{limit: 10},message:"must NOT have more than 10 items"}];
return false;
}
else {
if(data19.length < 0){
validate61.errors = [{instancePath:instancePath+"/authors",schemaPath:"#/properties/authors/minItems",keyword:"minItems",params:{limit: 0},message:"must NOT have fewer than 0 items"}];
return false;
}
else {
var valid11 = true;
const len0 = data19.length;
for(let i0=0; i0<len0; i0++){
let data20 = data19[i0];
const _errs64 = errors;
const _errs65 = errors;
if(errors === _errs65){
if(data20 && typeof data20 == "object" && !Array.isArray(data20)){
let missing7;
if((((data20.id === undefined) && (missing7 = "id")) || ((data20.name === undefined) && (missing7 = "name"))) || ((data20.hasProfile === undefined) && (missing7 = "hasProfile"))){
validate61.errors = [{instancePath:instancePath+"/authors/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/required",keyword:"required",params:{missingProperty: missing7},message:"must have required property '"+missing7+"'"}];
return false;
}
else {
const _errs67 = errors;
for(const key4 in data20){
if(!(((key4 === "id") || (key4 === "name")) || (key4 === "hasProfile"))){
validate61.errors = [{instancePath:instancePath+"/authors/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs67 === errors){
if(data20.id !== undefined){
let data21 = data20.id;
const _errs68 = errors;
if(errors === _errs68){
if(errors === _errs68){
if(typeof data21 === "string"){
if(func2(data21) > 36){
validate61.errors = [{instancePath:instancePath+"/authors/" + i0+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/properties/id/maxLength",keyword:"maxLength",params:{limit: 36},message:"must NOT have more than 36 characters"}];
return false;
}
else {
if(!(formats0.test(data21))){
validate61.errors = [{instancePath:instancePath+"/authors/" + i0+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/authors/" + i0+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid13 = _errs68 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data20.name !== undefined){
let data22 = data20.name;
const _errs70 = errors;
if(errors === _errs70){
if(typeof data22 === "string"){
if(func2(data22) > 240){
validate61.errors = [{instancePath:instancePath+"/authors/" + i0+"/name",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/properties/name/maxLength",keyword:"maxLength",params:{limit: 240},message:"must NOT have more than 240 characters"}];
return false;
}
else {
if(func2(data22) < 1){
validate61.errors = [{instancePath:instancePath+"/authors/" + i0+"/name",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/properties/name/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/authors/" + i0+"/name",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid13 = _errs70 === errors;
}
else {
var valid13 = true;
}
if(valid13){
if(data20.hasProfile !== undefined){
const _errs72 = errors;
if(typeof data20.hasProfile !== "boolean"){
validate61.errors = [{instancePath:instancePath+"/authors/" + i0+"/hasProfile",schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/properties/hasProfile/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid13 = _errs72 === errors;
}
else {
var valid13 = true;
}
}
}
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/authors/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/EditorialAuthorCard/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid11 = _errs64 === errors;
if(!valid11){
break;
}
}
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/authors",schemaPath:"#/properties/authors/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid4 = _errs62 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.exhibitionPeriod !== undefined){
let data24 = data.exhibitionPeriod;
const _errs74 = errors;
if(errors === _errs74){
if(data24 && typeof data24 == "object" && !Array.isArray(data24)){
let missing8;
if(((data24.startsOn === undefined) && (missing8 = "startsOn")) || ((data24.endsOn === undefined) && (missing8 = "endsOn"))){
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod",schemaPath:"#/properties/exhibitionPeriod/required",keyword:"required",params:{missingProperty: missing8},message:"must have required property '"+missing8+"'"}];
return false;
}
else {
const _errs76 = errors;
for(const key5 in data24){
if(!((key5 === "startsOn") || (key5 === "endsOn"))){
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod",schemaPath:"#/properties/exhibitionPeriod/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs76 === errors){
if(data24.startsOn !== undefined){
let data25 = data24.startsOn;
const _errs77 = errors;
if(errors === _errs77){
if(errors === _errs77){
if(typeof data25 === "string"){
if(!pattern48.test(data25)){
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod/startsOn",schemaPath:"#/properties/exhibitionPeriod/properties/startsOn/pattern",keyword:"pattern",params:{pattern: "^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"},message:"must match pattern \""+"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"+"\""}];
return false;
}
else {
if(!(formats56.validate(data25))){
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod/startsOn",schemaPath:"#/properties/exhibitionPeriod/properties/startsOn/format",keyword:"format",params:{format: "date"},message:"must match format \""+"date"+"\""}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod/startsOn",schemaPath:"#/properties/exhibitionPeriod/properties/startsOn/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid14 = _errs77 === errors;
}
else {
var valid14 = true;
}
if(valid14){
if(data24.endsOn !== undefined){
let data26 = data24.endsOn;
const _errs79 = errors;
if(errors === _errs79){
if(errors === _errs79){
if(typeof data26 === "string"){
if(!pattern48.test(data26)){
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod/endsOn",schemaPath:"#/properties/exhibitionPeriod/properties/endsOn/pattern",keyword:"pattern",params:{pattern: "^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"},message:"must match pattern \""+"^(?!0000)[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$"+"\""}];
return false;
}
else {
if(!(formats56.validate(data26))){
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod/endsOn",schemaPath:"#/properties/exhibitionPeriod/properties/endsOn/format",keyword:"format",params:{format: "date"},message:"must match format \""+"date"+"\""}];
return false;
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod/endsOn",schemaPath:"#/properties/exhibitionPeriod/properties/endsOn/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid14 = _errs79 === errors;
}
else {
var valid14 = true;
}
}
}
}
}
else {
validate61.errors = [{instancePath:instancePath+"/exhibitionPeriod",schemaPath:"#/properties/exhibitionPeriod/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid4 = _errs74 === errors;
}
else {
var valid4 = true;
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate61.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate61.errors = vErrors;
return errors === 0;
}
validate61.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate60(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate60.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate60.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate60.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate60.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate60.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("articleSelection" !== data.type){
validate60.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "articleSelection"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate60.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate60.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data3 === "grid") || (data3 === "compact"))){
validate60.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema66.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
let missing1;
if((data4.articles === undefined) && (missing1 = "articles")){
validate60.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs10 = errors;
for(const key1 in data4){
if(!(((key1 === "heading") || (key1 === "introduction")) || (key1 === "articles"))){
validate60.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.heading !== undefined){
let data5 = data4.heading;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data5 === "string"){
if(func2(data5) > 120){
validate60.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate60.errors = [{instancePath:instancePath+"/props/heading",schemaPath:"#/properties/props/properties/heading/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.introduction !== undefined){
let data6 = data4.introduction;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 500){
validate60.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate60.errors = [{instancePath:instancePath+"/props/introduction",schemaPath:"#/properties/props/properties/introduction/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.articles !== undefined){
let data7 = data4.articles;
const _errs15 = errors;
if(errors === _errs15){
if(Array.isArray(data7)){
if(data7.length > 12){
validate60.errors = [{instancePath:instancePath+"/props/articles",schemaPath:"#/properties/props/properties/articles/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
return false;
}
else {
var valid2 = true;
const len0 = data7.length;
for(let i0=0; i0<len0; i0++){
const _errs17 = errors;
if(!(validate61(data7[i0], {instancePath:instancePath+"/props/articles/" + i0,parentData:data7,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate61.errors : vErrors.concat(validate61.errors);
errors = vErrors.length;
}
var valid2 = _errs17 === errors;
if(!valid2){
break;
}
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/props/articles",schemaPath:"#/properties/props/properties/articles/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate60.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate60.errors = vErrors;
return errors === 0;
}
validate60.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema71 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"formImage"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["default"]},"props":{"type":"object","additionalProperties":false,"properties":{"formId":{"type":"string","format":"uuid"},"alt":{"type":"string","maxLength":500},"focalPoint":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint"},"image":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPublicAsset"},{"type":"null"}]},"imageSide":{"type":"string","enum":["left","right"]},"hideTitle":{"type":"boolean","description":"Hide the form heading at this placement only; omitted means visible."},"imageVisibility":{"type":"string","enum":["all","desktop-only","mobile-only"]}},"required":["formId","imageSide"]}},"required":["id","type","schemaVersion","variant","props"]};

function validate64(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate64.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
validate64.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
validate64.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate64.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate64.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.type !== undefined){
const _errs4 = errors;
if("formImage" !== data.type){
validate64.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "formImage"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs5 = errors;
if(1 !== data.schemaVersion){
validate64.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs6 = errors;
if(typeof data3 !== "string"){
validate64.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(data3 === "default")){
validate64.errors = [{instancePath:instancePath+"/variant",schemaPath:"#/properties/variant/enum",keyword:"enum",params:{allowedValues: schema71.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.props !== undefined){
let data4 = data.props;
const _errs8 = errors;
if(errors === _errs8){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
let missing1;
if(((data4.formId === undefined) && (missing1 = "formId")) || ((data4.imageSide === undefined) && (missing1 = "imageSide"))){
validate64.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs10 = errors;
for(const key1 in data4){
if(!(((((((key1 === "formId") || (key1 === "alt")) || (key1 === "focalPoint")) || (key1 === "image")) || (key1 === "imageSide")) || (key1 === "hideTitle")) || (key1 === "imageVisibility"))){
validate64.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data4.formId !== undefined){
let data5 = data4.formId;
const _errs11 = errors;
if(errors === _errs11){
if(errors === _errs11){
if(typeof data5 === "string"){
if(!(formats0.test(data5))){
validate64.errors = [{instancePath:instancePath+"/props/formId",schemaPath:"#/properties/props/properties/formId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate64.errors = [{instancePath:instancePath+"/props/formId",schemaPath:"#/properties/props/properties/formId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid1 = _errs11 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.alt !== undefined){
let data6 = data4.alt;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data6 === "string"){
if(func2(data6) > 500){
validate64.errors = [{instancePath:instancePath+"/props/alt",schemaPath:"#/properties/props/properties/alt/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate64.errors = [{instancePath:instancePath+"/props/alt",schemaPath:"#/properties/props/properties/alt/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs13 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.focalPoint !== undefined){
let data7 = data4.focalPoint;
const _errs15 = errors;
const _errs16 = errors;
if(errors === _errs16){
if(data7 && typeof data7 == "object" && !Array.isArray(data7)){
let missing2;
if(((data7.x === undefined) && (missing2 = "x")) || ((data7.y === undefined) && (missing2 = "y"))){
validate64.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs18 = errors;
for(const key2 in data7){
if(!((key2 === "x") || (key2 === "y"))){
validate64.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs18 === errors){
if(data7.x !== undefined){
let data8 = data7.x;
const _errs19 = errors;
if(errors === _errs19){
if((typeof data8 == "number") && (isFinite(data8))){
if(data8 > 1 || isNaN(data8)){
validate64.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data8 < 0 || isNaN(data8)){
validate64.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate64.errors = [{instancePath:instancePath+"/props/focalPoint/x",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid3 = _errs19 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data7.y !== undefined){
let data9 = data7.y;
const _errs21 = errors;
if(errors === _errs21){
if((typeof data9 == "number") && (isFinite(data9))){
if(data9 > 1 || isNaN(data9)){
validate64.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"}];
return false;
}
else {
if(data9 < 0 || isNaN(data9)){
validate64.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
else {
validate64.errors = [{instancePath:instancePath+"/props/focalPoint/y",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"}];
return false;
}
}
var valid3 = _errs21 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
else {
validate64.errors = [{instancePath:instancePath+"/props/focalPoint",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFocalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid1 = _errs15 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.image !== undefined){
let data10 = data4.image;
const _errs23 = errors;
const _errs24 = errors;
let valid4 = false;
const _errs25 = errors;
if(!(validate25(data10, {instancePath:instancePath+"/props/image",parentData:data4,parentDataProperty:"image",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid0 = _errs25 === errors;
valid4 = valid4 || _valid0;
const _errs26 = errors;
if(data10 !== null){
const err0 = {instancePath:instancePath+"/props/image",schemaPath:"#/properties/props/properties/image/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
var _valid0 = _errs26 === errors;
valid4 = valid4 || _valid0;
if(!valid4){
const err1 = {instancePath:instancePath+"/props/image",schemaPath:"#/properties/props/properties/image/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate64.errors = vErrors;
return false;
}
else {
errors = _errs24;
if(vErrors !== null){
if(_errs24){
vErrors.length = _errs24;
}
else {
vErrors = null;
}
}
}
var valid1 = _errs23 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.imageSide !== undefined){
let data11 = data4.imageSide;
const _errs28 = errors;
if(typeof data11 !== "string"){
validate64.errors = [{instancePath:instancePath+"/props/imageSide",schemaPath:"#/properties/props/properties/imageSide/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data11 === "left") || (data11 === "right"))){
validate64.errors = [{instancePath:instancePath+"/props/imageSide",schemaPath:"#/properties/props/properties/imageSide/enum",keyword:"enum",params:{allowedValues: schema71.properties.props.properties.imageSide.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid1 = _errs28 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.hideTitle !== undefined){
const _errs30 = errors;
if(typeof data4.hideTitle !== "boolean"){
validate64.errors = [{instancePath:instancePath+"/props/hideTitle",schemaPath:"#/properties/props/properties/hideTitle/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid1 = _errs30 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data4.imageVisibility !== undefined){
let data13 = data4.imageVisibility;
const _errs32 = errors;
if(typeof data13 !== "string"){
validate64.errors = [{instancePath:instancePath+"/props/imageVisibility",schemaPath:"#/properties/props/properties/imageVisibility/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data13 === "all") || (data13 === "desktop-only")) || (data13 === "mobile-only"))){
validate64.errors = [{instancePath:instancePath+"/props/imageVisibility",schemaPath:"#/properties/props/properties/imageVisibility/enum",keyword:"enum",params:{allowedValues: schema71.properties.props.properties.imageVisibility.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid1 = _errs32 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
}
}
}
}
else {
validate64.errors = [{instancePath:instancePath+"/props",schemaPath:"#/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate64.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate64.errors = vErrors;
return errors === 0;
}
validate64.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate27(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate27.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
let passing0 = null;
const _errs1 = errors;
if(!(validate28(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate28.errors : vErrors.concat(validate28.errors);
errors = vErrors.length;
}
var _valid0 = _errs1 === errors;
if(_valid0){
valid0 = true;
passing0 = 0;
var props0 = true;
}
const _errs2 = errors;
if(!(validate36(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate36.errors : vErrors.concat(validate36.errors);
errors = vErrors.length;
}
var _valid0 = _errs2 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid0 = true;
passing0 = 1;
if(props0 !== true){
props0 = true;
}
}
const _errs3 = errors;
if(!(validate39(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate39.errors : vErrors.concat(validate39.errors);
errors = vErrors.length;
}
var _valid0 = _errs3 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 2];
}
else {
if(_valid0){
valid0 = true;
passing0 = 2;
if(props0 !== true){
props0 = true;
}
}
const _errs4 = errors;
if(!(validate43(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate43.errors : vErrors.concat(validate43.errors);
errors = vErrors.length;
}
var _valid0 = _errs4 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 3];
}
else {
if(_valid0){
valid0 = true;
passing0 = 3;
if(props0 !== true){
props0 = true;
}
}
const _errs5 = errors;
if(!(validate47(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate47.errors : vErrors.concat(validate47.errors);
errors = vErrors.length;
}
var _valid0 = _errs5 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 4];
}
else {
if(_valid0){
valid0 = true;
passing0 = 4;
if(props0 !== true){
props0 = true;
}
}
const _errs6 = errors;
if(!(validate51(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate51.errors : vErrors.concat(validate51.errors);
errors = vErrors.length;
}
var _valid0 = _errs6 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 5];
}
else {
if(_valid0){
valid0 = true;
passing0 = 5;
if(props0 !== true){
props0 = true;
}
}
const _errs7 = errors;
if(!(validate54(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate54.errors : vErrors.concat(validate54.errors);
errors = vErrors.length;
}
var _valid0 = _errs7 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 6];
}
else {
if(_valid0){
valid0 = true;
passing0 = 6;
if(props0 !== true){
props0 = true;
}
}
const _errs8 = errors;
if(!(validate57(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate57.errors : vErrors.concat(validate57.errors);
errors = vErrors.length;
}
var _valid0 = _errs8 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 7];
}
else {
if(_valid0){
valid0 = true;
passing0 = 7;
if(props0 !== true){
props0 = true;
}
}
const _errs9 = errors;
const _errs10 = errors;
if(errors === _errs10){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.id === undefined) && (missing0 = "id")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.variant === undefined) && (missing0 = "variant"))) || ((data.props === undefined) && (missing0 = "props"))){
const err0 = {instancePath,schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs12 = errors;
for(const key0 in data){
if(!(((((key0 === "id") || (key0 === "type")) || (key0 === "schemaVersion")) || (key0 === "variant")) || (key0 === "props"))){
const err1 = {instancePath,schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs12 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs13 = errors;
if(errors === _errs13){
if(errors === _errs13){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
const err2 = {instancePath:instancePath+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
}
else {
const err3 = {instancePath:instancePath+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
}
}
var valid2 = _errs13 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data.type !== undefined){
const _errs15 = errors;
if("artworkDetails" !== data.type){
const err4 = {instancePath:instancePath+"/type",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/type/const",keyword:"const",params:{allowedValue: "artworkDetails"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
var valid2 = _errs15 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data.schemaVersion !== undefined){
const _errs16 = errors;
if(1 !== data.schemaVersion){
const err5 = {instancePath:instancePath+"/schemaVersion",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
var valid2 = _errs16 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data.variant !== undefined){
let data3 = data.variant;
const _errs17 = errors;
if(typeof data3 !== "string"){
const err6 = {instancePath:instancePath+"/variant",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
if(!(data3 === "standard")){
const err7 = {instancePath:instancePath+"/variant",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/variant/enum",keyword:"enum",params:{allowedValues: schema65.properties.variant.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
var valid2 = _errs17 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data.props !== undefined){
let data4 = data.props;
const _errs19 = errors;
if(errors === _errs19){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
for(const key1 in data4){
const err8 = {instancePath:instancePath+"/props",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
break;
}
}
else {
const err9 = {instancePath:instancePath+"/props",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
var valid2 = _errs19 === errors;
}
else {
var valid2 = true;
}
}
}
}
}
}
}
}
else {
const err10 = {instancePath,schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationArtworkDetailsSection/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
}
var _valid0 = _errs9 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 8];
}
else {
if(_valid0){
valid0 = true;
passing0 = 8;
if(props0 !== true){
props0 = true;
}
}
const _errs22 = errors;
if(!(validate60(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate60.errors : vErrors.concat(validate60.errors);
errors = vErrors.length;
}
var _valid0 = _errs22 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 9];
}
else {
if(_valid0){
valid0 = true;
passing0 = 9;
if(props0 !== true){
props0 = true;
}
}
const _errs23 = errors;
const _errs24 = errors;
if(errors === _errs24){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing1;
if((((((data.id === undefined) && (missing1 = "id")) || ((data.type === undefined) && (missing1 = "type"))) || ((data.schemaVersion === undefined) && (missing1 = "schemaVersion"))) || ((data.variant === undefined) && (missing1 = "variant"))) || ((data.props === undefined) && (missing1 = "props"))){
const err11 = {instancePath,schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
else {
const _errs26 = errors;
for(const key2 in data){
if(!(((((key2 === "id") || (key2 === "type")) || (key2 === "schemaVersion")) || (key2 === "variant")) || (key2 === "props"))){
const err12 = {instancePath,schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
break;
}
}
if(_errs26 === errors){
if(data.id !== undefined){
let data5 = data.id;
const _errs27 = errors;
if(errors === _errs27){
if(errors === _errs27){
if(typeof data5 === "string"){
if(!(formats0.test(data5))){
const err13 = {instancePath:instancePath+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
}
else {
const err14 = {instancePath:instancePath+"/id",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
}
}
var valid4 = _errs27 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.type !== undefined){
const _errs29 = errors;
if("form" !== data.type){
const err15 = {instancePath:instancePath+"/type",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/type/const",keyword:"const",params:{allowedValue: "form"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
var valid4 = _errs29 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.schemaVersion !== undefined){
const _errs30 = errors;
if(1 !== data.schemaVersion){
const err16 = {instancePath:instancePath+"/schemaVersion",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
var valid4 = _errs30 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.variant !== undefined){
let data8 = data.variant;
const _errs31 = errors;
if(typeof data8 !== "string"){
const err17 = {instancePath:instancePath+"/variant",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
if(!(data8 === "default")){
const err18 = {instancePath:instancePath+"/variant",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/variant/enum",keyword:"enum",params:{allowedValues: schema70.properties.variant.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
var valid4 = _errs31 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.props !== undefined){
let data9 = data.props;
const _errs33 = errors;
if(errors === _errs33){
if(data9 && typeof data9 == "object" && !Array.isArray(data9)){
let missing2;
if((data9.formId === undefined) && (missing2 = "formId")){
const err19 = {instancePath:instancePath+"/props",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/props/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
else {
const _errs35 = errors;
for(const key3 in data9){
if(!((key3 === "formId") || (key3 === "hideTitle"))){
const err20 = {instancePath:instancePath+"/props",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
break;
}
}
if(_errs35 === errors){
if(data9.formId !== undefined){
let data10 = data9.formId;
const _errs36 = errors;
if(errors === _errs36){
if(errors === _errs36){
if(typeof data10 === "string"){
if(!(formats0.test(data10))){
const err21 = {instancePath:instancePath+"/props/formId",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/props/properties/formId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
}
else {
const err22 = {instancePath:instancePath+"/props/formId",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/props/properties/formId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
}
}
var valid5 = _errs36 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data9.hideTitle !== undefined){
const _errs38 = errors;
if(typeof data9.hideTitle !== "boolean"){
const err23 = {instancePath:instancePath+"/props/hideTitle",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/props/properties/hideTitle/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
var valid5 = _errs38 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
else {
const err24 = {instancePath:instancePath+"/props",schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
var valid4 = _errs33 === errors;
}
else {
var valid4 = true;
}
}
}
}
}
}
}
}
else {
const err25 = {instancePath,schemaPath:"#/$defs/HomePresentationPublic/$defs/ResolvedPresentationFormSection/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
}
var _valid0 = _errs23 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 10];
}
else {
if(_valid0){
valid0 = true;
passing0 = 10;
if(props0 !== true){
props0 = true;
}
}
const _errs40 = errors;
if(!(validate64(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate64.errors : vErrors.concat(validate64.errors);
errors = vErrors.length;
}
var _valid0 = _errs40 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 11];
}
else {
if(_valid0){
valid0 = true;
passing0 = 11;
if(props0 !== true){
props0 = true;
}
}
}
}
}
}
}
}
}
}
}
}
}
if(!valid0){
const err26 = {instancePath,schemaPath:"#/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
validate27.errors = vErrors;
return false;
}
else {
errors = _errs0;
if(vErrors !== null){
if(_errs0){
vErrors.length = _errs0;
}
else {
vErrors = null;
}
}
}
validate27.errors = vErrors;
evaluated0.props = props0;
return errors === 0;
}
validate27.evaluated = {"dynamicProps":true,"dynamicItems":false};

const schema75 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"scope":{"enum":["public","preview"]},"locale":{"type":"string","minLength":2,"maxLength":35},"services":{"type":"array","maxItems":3,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedService"}},"groups":{"type":"array","maxItems":4,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedGroup"}},"socialLinks":{"type":"array","maxItems":8,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedLink"}},"showLanguageSelector":{"type":"boolean"},"showDescription":{"type":"boolean"},"address":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichText"},{"type":"null"}]},"credit":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichText"},{"type":"null"}],"description":"Optional footer credit. Localized rich text in the draft, resolved to the requested locale in public and preview snapshots. Empty or absent content is hidden; there is no brand default."},"location":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationResolved"}},"required":["schemaVersion","scope","locale","services","groups","socialLinks","showLanguageSelector","showDescription"]};
const schema76 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":"string","minLength":1,"maxLength":160},"description":{"anyOf":[{"type":"string","maxLength":600},{"type":"null"}]},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterDestination"}},"required":["id","title","description","destination"]};
const schema77 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"page"},"href":{"type":"string","format":"uri-reference","pattern":"^/(?!/)","maxLength":4096},"pageKey":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationPageKey"}},"required":["kind","href","pageKey"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"external"},"href":{"type":"string","format":"uri-reference","pattern":"^https://","maxLength":2048}},"required":["kind","href"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"email"},"href":{"type":"string","format":"uri-reference","pattern":"^mailto:","maxLength":270}},"required":["kind","href"]},{"type":"object","additionalProperties":false,"properties":{"kind":{"const":"phone"},"href":{"type":"string","format":"uri-reference","pattern":"^tel:","maxLength":64}},"required":["kind","href"]}]};
const formats74 = /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
const pattern52 = new RegExp("^mailto:", "u");
const pattern53 = new RegExp("^tel:", "u");

function validate70(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate70.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
let passing0 = null;
const _errs1 = errors;
if(errors === _errs1){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((data.kind === undefined) && (missing0 = "kind")) || ((data.href === undefined) && (missing0 = "href"))) || ((data.pageKey === undefined) && (missing0 = "pageKey"))){
const err0 = {instancePath,schemaPath:"#/oneOf/0/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs3 = errors;
for(const key0 in data){
if(!(((key0 === "kind") || (key0 === "href")) || (key0 === "pageKey"))){
const err1 = {instancePath,schemaPath:"#/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs3 === errors){
if(data.kind !== undefined){
const _errs4 = errors;
if("page" !== data.kind){
const err2 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/0/properties/kind/const",keyword:"const",params:{allowedValue: "page"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var valid1 = _errs4 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.href !== undefined){
let data1 = data.href;
const _errs5 = errors;
if(errors === _errs5){
if(errors === _errs5){
if(typeof data1 === "string"){
if(func2(data1) > 4096){
const err3 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/0/properties/href/maxLength",keyword:"maxLength",params:{limit: 4096},message:"must NOT have more than 4096 characters"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
else {
if(!pattern41.test(data1)){
const err4 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/0/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?!/)"},message:"must match pattern \""+"^/(?!/)"+"\""};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
else {
if(!(formats74.test(data1))){
const err5 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/0/properties/href/format",keyword:"format",params:{format: "uri-reference"},message:"must match format \""+"uri-reference"+"\""};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
}
}
else {
const err6 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/0/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
}
var valid1 = _errs5 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.pageKey !== undefined){
let data2 = data.pageKey;
const _errs7 = errors;
if(typeof data2 !== "string"){
const err7 = {instancePath:instancePath+"/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationPageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
if(!(((((((((data2 === "home") || (data2 === "news")) || (data2 === "artworks")) || (data2 === "exhibitions")) || (data2 === "publications")) || (data2 === "expertise")) || (data2 === "contact")) || (data2 === "artworkDetail")) || (data2 === "galerist"))){
const err8 = {instancePath:instancePath+"/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationPageKey/enum",keyword:"enum",params:{allowedValues: schema34.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
var valid1 = _errs7 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
else {
const err9 = {instancePath,schemaPath:"#/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
var _valid0 = _errs1 === errors;
if(_valid0){
valid0 = true;
passing0 = 0;
var props0 = true;
}
const _errs10 = errors;
if(errors === _errs10){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing1;
if(((data.kind === undefined) && (missing1 = "kind")) || ((data.href === undefined) && (missing1 = "href"))){
const err10 = {instancePath,schemaPath:"#/oneOf/1/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
else {
const _errs12 = errors;
for(const key1 in data){
if(!((key1 === "kind") || (key1 === "href"))){
const err11 = {instancePath,schemaPath:"#/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
break;
}
}
if(_errs12 === errors){
if(data.kind !== undefined){
const _errs13 = errors;
if("external" !== data.kind){
const err12 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/1/properties/kind/const",keyword:"const",params:{allowedValue: "external"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
var valid3 = _errs13 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data.href !== undefined){
let data4 = data.href;
const _errs14 = errors;
if(errors === _errs14){
if(errors === _errs14){
if(typeof data4 === "string"){
if(func2(data4) > 2048){
const err13 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/1/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
else {
if(!pattern42.test(data4)){
const err14 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/1/properties/href/pattern",keyword:"pattern",params:{pattern: "^https://"},message:"must match pattern \""+"^https://"+"\""};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
else {
if(!(formats74.test(data4))){
const err15 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/1/properties/href/format",keyword:"format",params:{format: "uri-reference"},message:"must match format \""+"uri-reference"+"\""};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
}
}
}
else {
const err16 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/1/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
}
}
var valid3 = _errs14 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
else {
const err17 = {instancePath,schemaPath:"#/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
}
var _valid0 = _errs10 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid0 = true;
passing0 = 1;
if(props0 !== true){
props0 = true;
}
}
const _errs16 = errors;
if(errors === _errs16){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing2;
if(((data.kind === undefined) && (missing2 = "kind")) || ((data.href === undefined) && (missing2 = "href"))){
const err18 = {instancePath,schemaPath:"#/oneOf/2/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
else {
const _errs18 = errors;
for(const key2 in data){
if(!((key2 === "kind") || (key2 === "href"))){
const err19 = {instancePath,schemaPath:"#/oneOf/2/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
break;
}
}
if(_errs18 === errors){
if(data.kind !== undefined){
const _errs19 = errors;
if("email" !== data.kind){
const err20 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/2/properties/kind/const",keyword:"const",params:{allowedValue: "email"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
var valid4 = _errs19 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data.href !== undefined){
let data6 = data.href;
const _errs20 = errors;
if(errors === _errs20){
if(errors === _errs20){
if(typeof data6 === "string"){
if(func2(data6) > 270){
const err21 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/2/properties/href/maxLength",keyword:"maxLength",params:{limit: 270},message:"must NOT have more than 270 characters"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
else {
if(!pattern52.test(data6)){
const err22 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/2/properties/href/pattern",keyword:"pattern",params:{pattern: "^mailto:"},message:"must match pattern \""+"^mailto:"+"\""};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
else {
if(!(formats74.test(data6))){
const err23 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/2/properties/href/format",keyword:"format",params:{format: "uri-reference"},message:"must match format \""+"uri-reference"+"\""};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
}
}
}
else {
const err24 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/2/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
}
var valid4 = _errs20 === errors;
}
else {
var valid4 = true;
}
}
}
}
}
else {
const err25 = {instancePath,schemaPath:"#/oneOf/2/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
}
var _valid0 = _errs16 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 2];
}
else {
if(_valid0){
valid0 = true;
passing0 = 2;
if(props0 !== true){
props0 = true;
}
}
const _errs22 = errors;
if(errors === _errs22){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing3;
if(((data.kind === undefined) && (missing3 = "kind")) || ((data.href === undefined) && (missing3 = "href"))){
const err26 = {instancePath,schemaPath:"#/oneOf/3/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
else {
const _errs24 = errors;
for(const key3 in data){
if(!((key3 === "kind") || (key3 === "href"))){
const err27 = {instancePath,schemaPath:"#/oneOf/3/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
break;
}
}
if(_errs24 === errors){
if(data.kind !== undefined){
const _errs25 = errors;
if("phone" !== data.kind){
const err28 = {instancePath:instancePath+"/kind",schemaPath:"#/oneOf/3/properties/kind/const",keyword:"const",params:{allowedValue: "phone"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
var valid5 = _errs25 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data.href !== undefined){
let data8 = data.href;
const _errs26 = errors;
if(errors === _errs26){
if(errors === _errs26){
if(typeof data8 === "string"){
if(func2(data8) > 64){
const err29 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/3/properties/href/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
else {
if(!pattern53.test(data8)){
const err30 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/3/properties/href/pattern",keyword:"pattern",params:{pattern: "^tel:"},message:"must match pattern \""+"^tel:"+"\""};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
else {
if(!(formats74.test(data8))){
const err31 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/3/properties/href/format",keyword:"format",params:{format: "uri-reference"},message:"must match format \""+"uri-reference"+"\""};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
}
}
else {
const err32 = {instancePath:instancePath+"/href",schemaPath:"#/oneOf/3/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
}
}
var valid5 = _errs26 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
else {
const err33 = {instancePath,schemaPath:"#/oneOf/3/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
}
var _valid0 = _errs22 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 3];
}
else {
if(_valid0){
valid0 = true;
passing0 = 3;
if(props0 !== true){
props0 = true;
}
}
}
}
}
if(!valid0){
const err34 = {instancePath,schemaPath:"#/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
validate70.errors = vErrors;
return false;
}
else {
errors = _errs0;
if(vErrors !== null){
if(_errs0){
vErrors.length = _errs0;
}
else {
vErrors = null;
}
}
}
validate70.errors = vErrors;
evaluated0.props = props0;
return errors === 0;
}
validate70.evaluated = {"dynamicProps":true,"dynamicItems":false};


function validate69(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate69.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((data.id === undefined) && (missing0 = "id")) || ((data.title === undefined) && (missing0 = "title"))) || ((data.description === undefined) && (missing0 = "description"))) || ((data.destination === undefined) && (missing0 = "destination"))){
validate69.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((((key0 === "id") || (key0 === "title")) || (key0 === "description")) || (key0 === "destination"))){
validate69.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate69.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate69.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.title !== undefined){
let data1 = data.title;
const _errs4 = errors;
if(errors === _errs4){
if(typeof data1 === "string"){
if(func2(data1) > 160){
validate69.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data1) < 1){
validate69.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate69.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.description !== undefined){
let data2 = data.description;
const _errs6 = errors;
const _errs7 = errors;
let valid1 = false;
const _errs8 = errors;
if(errors === _errs8){
if(typeof data2 === "string"){
if(func2(data2) > 600){
const err0 = {instancePath:instancePath+"/description",schemaPath:"#/properties/description/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 600},message:"must NOT have more than 600 characters"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
}
else {
const err1 = {instancePath:instancePath+"/description",schemaPath:"#/properties/description/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
}
}
var _valid0 = _errs8 === errors;
valid1 = valid1 || _valid0;
const _errs10 = errors;
if(data2 !== null){
const err2 = {instancePath:instancePath+"/description",schemaPath:"#/properties/description/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var _valid0 = _errs10 === errors;
valid1 = valid1 || _valid0;
if(!valid1){
const err3 = {instancePath:instancePath+"/description",schemaPath:"#/properties/description/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
validate69.errors = vErrors;
return false;
}
else {
errors = _errs7;
if(vErrors !== null){
if(_errs7){
vErrors.length = _errs7;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.destination !== undefined){
const _errs12 = errors;
if(!(validate70(data.destination, {instancePath:instancePath+"/destination",parentData:data,parentDataProperty:"destination",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate70.errors : vErrors.concat(validate70.errors);
errors = vErrors.length;
}
var valid0 = _errs12 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
else {
validate69.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate69.errors = vErrors;
return errors === 0;
}
validate69.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema79 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":"string","minLength":1,"maxLength":160},"links":{"type":"array","minItems":1,"maxItems":12,"items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterResolvedLink"}}},"required":["id","title","links"]};
const schema80 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","minLength":1,"maxLength":600},"destination":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterDestination"}},"required":["id","label","destination"]};

function validate74(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate74.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((data.id === undefined) && (missing0 = "id")) || ((data.label === undefined) && (missing0 = "label"))) || ((data.destination === undefined) && (missing0 = "destination"))){
validate74.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((key0 === "id") || (key0 === "label")) || (key0 === "destination"))){
validate74.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate74.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate74.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.label !== undefined){
let data1 = data.label;
const _errs4 = errors;
if(errors === _errs4){
if(typeof data1 === "string"){
if(func2(data1) > 600){
validate74.errors = [{instancePath:instancePath+"/label",schemaPath:"#/properties/label/maxLength",keyword:"maxLength",params:{limit: 600},message:"must NOT have more than 600 characters"}];
return false;
}
else {
if(func2(data1) < 1){
validate74.errors = [{instancePath:instancePath+"/label",schemaPath:"#/properties/label/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate74.errors = [{instancePath:instancePath+"/label",schemaPath:"#/properties/label/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.destination !== undefined){
const _errs6 = errors;
if(!(validate70(data.destination, {instancePath:instancePath+"/destination",parentData:data,parentDataProperty:"destination",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate70.errors : vErrors.concat(validate70.errors);
errors = vErrors.length;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
else {
validate74.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate74.errors = vErrors;
return errors === 0;
}
validate74.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate73(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate73.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((data.id === undefined) && (missing0 = "id")) || ((data.title === undefined) && (missing0 = "title"))) || ((data.links === undefined) && (missing0 = "links"))){
validate73.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((key0 === "id") || (key0 === "title")) || (key0 === "links"))){
validate73.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.id !== undefined){
let data0 = data.id;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate73.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate73.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.title !== undefined){
let data1 = data.title;
const _errs4 = errors;
if(errors === _errs4){
if(typeof data1 === "string"){
if(func2(data1) > 160){
validate73.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data1) < 1){
validate73.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate73.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.links !== undefined){
let data2 = data.links;
const _errs6 = errors;
if(errors === _errs6){
if(Array.isArray(data2)){
if(data2.length > 12){
validate73.errors = [{instancePath:instancePath+"/links",schemaPath:"#/properties/links/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
return false;
}
else {
if(data2.length < 1){
validate73.errors = [{instancePath:instancePath+"/links",schemaPath:"#/properties/links/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data2.length;
for(let i0=0; i0<len0; i0++){
const _errs8 = errors;
if(!(validate74(data2[i0], {instancePath:instancePath+"/links/" + i0,parentData:data2,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate74.errors : vErrors.concat(validate74.errors);
errors = vErrors.length;
}
var valid1 = _errs8 === errors;
if(!valid1){
break;
}
}
}
}
}
else {
validate73.errors = [{instancePath:instancePath+"/links",schemaPath:"#/properties/links/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
else {
validate73.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate73.errors = vErrors;
return errors === 0;
}
validate73.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema81 = {"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type","content"]};
const schema82 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichNode"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]};
const schema83 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]};
const pattern54 = new RegExp("^(?:https://|/(?!/)|#|mailto:|tel:)", "u");
const wrapper0 = {validate: validate80};

function validate80(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate80.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
let passing0 = null;
const _errs1 = errors;
if(errors === _errs1){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((data.type === undefined) && (missing0 = "type")) || ((data.text === undefined) && (missing0 = "text"))){
const err0 = {instancePath,schemaPath:"#/oneOf/0/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs3 = errors;
for(const key0 in data){
if(!(((key0 === "type") || (key0 === "text")) || (key0 === "marks"))){
const err1 = {instancePath,schemaPath:"#/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs3 === errors){
if(data.type !== undefined){
const _errs4 = errors;
if("text" !== data.type){
const err2 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/0/properties/type/const",keyword:"const",params:{allowedValue: "text"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var valid1 = _errs4 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.text !== undefined){
let data1 = data.text;
const _errs5 = errors;
if(errors === _errs5){
if(typeof data1 === "string"){
if(func2(data1) > 131072){
const err3 = {instancePath:instancePath+"/text",schemaPath:"#/oneOf/0/properties/text/maxLength",keyword:"maxLength",params:{limit: 131072},message:"must NOT have more than 131072 characters"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
else {
if(func2(data1) < 1){
const err4 = {instancePath:instancePath+"/text",schemaPath:"#/oneOf/0/properties/text/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
}
}
else {
const err5 = {instancePath:instancePath+"/text",schemaPath:"#/oneOf/0/properties/text/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
var valid1 = _errs5 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.marks !== undefined){
let data2 = data.marks;
const _errs7 = errors;
if(errors === _errs7){
if(Array.isArray(data2)){
if(data2.length > 3){
const err6 = {instancePath:instancePath+"/marks",schemaPath:"#/oneOf/0/properties/marks/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
else {
var valid2 = true;
const len0 = data2.length;
for(let i0=0; i0<len0; i0++){
let data3 = data2[i0];
const _errs9 = errors;
const _errs11 = errors;
let valid4 = false;
let passing1 = null;
const _errs12 = errors;
if(errors === _errs12){
if(data3 && typeof data3 == "object" && !Array.isArray(data3)){
let missing1;
if((data3.type === undefined) && (missing1 = "type")){
const err7 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/0/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
else {
const _errs14 = errors;
for(const key1 in data3){
if(!(key1 === "type")){
const err8 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
break;
}
}
if(_errs14 === errors){
if(data3.type !== undefined){
let data4 = data3.type;
if(!((data4 === "bold") || (data4 === "italic"))){
const err9 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/0/properties/type/enum",keyword:"enum",params:{allowedValues: schema83.oneOf[0].properties.type.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
}
}
}
else {
const err10 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
}
var _valid1 = _errs12 === errors;
if(_valid1){
valid4 = true;
passing1 = 0;
var props0 = true;
}
const _errs16 = errors;
if(errors === _errs16){
if(data3 && typeof data3 == "object" && !Array.isArray(data3)){
let missing2;
if(((data3.type === undefined) && (missing2 = "type")) || ((data3.attrs === undefined) && (missing2 = "attrs"))){
const err11 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
else {
const _errs18 = errors;
for(const key2 in data3){
if(!((key2 === "type") || (key2 === "attrs"))){
const err12 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
break;
}
}
if(_errs18 === errors){
if(data3.type !== undefined){
const _errs19 = errors;
if("link" !== data3.type){
const err13 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/properties/type/const",keyword:"const",params:{allowedValue: "link"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
var valid6 = _errs19 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data3.attrs !== undefined){
let data6 = data3.attrs;
const _errs20 = errors;
if(errors === _errs20){
if(data6 && typeof data6 == "object" && !Array.isArray(data6)){
let missing3;
if((data6.href === undefined) && (missing3 = "href")){
const err14 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/properties/attrs/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
else {
const _errs22 = errors;
for(const key3 in data6){
if(!(key3 === "href")){
const err15 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/properties/attrs/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
break;
}
}
if(_errs22 === errors){
if(data6.href !== undefined){
let data7 = data6.href;
const _errs23 = errors;
if(errors === _errs23){
if(typeof data7 === "string"){
if(func2(data7) > 2048){
const err16 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/properties/attrs/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
else {
if(!pattern54.test(data7)){
const err17 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/properties/attrs/properties/href/pattern",keyword:"pattern",params:{pattern: "^(?:https://|/(?!/)|#|mailto:|tel:)"},message:"must match pattern \""+"^(?:https://|/(?!/)|#|mailto:|tel:)"+"\""};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
}
}
else {
const err18 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/properties/attrs/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
}
}
}
}
}
else {
const err19 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/properties/attrs/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
}
var valid6 = _errs20 === errors;
}
else {
var valid6 = true;
}
}
}
}
}
else {
const err20 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
}
var _valid1 = _errs16 === errors;
if(_valid1 && valid4){
valid4 = false;
passing1 = [passing1, 1];
}
else {
if(_valid1){
valid4 = true;
passing1 = 1;
if(props0 !== true){
props0 = true;
}
}
}
if(!valid4){
const err21 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterRichMark/oneOf",keyword:"oneOf",params:{passingSchemas: passing1},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
else {
errors = _errs11;
if(vErrors !== null){
if(_errs11){
vErrors.length = _errs11;
}
else {
vErrors = null;
}
}
}
var valid2 = _errs9 === errors;
if(!valid2){
break;
}
}
}
}
else {
const err22 = {instancePath:instancePath+"/marks",schemaPath:"#/oneOf/0/properties/marks/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
}
var valid1 = _errs7 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
else {
const err23 = {instancePath,schemaPath:"#/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
}
var _valid0 = _errs1 === errors;
if(_valid0){
valid0 = true;
passing0 = 0;
var props1 = true;
}
const _errs25 = errors;
if(errors === _errs25){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing4;
if(((data.type === undefined) && (missing4 = "type")) || ((data.attrs === undefined) && (missing4 = "attrs"))){
const err24 = {instancePath,schemaPath:"#/oneOf/1/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
else {
const _errs27 = errors;
for(const key4 in data){
if(!(((key4 === "type") || (key4 === "attrs")) || (key4 === "content"))){
const err25 = {instancePath,schemaPath:"#/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
break;
}
}
if(_errs27 === errors){
if(data.type !== undefined){
const _errs28 = errors;
if("heading" !== data.type){
const err26 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/1/properties/type/const",keyword:"const",params:{allowedValue: "heading"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
var valid8 = _errs28 === errors;
}
else {
var valid8 = true;
}
if(valid8){
if(data.attrs !== undefined){
let data9 = data.attrs;
const _errs29 = errors;
if(errors === _errs29){
if(data9 && typeof data9 == "object" && !Array.isArray(data9)){
let missing5;
if((data9.level === undefined) && (missing5 = "level")){
const err27 = {instancePath:instancePath+"/attrs",schemaPath:"#/oneOf/1/properties/attrs/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
else {
const _errs31 = errors;
for(const key5 in data9){
if(!(key5 === "level")){
const err28 = {instancePath:instancePath+"/attrs",schemaPath:"#/oneOf/1/properties/attrs/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
break;
}
}
if(_errs31 === errors){
if(data9.level !== undefined){
let data10 = data9.level;
if(!((data10 === 2) || (data10 === 3))){
const err29 = {instancePath:instancePath+"/attrs/level",schemaPath:"#/oneOf/1/properties/attrs/properties/level/enum",keyword:"enum",params:{allowedValues: schema82.oneOf[1].properties.attrs.properties.level.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
}
}
}
}
else {
const err30 = {instancePath:instancePath+"/attrs",schemaPath:"#/oneOf/1/properties/attrs/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
}
var valid8 = _errs29 === errors;
}
else {
var valid8 = true;
}
if(valid8){
if(data.content !== undefined){
let data11 = data.content;
const _errs33 = errors;
if(errors === _errs33){
if(Array.isArray(data11)){
if(data11.length > 10000){
const err31 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/1/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
else {
var valid10 = true;
const len1 = data11.length;
for(let i1=0; i1<len1; i1++){
const _errs35 = errors;
if(!(wrapper0.validate(data11[i1], {instancePath:instancePath+"/content/" + i1,parentData:data11,parentDataProperty:i1,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? wrapper0.validate.errors : vErrors.concat(wrapper0.validate.errors);
errors = vErrors.length;
}
var valid10 = _errs35 === errors;
if(!valid10){
break;
}
}
}
}
else {
const err32 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/1/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
}
var valid8 = _errs33 === errors;
}
else {
var valid8 = true;
}
}
}
}
}
}
else {
const err33 = {instancePath,schemaPath:"#/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
}
var _valid0 = _errs25 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid0 = true;
passing0 = 1;
if(props1 !== true){
props1 = true;
}
}
const _errs36 = errors;
if(errors === _errs36){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing6;
if((data.type === undefined) && (missing6 = "type")){
const err34 = {instancePath,schemaPath:"#/oneOf/2/required",keyword:"required",params:{missingProperty: missing6},message:"must have required property '"+missing6+"'"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
}
else {
const _errs38 = errors;
for(const key6 in data){
if(!((key6 === "type") || (key6 === "content"))){
const err35 = {instancePath,schemaPath:"#/oneOf/2/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key6},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
break;
}
}
if(_errs38 === errors){
if(data.type !== undefined){
let data13 = data.type;
const _errs39 = errors;
if(!(((((data13 === "paragraph") || (data13 === "bulletList")) || (data13 === "orderedList")) || (data13 === "listItem")) || (data13 === "blockquote"))){
const err36 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/2/properties/type/enum",keyword:"enum",params:{allowedValues: schema82.oneOf[2].properties.type.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err36];
}
else {
vErrors.push(err36);
}
errors++;
}
var valid11 = _errs39 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data.content !== undefined){
let data14 = data.content;
const _errs40 = errors;
if(errors === _errs40){
if(Array.isArray(data14)){
if(data14.length > 10000){
const err37 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/2/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"};
if(vErrors === null){
vErrors = [err37];
}
else {
vErrors.push(err37);
}
errors++;
}
else {
var valid12 = true;
const len2 = data14.length;
for(let i2=0; i2<len2; i2++){
const _errs42 = errors;
if(!(wrapper0.validate(data14[i2], {instancePath:instancePath+"/content/" + i2,parentData:data14,parentDataProperty:i2,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? wrapper0.validate.errors : vErrors.concat(wrapper0.validate.errors);
errors = vErrors.length;
}
var valid12 = _errs42 === errors;
if(!valid12){
break;
}
}
}
}
else {
const err38 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/2/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err38];
}
else {
vErrors.push(err38);
}
errors++;
}
}
var valid11 = _errs40 === errors;
}
else {
var valid11 = true;
}
}
}
}
}
else {
const err39 = {instancePath,schemaPath:"#/oneOf/2/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err39];
}
else {
vErrors.push(err39);
}
errors++;
}
}
var _valid0 = _errs36 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 2];
}
else {
if(_valid0){
valid0 = true;
passing0 = 2;
if(props1 !== true){
props1 = true;
}
}
const _errs43 = errors;
if(errors === _errs43){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing7;
if((data.type === undefined) && (missing7 = "type")){
const err40 = {instancePath,schemaPath:"#/oneOf/3/required",keyword:"required",params:{missingProperty: missing7},message:"must have required property '"+missing7+"'"};
if(vErrors === null){
vErrors = [err40];
}
else {
vErrors.push(err40);
}
errors++;
}
else {
const _errs45 = errors;
for(const key7 in data){
if(!(key7 === "type")){
const err41 = {instancePath,schemaPath:"#/oneOf/3/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key7},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err41];
}
else {
vErrors.push(err41);
}
errors++;
break;
}
}
if(_errs45 === errors){
if(data.type !== undefined){
if("hardBreak" !== data.type){
const err42 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/3/properties/type/const",keyword:"const",params:{allowedValue: "hardBreak"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err42];
}
else {
vErrors.push(err42);
}
errors++;
}
}
}
}
}
else {
const err43 = {instancePath,schemaPath:"#/oneOf/3/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err43];
}
else {
vErrors.push(err43);
}
errors++;
}
}
var _valid0 = _errs43 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 3];
}
else {
if(_valid0){
valid0 = true;
passing0 = 3;
if(props1 !== true){
props1 = true;
}
}
}
}
}
if(!valid0){
const err44 = {instancePath,schemaPath:"#/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err44];
}
else {
vErrors.push(err44);
}
errors++;
validate80.errors = vErrors;
return false;
}
else {
errors = _errs0;
if(vErrors !== null){
if(_errs0){
vErrors.length = _errs0;
}
else {
vErrors = null;
}
}
}
validate80.errors = vErrors;
evaluated0.props = props1;
return errors === 0;
}
validate80.evaluated = {"dynamicProps":true,"dynamicItems":false};


function validate79(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate79.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((data.type === undefined) && (missing0 = "type")) || ((data.content === undefined) && (missing0 = "content"))){
validate79.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((key0 === "type") || (key0 === "content"))){
validate79.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.type !== undefined){
const _errs2 = errors;
if("doc" !== data.type){
validate79.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "doc"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.content !== undefined){
let data1 = data.content;
const _errs3 = errors;
if(errors === _errs3){
if(Array.isArray(data1)){
if(data1.length > 10000){
validate79.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data1.length;
for(let i0=0; i0<len0; i0++){
const _errs5 = errors;
if(!(validate80(data1[i0], {instancePath:instancePath+"/content/" + i0,parentData:data1,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate80.errors : vErrors.concat(validate80.errors);
errors = vErrors.length;
}
var valid1 = _errs5 === errors;
if(!valid1){
break;
}
}
}
}
else {
validate79.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs3 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
else {
validate79.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate79.errors = vErrors;
return errors === 0;
}
validate79.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema84 = {"type":"object","additionalProperties":false,"required":["contractVersion","addressLines","query","precision","showMap","confirmed"],"properties":{"contractVersion":{"const":1},"addressLines":{"type":"array","minItems":1,"maxItems":5,"items":{"type":"string","minLength":1,"maxLength":200}},"query":{"type":"string","maxLength":810},"precision":{"anyOf":[{"$ref":"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision"},{"type":"null"}]},"showMap":{"type":"boolean"},"confirmed":{"type":"boolean"}}};
const schema85 = {"type":"object","additionalProperties":false,"required":["latitude","longitude"],"properties":{"latitude":{"type":"number","minimum":-90,"maximum":90},"longitude":{"type":"number","minimum":-180,"maximum":180}}};

function validate84(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate84.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((data.contractVersion === undefined) && (missing0 = "contractVersion")) || ((data.addressLines === undefined) && (missing0 = "addressLines"))) || ((data.query === undefined) && (missing0 = "query"))) || ((data.precision === undefined) && (missing0 = "precision"))) || ((data.showMap === undefined) && (missing0 = "showMap"))) || ((data.confirmed === undefined) && (missing0 = "confirmed"))){
validate84.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((((((key0 === "contractVersion") || (key0 === "addressLines")) || (key0 === "query")) || (key0 === "precision")) || (key0 === "showMap")) || (key0 === "confirmed"))){
validate84.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.contractVersion !== undefined){
const _errs2 = errors;
if(1 !== data.contractVersion){
validate84.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.addressLines !== undefined){
let data1 = data.addressLines;
const _errs3 = errors;
if(errors === _errs3){
if(Array.isArray(data1)){
if(data1.length > 5){
validate84.errors = [{instancePath:instancePath+"/addressLines",schemaPath:"#/properties/addressLines/maxItems",keyword:"maxItems",params:{limit: 5},message:"must NOT have more than 5 items"}];
return false;
}
else {
if(data1.length < 1){
validate84.errors = [{instancePath:instancePath+"/addressLines",schemaPath:"#/properties/addressLines/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data1.length;
for(let i0=0; i0<len0; i0++){
let data2 = data1[i0];
const _errs5 = errors;
if(errors === _errs5){
if(typeof data2 === "string"){
if(func2(data2) > 200){
validate84.errors = [{instancePath:instancePath+"/addressLines/" + i0,schemaPath:"#/properties/addressLines/items/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"}];
return false;
}
else {
if(func2(data2) < 1){
validate84.errors = [{instancePath:instancePath+"/addressLines/" + i0,schemaPath:"#/properties/addressLines/items/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate84.errors = [{instancePath:instancePath+"/addressLines/" + i0,schemaPath:"#/properties/addressLines/items/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs5 === errors;
if(!valid1){
break;
}
}
}
}
}
else {
validate84.errors = [{instancePath:instancePath+"/addressLines",schemaPath:"#/properties/addressLines/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs3 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.query !== undefined){
let data3 = data.query;
const _errs7 = errors;
if(errors === _errs7){
if(typeof data3 === "string"){
if(func2(data3) > 810){
validate84.errors = [{instancePath:instancePath+"/query",schemaPath:"#/properties/query/maxLength",keyword:"maxLength",params:{limit: 810},message:"must NOT have more than 810 characters"}];
return false;
}
}
else {
validate84.errors = [{instancePath:instancePath+"/query",schemaPath:"#/properties/query/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs7 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.precision !== undefined){
let data4 = data.precision;
const _errs9 = errors;
const _errs10 = errors;
let valid2 = false;
const _errs11 = errors;
const _errs12 = errors;
if(errors === _errs12){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
let missing1;
if(((data4.latitude === undefined) && (missing1 = "latitude")) || ((data4.longitude === undefined) && (missing1 = "longitude"))){
const err0 = {instancePath:instancePath+"/precision",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs14 = errors;
for(const key1 in data4){
if(!((key1 === "latitude") || (key1 === "longitude"))){
const err1 = {instancePath:instancePath+"/precision",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs14 === errors){
if(data4.latitude !== undefined){
let data5 = data4.latitude;
const _errs15 = errors;
if(errors === _errs15){
if((typeof data5 == "number") && (isFinite(data5))){
if(data5 > 90 || isNaN(data5)){
const err2 = {instancePath:instancePath+"/precision/latitude",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/properties/latitude/maximum",keyword:"maximum",params:{comparison: "<=", limit: 90},message:"must be <= 90"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
else {
if(data5 < -90 || isNaN(data5)){
const err3 = {instancePath:instancePath+"/precision/latitude",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/properties/latitude/minimum",keyword:"minimum",params:{comparison: ">=", limit: -90},message:"must be >= -90"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
}
}
else {
const err4 = {instancePath:instancePath+"/precision/latitude",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/properties/latitude/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
}
var valid4 = _errs15 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data4.longitude !== undefined){
let data6 = data4.longitude;
const _errs17 = errors;
if(errors === _errs17){
if((typeof data6 == "number") && (isFinite(data6))){
if(data6 > 180 || isNaN(data6)){
const err5 = {instancePath:instancePath+"/precision/longitude",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/properties/longitude/maximum",keyword:"maximum",params:{comparison: "<=", limit: 180},message:"must be <= 180"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
else {
if(data6 < -180 || isNaN(data6)){
const err6 = {instancePath:instancePath+"/precision/longitude",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/properties/longitude/minimum",keyword:"minimum",params:{comparison: ">=", limit: -180},message:"must be >= -180"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
}
else {
const err7 = {instancePath:instancePath+"/precision/longitude",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/properties/longitude/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
var valid4 = _errs17 === errors;
}
else {
var valid4 = true;
}
}
}
}
}
else {
const err8 = {instancePath:instancePath+"/precision",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationFooterLocationPrecision/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
}
var _valid0 = _errs11 === errors;
valid2 = valid2 || _valid0;
const _errs19 = errors;
if(data4 !== null){
const err9 = {instancePath:instancePath+"/precision",schemaPath:"#/properties/precision/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
var _valid0 = _errs19 === errors;
valid2 = valid2 || _valid0;
if(!valid2){
const err10 = {instancePath:instancePath+"/precision",schemaPath:"#/properties/precision/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
validate84.errors = vErrors;
return false;
}
else {
errors = _errs10;
if(vErrors !== null){
if(_errs10){
vErrors.length = _errs10;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs9 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.showMap !== undefined){
const _errs21 = errors;
if(typeof data.showMap !== "boolean"){
validate84.errors = [{instancePath:instancePath+"/showMap",schemaPath:"#/properties/showMap/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid0 = _errs21 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.confirmed !== undefined){
const _errs23 = errors;
if(typeof data.confirmed !== "boolean"){
validate84.errors = [{instancePath:instancePath+"/confirmed",schemaPath:"#/properties/confirmed/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid0 = _errs23 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
}
else {
validate84.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate84.errors = vErrors;
return errors === 0;
}
validate84.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate68(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate68.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((((data.schemaVersion === undefined) && (missing0 = "schemaVersion")) || ((data.scope === undefined) && (missing0 = "scope"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.services === undefined) && (missing0 = "services"))) || ((data.groups === undefined) && (missing0 = "groups"))) || ((data.socialLinks === undefined) && (missing0 = "socialLinks"))) || ((data.showLanguageSelector === undefined) && (missing0 = "showLanguageSelector"))) || ((data.showDescription === undefined) && (missing0 = "showDescription"))){
validate68.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema75.properties, key0))){
validate68.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.schemaVersion !== undefined){
const _errs2 = errors;
if(1 !== data.schemaVersion){
validate68.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.scope !== undefined){
let data1 = data.scope;
const _errs3 = errors;
if(!((data1 === "public") || (data1 === "preview"))){
validate68.errors = [{instancePath:instancePath+"/scope",schemaPath:"#/properties/scope/enum",keyword:"enum",params:{allowedValues: schema75.properties.scope.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs3 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.locale !== undefined){
let data2 = data.locale;
const _errs4 = errors;
if(errors === _errs4){
if(typeof data2 === "string"){
if(func2(data2) > 35){
validate68.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(func2(data2) < 2){
validate68.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/minLength",keyword:"minLength",params:{limit: 2},message:"must NOT have fewer than 2 characters"}];
return false;
}
}
}
else {
validate68.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.services !== undefined){
let data3 = data.services;
const _errs6 = errors;
if(errors === _errs6){
if(Array.isArray(data3)){
if(data3.length > 3){
validate68.errors = [{instancePath:instancePath+"/services",schemaPath:"#/properties/services/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data3.length;
for(let i0=0; i0<len0; i0++){
const _errs8 = errors;
if(!(validate69(data3[i0], {instancePath:instancePath+"/services/" + i0,parentData:data3,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate69.errors : vErrors.concat(validate69.errors);
errors = vErrors.length;
}
var valid1 = _errs8 === errors;
if(!valid1){
break;
}
}
}
}
else {
validate68.errors = [{instancePath:instancePath+"/services",schemaPath:"#/properties/services/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.groups !== undefined){
let data5 = data.groups;
const _errs9 = errors;
if(errors === _errs9){
if(Array.isArray(data5)){
if(data5.length > 4){
validate68.errors = [{instancePath:instancePath+"/groups",schemaPath:"#/properties/groups/maxItems",keyword:"maxItems",params:{limit: 4},message:"must NOT have more than 4 items"}];
return false;
}
else {
var valid2 = true;
const len1 = data5.length;
for(let i1=0; i1<len1; i1++){
const _errs11 = errors;
if(!(validate73(data5[i1], {instancePath:instancePath+"/groups/" + i1,parentData:data5,parentDataProperty:i1,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate73.errors : vErrors.concat(validate73.errors);
errors = vErrors.length;
}
var valid2 = _errs11 === errors;
if(!valid2){
break;
}
}
}
}
else {
validate68.errors = [{instancePath:instancePath+"/groups",schemaPath:"#/properties/groups/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs9 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.socialLinks !== undefined){
let data7 = data.socialLinks;
const _errs12 = errors;
if(errors === _errs12){
if(Array.isArray(data7)){
if(data7.length > 8){
validate68.errors = [{instancePath:instancePath+"/socialLinks",schemaPath:"#/properties/socialLinks/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"}];
return false;
}
else {
var valid3 = true;
const len2 = data7.length;
for(let i2=0; i2<len2; i2++){
const _errs14 = errors;
if(!(validate74(data7[i2], {instancePath:instancePath+"/socialLinks/" + i2,parentData:data7,parentDataProperty:i2,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate74.errors : vErrors.concat(validate74.errors);
errors = vErrors.length;
}
var valid3 = _errs14 === errors;
if(!valid3){
break;
}
}
}
}
else {
validate68.errors = [{instancePath:instancePath+"/socialLinks",schemaPath:"#/properties/socialLinks/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs12 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.showLanguageSelector !== undefined){
const _errs15 = errors;
if(typeof data.showLanguageSelector !== "boolean"){
validate68.errors = [{instancePath:instancePath+"/showLanguageSelector",schemaPath:"#/properties/showLanguageSelector/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid0 = _errs15 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.showDescription !== undefined){
const _errs17 = errors;
if(typeof data.showDescription !== "boolean"){
validate68.errors = [{instancePath:instancePath+"/showDescription",schemaPath:"#/properties/showDescription/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid0 = _errs17 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.address !== undefined){
let data11 = data.address;
const _errs19 = errors;
const _errs20 = errors;
let valid4 = false;
const _errs21 = errors;
if(!(validate79(data11, {instancePath:instancePath+"/address",parentData:data,parentDataProperty:"address",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate79.errors : vErrors.concat(validate79.errors);
errors = vErrors.length;
}
var _valid0 = _errs21 === errors;
valid4 = valid4 || _valid0;
const _errs22 = errors;
if(data11 !== null){
const err0 = {instancePath:instancePath+"/address",schemaPath:"#/properties/address/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
var _valid0 = _errs22 === errors;
valid4 = valid4 || _valid0;
if(!valid4){
const err1 = {instancePath:instancePath+"/address",schemaPath:"#/properties/address/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate68.errors = vErrors;
return false;
}
else {
errors = _errs20;
if(vErrors !== null){
if(_errs20){
vErrors.length = _errs20;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs19 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.credit !== undefined){
let data12 = data.credit;
const _errs24 = errors;
const _errs25 = errors;
let valid5 = false;
const _errs26 = errors;
if(!(validate79(data12, {instancePath:instancePath+"/credit",parentData:data,parentDataProperty:"credit",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate79.errors : vErrors.concat(validate79.errors);
errors = vErrors.length;
}
var _valid1 = _errs26 === errors;
valid5 = valid5 || _valid1;
const _errs27 = errors;
if(data12 !== null){
const err2 = {instancePath:instancePath+"/credit",schemaPath:"#/properties/credit/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var _valid1 = _errs27 === errors;
valid5 = valid5 || _valid1;
if(!valid5){
const err3 = {instancePath:instancePath+"/credit",schemaPath:"#/properties/credit/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
validate68.errors = vErrors;
return false;
}
else {
errors = _errs25;
if(vErrors !== null){
if(_errs25){
vErrors.length = _errs25;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs24 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.location !== undefined){
const _errs29 = errors;
if(!(validate84(data.location, {instancePath:instancePath+"/location",parentData:data,parentDataProperty:"location",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate84.errors : vErrors.concat(validate84.errors);
errors = vErrors.length;
}
var valid0 = _errs29 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate68.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate68.errors = vErrors;
return errors === 0;
}
validate68.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema86 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"mode":{"enum":["legacy","active"]},"addressRevision":{"type":"string","pattern":"^(0|[1-9][0-9]*)$","maxLength":30},"contextRevision":{"type":"string","pattern":"^[A-Za-z0-9_.:-]{1,160}$"},"items":{"type":"array","items":{"$ref":"#/$defs/HomeAddressSet/$defs/Address"}}},"required":["schemaVersion","mode","addressRevision","contextRevision","items"],"description":"Extension top-level artworkAddresses négociée. Liste bornée par la réponse métier et ses limites existantes ; dédupliquée par artworkId. Allocation en lots <=100, jamais un scan global.","allOf":[{"if":{"properties":{"mode":{"const":"active"}}},"then":{"properties":{"items":{"items":{"properties":{"slug":{"$ref":"#/$defs/HomeAddressSet/$defs/ShortSlug"},"alternates":{"items":{"properties":{"slug":{"$ref":"#/$defs/HomeAddressSet/$defs/ShortSlug"}}}}}}}}}},{"if":{"properties":{"mode":{"const":"legacy"}}},"then":{"properties":{"items":{"items":{"allOf":[{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}},{"properties":{"alternates":{"items":{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}}}}}]}}}}}],"examples":[{"schemaVersion":1,"mode":"active","addressRevision":"51","contextRevision":"ctx.17","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan","canonicalPath":"/artworks/masque-dan","alternates":[{"locale":"fr","slug":"masque-dan","path":"/artworks/masque-dan"},{"locale":"en","slug":"dan-mask","path":"/en/artworks/dan-mask"}]}]},{"schemaVersion":1,"mode":"legacy","addressRevision":"50","contextRevision":"ctx.16","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan-11111111111141118111111111111111","canonicalPath":"/artworks/masque-dan-11111111111141118111111111111111","alternates":[{"locale":"en","slug":"masque-dan-11111111111141118111111111111111","path":"/en/artworks/masque-dan-11111111111141118111111111111111"}]}]}]};
const schema87 = {"type":"string","minLength":1,"maxLength":80,"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","not":{"anyOf":[{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},{"pattern":"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"}]},"description":"Format V0 réservé, même non attribué ; UUID propre exclu aussi par validation sémantique."};
const pattern55 = new RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$", "u");
const pattern56 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
const pattern57 = new RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u");
const pattern63 = new RegExp("^(0|[1-9][0-9]*)$", "u");
const pattern64 = new RegExp("^[A-Za-z0-9_.:-]{1,160}$", "u");
const schema89 = {"type":"object","additionalProperties":false,"properties":{"artworkId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"canonicalPath":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048},"alternates":{"type":"array","items":{"$ref":"#/$defs/HomeAddressSet/$defs/LocalizedPath"},"maxItems":8}},"required":["artworkId","locale","slug","canonicalPath","alternates"],"description":"Chemins serveur du même UUID, locales publiques seulement. Mode actif : slug <=80 ; forme, locale, identité et chemins vérifiés ensemble par le lecteur."};
const schema90 = {"type":"object","additionalProperties":false,"properties":{"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"path":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048}},"required":["locale","slug","path"]};
const pattern67 = new RegExp("^/(?!/)[^?#\\\\\\s]*$", "u");

function validate89(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate89.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.artworkId === undefined) && (missing0 = "artworkId")) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.slug === undefined) && (missing0 = "slug"))) || ((data.canonicalPath === undefined) && (missing0 = "canonicalPath"))) || ((data.alternates === undefined) && (missing0 = "alternates"))){
validate89.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "artworkId") || (key0 === "locale")) || (key0 === "slug")) || (key0 === "canonicalPath")) || (key0 === "alternates"))){
validate89.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.artworkId !== undefined){
let data0 = data.artworkId;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate89.errors = [{instancePath:instancePath+"/artworkId",schemaPath:"#/properties/artworkId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate89.errors = [{instancePath:instancePath+"/artworkId",schemaPath:"#/properties/artworkId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.locale !== undefined){
let data1 = data.locale;
const _errs4 = errors;
if(errors === _errs4){
if(typeof data1 === "string"){
if(func2(data1) > 35){
validate89.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data1)){
validate89.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.slug !== undefined){
let data2 = data.slug;
const _errs6 = errors;
if(errors === _errs6){
if(typeof data2 === "string"){
if(func2(data2) > 113){
validate89.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/maxLength",keyword:"maxLength",params:{limit: 113},message:"must NOT have more than 113 characters"}];
return false;
}
else {
if(func2(data2) < 1){
validate89.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern57.test(data2)){
validate89.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.canonicalPath !== undefined){
let data3 = data.canonicalPath;
const _errs8 = errors;
if(errors === _errs8){
if(typeof data3 === "string"){
if(func2(data3) > 2048){
validate89.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
else {
if(!pattern67.test(data3)){
validate89.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/pattern",keyword:"pattern",params:{pattern: "^/(?!/)[^?#\\\\\\s]*$"},message:"must match pattern \""+"^/(?!/)[^?#\\\\\\s]*$"+"\""}];
return false;
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.alternates !== undefined){
let data4 = data.alternates;
const _errs10 = errors;
if(errors === _errs10){
if(Array.isArray(data4)){
if(data4.length > 8){
validate89.errors = [{instancePath:instancePath+"/alternates",schemaPath:"#/properties/alternates/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data4.length;
for(let i0=0; i0<len0; i0++){
let data5 = data4[i0];
const _errs12 = errors;
const _errs13 = errors;
if(errors === _errs13){
if(data5 && typeof data5 == "object" && !Array.isArray(data5)){
let missing1;
if((((data5.locale === undefined) && (missing1 = "locale")) || ((data5.slug === undefined) && (missing1 = "slug"))) || ((data5.path === undefined) && (missing1 = "path"))){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0,schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs15 = errors;
for(const key1 in data5){
if(!(((key1 === "locale") || (key1 === "slug")) || (key1 === "path"))){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0,schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs15 === errors){
if(data5.locale !== undefined){
let data6 = data5.locale;
const _errs16 = errors;
if(errors === _errs16){
if(typeof data6 === "string"){
if(func2(data6) > 35){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/locale",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data6)){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/locale",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/locale",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs16 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data5.slug !== undefined){
let data7 = data5.slug;
const _errs18 = errors;
if(errors === _errs18){
if(typeof data7 === "string"){
if(func2(data7) > 113){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/slug/maxLength",keyword:"maxLength",params:{limit: 113},message:"must NOT have more than 113 characters"}];
return false;
}
else {
if(func2(data7) < 1){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/slug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern57.test(data7)){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/slug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs18 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data5.path !== undefined){
let data8 = data5.path;
const _errs20 = errors;
if(errors === _errs20){
if(typeof data8 === "string"){
if(func2(data8) > 2048){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/path",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/path/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
else {
if(!pattern67.test(data8)){
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/path",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/path/pattern",keyword:"pattern",params:{pattern: "^/(?!/)[^?#\\\\\\s]*$"},message:"must match pattern \""+"^/(?!/)[^?#\\\\\\s]*$"+"\""}];
return false;
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0+"/path",schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs20 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/alternates/" + i0,schemaPath:"#/$defs/HomeAddressSet/$defs/LocalizedPath/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid1 = _errs12 === errors;
if(!valid1){
break;
}
}
}
}
else {
validate89.errors = [{instancePath:instancePath+"/alternates",schemaPath:"#/properties/alternates/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs10 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
else {
validate89.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate89.errors = vErrors;
return errors === 0;
}
validate89.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate88(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate88.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs1 = errors;
const _errs2 = errors;
let valid1 = true;
const _errs3 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.mode !== undefined){
if("active" !== data.mode){
const err0 = {};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
}
}
var _valid0 = _errs3 === errors;
errors = _errs2;
if(vErrors !== null){
if(_errs2){
vErrors.length = _errs2;
}
else {
vErrors = null;
}
}
if(_valid0){
const _errs5 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.items !== undefined){
let data1 = data.items;
if(Array.isArray(data1)){
var valid4 = true;
const len0 = data1.length;
for(let i0=0; i0<len0; i0++){
let data2 = data1[i0];
const _errs7 = errors;
if(data2 && typeof data2 == "object" && !Array.isArray(data2)){
if(data2.slug !== undefined){
let data3 = data2.slug;
const _errs8 = errors;
const _errs9 = errors;
const _errs11 = errors;
const _errs12 = errors;
const _errs13 = errors;
let valid8 = false;
const _errs14 = errors;
if(typeof data3 === "string"){
if(!pattern55.test(data3)){
const err1 = {};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
}
}
var _valid1 = _errs14 === errors;
valid8 = valid8 || _valid1;
const _errs15 = errors;
if(typeof data3 === "string"){
if(!pattern56.test(data3)){
const err2 = {};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
}
var _valid1 = _errs15 === errors;
valid8 = valid8 || _valid1;
if(!valid8){
const err3 = {};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
else {
errors = _errs13;
if(vErrors !== null){
if(_errs13){
vErrors.length = _errs13;
}
else {
vErrors = null;
}
}
}
var valid7 = _errs12 === errors;
if(valid7){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/not",keyword:"not",params:{},message:"must NOT be valid"}];
return false;
}
else {
errors = _errs11;
if(vErrors !== null){
if(_errs11){
vErrors.length = _errs11;
}
else {
vErrors = null;
}
}
}
if(errors === _errs9){
if(typeof data3 === "string"){
if(func2(data3) > 80){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(func2(data3) < 1){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern57.test(data3)){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid5 = _errs8 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data2.alternates !== undefined){
let data4 = data2.alternates;
const _errs16 = errors;
if(Array.isArray(data4)){
var valid9 = true;
const len1 = data4.length;
for(let i1=0; i1<len1; i1++){
let data5 = data4[i1];
const _errs17 = errors;
if(data5 && typeof data5 == "object" && !Array.isArray(data5)){
if(data5.slug !== undefined){
let data6 = data5.slug;
const _errs19 = errors;
const _errs21 = errors;
const _errs22 = errors;
const _errs23 = errors;
let valid13 = false;
const _errs24 = errors;
if(typeof data6 === "string"){
if(!pattern55.test(data6)){
const err4 = {};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
}
var _valid2 = _errs24 === errors;
valid13 = valid13 || _valid2;
const _errs25 = errors;
if(typeof data6 === "string"){
if(!pattern56.test(data6)){
const err5 = {};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
var _valid2 = _errs25 === errors;
valid13 = valid13 || _valid2;
if(!valid13){
const err6 = {};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
else {
errors = _errs23;
if(vErrors !== null){
if(_errs23){
vErrors.length = _errs23;
}
else {
vErrors = null;
}
}
}
var valid12 = _errs22 === errors;
if(valid12){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/not",keyword:"not",params:{},message:"must NOT be valid"}];
return false;
}
else {
errors = _errs21;
if(vErrors !== null){
if(_errs21){
vErrors.length = _errs21;
}
else {
vErrors = null;
}
}
}
if(errors === _errs19){
if(typeof data6 === "string"){
if(func2(data6) > 80){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(func2(data6) < 1){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern57.test(data6)){
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate88.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/HomeAddressSet/$defs/ShortSlug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
}
var valid9 = _errs17 === errors;
if(!valid9){
break;
}
}
}
var valid5 = _errs16 === errors;
}
else {
var valid5 = true;
}
}
}
var valid4 = _errs7 === errors;
if(!valid4){
break;
}
}
}
}
}
var _valid0 = _errs5 === errors;
valid1 = _valid0;
if(valid1){
var props0 = {};
props0.items = true;
props0.mode = true;
}
}
if(!valid1){
const err7 = {instancePath,schemaPath:"#/allOf/0/if",keyword:"if",params:{failingKeyword: "then"},message:"must match \"then\" schema"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
validate88.errors = vErrors;
return false;
}
var valid0 = _errs1 === errors;
if(valid0){
const _errs26 = errors;
const _errs27 = errors;
let valid14 = true;
const _errs28 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.mode !== undefined){
if("legacy" !== data.mode){
const err8 = {};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
}
}
var _valid3 = _errs28 === errors;
errors = _errs27;
if(vErrors !== null){
if(_errs27){
vErrors.length = _errs27;
}
else {
vErrors = null;
}
}
if(_valid3){
const _errs30 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.items !== undefined){
let data8 = data.items;
if(Array.isArray(data8)){
var valid17 = true;
const len2 = data8.length;
for(let i2=0; i2<len2; i2++){
let data9 = data8[i2];
const _errs32 = errors;
const _errs33 = errors;
if(data9 && typeof data9 == "object" && !Array.isArray(data9)){
if(data9.slug !== undefined){
let data10 = data9.slug;
if(typeof data10 === "string"){
if(!pattern55.test(data10)){
validate88.errors = [{instancePath:instancePath+"/items/" + i2+"/slug",schemaPath:"#/allOf/1/then/properties/items/items/allOf/0/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"+"\""}];
return false;
}
}
}
}
var valid18 = _errs33 === errors;
if(valid18){
const _errs35 = errors;
if(data9 && typeof data9 == "object" && !Array.isArray(data9)){
if(data9.alternates !== undefined){
let data11 = data9.alternates;
if(Array.isArray(data11)){
var valid21 = true;
const len3 = data11.length;
for(let i3=0; i3<len3; i3++){
let data12 = data11[i3];
const _errs37 = errors;
if(data12 && typeof data12 == "object" && !Array.isArray(data12)){
if(data12.slug !== undefined){
let data13 = data12.slug;
if(typeof data13 === "string"){
if(!pattern55.test(data13)){
validate88.errors = [{instancePath:instancePath+"/items/" + i2+"/alternates/" + i3+"/slug",schemaPath:"#/allOf/1/then/properties/items/items/allOf/1/properties/alternates/items/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"+"\""}];
return false;
}
}
}
}
var valid21 = _errs37 === errors;
if(!valid21){
break;
}
}
}
}
}
var valid18 = _errs35 === errors;
}
var valid17 = _errs32 === errors;
if(!valid17){
break;
}
}
}
}
}
var _valid3 = _errs30 === errors;
valid14 = _valid3;
if(valid14){
var props1 = {};
props1.items = true;
props1.mode = true;
}
}
if(!valid14){
const err9 = {instancePath,schemaPath:"#/allOf/1/if",keyword:"if",params:{failingKeyword: "then"},message:"must match \"then\" schema"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
validate88.errors = vErrors;
return false;
}
var valid0 = _errs26 === errors;
if(valid0){
if(props0 !== true && props1 !== undefined){
if(props1 === true){
props0 = true;
}
else {
props0 = props0 || {};
Object.assign(props0, props1);
}
}
}
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((data.schemaVersion === undefined) && (missing0 = "schemaVersion")) || ((data.mode === undefined) && (missing0 = "mode"))) || ((data.addressRevision === undefined) && (missing0 = "addressRevision"))) || ((data.contextRevision === undefined) && (missing0 = "contextRevision"))) || ((data.items === undefined) && (missing0 = "items"))){
validate88.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs39 = errors;
for(const key0 in data){
if(!(((((key0 === "schemaVersion") || (key0 === "mode")) || (key0 === "addressRevision")) || (key0 === "contextRevision")) || (key0 === "items"))){
validate88.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs39 === errors){
if(data.schemaVersion !== undefined){
const _errs40 = errors;
if(1 !== data.schemaVersion){
validate88.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid23 = _errs40 === errors;
}
else {
var valid23 = true;
}
if(valid23){
if(data.mode !== undefined){
let data15 = data.mode;
const _errs41 = errors;
if(!((data15 === "legacy") || (data15 === "active"))){
validate88.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/enum",keyword:"enum",params:{allowedValues: schema86.properties.mode.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid23 = _errs41 === errors;
}
else {
var valid23 = true;
}
if(valid23){
if(data.addressRevision !== undefined){
let data16 = data.addressRevision;
const _errs42 = errors;
if(errors === _errs42){
if(typeof data16 === "string"){
if(func2(data16) > 30){
validate88.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/maxLength",keyword:"maxLength",params:{limit: 30},message:"must NOT have more than 30 characters"}];
return false;
}
else {
if(!pattern63.test(data16)){
validate88.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/pattern",keyword:"pattern",params:{pattern: "^(0|[1-9][0-9]*)$"},message:"must match pattern \""+"^(0|[1-9][0-9]*)$"+"\""}];
return false;
}
}
}
else {
validate88.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid23 = _errs42 === errors;
}
else {
var valid23 = true;
}
if(valid23){
if(data.contextRevision !== undefined){
let data17 = data.contextRevision;
const _errs44 = errors;
if(errors === _errs44){
if(typeof data17 === "string"){
if(!pattern64.test(data17)){
validate88.errors = [{instancePath:instancePath+"/contextRevision",schemaPath:"#/properties/contextRevision/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9_.:-]{1,160}$"},message:"must match pattern \""+"^[A-Za-z0-9_.:-]{1,160}$"+"\""}];
return false;
}
}
else {
validate88.errors = [{instancePath:instancePath+"/contextRevision",schemaPath:"#/properties/contextRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid23 = _errs44 === errors;
}
else {
var valid23 = true;
}
if(valid23){
if(data.items !== undefined){
let data18 = data.items;
const _errs46 = errors;
if(errors === _errs46){
if(Array.isArray(data18)){
var valid24 = true;
const len4 = data18.length;
for(let i4=0; i4<len4; i4++){
const _errs48 = errors;
if(!(validate89(data18[i4], {instancePath:instancePath+"/items/" + i4,parentData:data18,parentDataProperty:i4,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate89.errors : vErrors.concat(validate89.errors);
errors = vErrors.length;
}
var valid24 = _errs48 === errors;
if(!valid24){
break;
}
}
}
else {
validate88.errors = [{instancePath:instancePath+"/items",schemaPath:"#/properties/items/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid23 = _errs46 === errors;
}
else {
var valid23 = true;
}
}
}
}
}
}
}
}
else {
validate88.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate88.errors = vErrors;
return errors === 0;
}
validate88.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate22(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate22.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((((((data.releaseId === undefined) && (missing0 = "releaseId")) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.profileId === undefined) && (missing0 = "profileId"))) || ((data.manifestFingerprint === undefined) && (missing0 = "manifestFingerprint"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.pageKey === undefined) && (missing0 = "pageKey"))) || ((data.theme === undefined) && (missing0 = "theme"))) || ((data.fontFiles === undefined) && (missing0 = "fontFiles"))) || ((data.sections === undefined) && (missing0 = "sections"))) || ((data.artworkAddresses === undefined) && (missing0 = "artworkAddresses"))){
validate22.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema33.properties, key0))){
validate22.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.releaseId !== undefined){
let data0 = data.releaseId;
const _errs2 = errors;
if(errors === _errs2){
if(errors === _errs2){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate22.errors = [{instancePath:instancePath+"/releaseId",schemaPath:"#/properties/releaseId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/releaseId",schemaPath:"#/properties/releaseId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.schemaVersion !== undefined){
const _errs4 = errors;
if(1 !== data.schemaVersion){
validate22.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.profileId !== undefined){
let data2 = data.profileId;
const _errs5 = errors;
if(errors === _errs5){
if(typeof data2 === "string"){
if(func2(data2) > 64){
validate22.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.manifestFingerprint !== undefined){
let data3 = data.manifestFingerprint;
const _errs7 = errors;
if(errors === _errs7){
if(typeof data3 === "string"){
if(!pattern5.test(data3)){
validate22.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/pattern",keyword:"pattern",params:{pattern: "^[0-9a-f]{64}$"},message:"must match pattern \""+"^[0-9a-f]{64}$"+"\""}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs7 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.locale !== undefined){
let data4 = data.locale;
const _errs9 = errors;
if(errors === _errs9){
if(typeof data4 === "string"){
if(func2(data4) > 35){
validate22.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data4)){
validate22.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs9 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.pageKey !== undefined){
let data5 = data.pageKey;
const _errs11 = errors;
if(typeof data5 !== "string"){
validate22.errors = [{instancePath:instancePath+"/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationPageKey/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((((((((data5 === "home") || (data5 === "news")) || (data5 === "artworks")) || (data5 === "exhibitions")) || (data5 === "publications")) || (data5 === "expertise")) || (data5 === "contact")) || (data5 === "artworkDetail")) || (data5 === "galerist"))){
validate22.errors = [{instancePath:instancePath+"/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationPageKey/enum",keyword:"enum",params:{allowedValues: schema34.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs11 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.theme !== undefined){
const _errs14 = errors;
if(!(validate23(data.theme, {instancePath:instancePath+"/theme",parentData:data,parentDataProperty:"theme",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate23.errors : vErrors.concat(validate23.errors);
errors = vErrors.length;
}
var valid0 = _errs14 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.fontFiles !== undefined){
let data7 = data.fontFiles;
const _errs15 = errors;
if(errors === _errs15){
if(Array.isArray(data7)){
if(data7.length > 216){
validate22.errors = [{instancePath:instancePath+"/fontFiles",schemaPath:"#/properties/fontFiles/maxItems",keyword:"maxItems",params:{limit: 216},message:"must NOT have more than 216 items"}];
return false;
}
else {
var valid2 = true;
const len0 = data7.length;
for(let i0=0; i0<len0; i0++){
const _errs17 = errors;
if(!(validate25(data7[i0], {instancePath:instancePath+"/fontFiles/" + i0,parentData:data7,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var valid2 = _errs17 === errors;
if(!valid2){
break;
}
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/fontFiles",schemaPath:"#/properties/fontFiles/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs15 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.sections !== undefined){
let data9 = data.sections;
const _errs18 = errors;
if(errors === _errs18){
if(Array.isArray(data9)){
if(data9.length > 30){
validate22.errors = [{instancePath:instancePath+"/sections",schemaPath:"#/properties/sections/maxItems",keyword:"maxItems",params:{limit: 30},message:"must NOT have more than 30 items"}];
return false;
}
else {
var valid3 = true;
const len1 = data9.length;
for(let i1=0; i1<len1; i1++){
const _errs20 = errors;
if(!(validate27(data9[i1], {instancePath:instancePath+"/sections/" + i1,parentData:data9,parentDataProperty:i1,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate27.errors : vErrors.concat(validate27.errors);
errors = vErrors.length;
}
var valid3 = _errs20 === errors;
if(!valid3){
break;
}
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/sections",schemaPath:"#/properties/sections/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs18 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.galeristNavigation !== undefined){
let data11 = data.galeristNavigation;
const _errs21 = errors;
const _errs22 = errors;
let valid4 = false;
const _errs23 = errors;
const _errs24 = errors;
if(errors === _errs24){
if(data11 && typeof data11 == "object" && !Array.isArray(data11)){
let missing1;
if(((((data11.pageKey === undefined) && (missing1 = "pageKey")) || ((data11.name === undefined) && (missing1 = "name"))) || ((data11.href === undefined) && (missing1 = "href"))) || ((data11.alternatePaths === undefined) && (missing1 = "alternatePaths"))){
const err0 = {instancePath:instancePath+"/galeristNavigation",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs26 = errors;
for(const key1 in data11){
if(!((((key1 === "pageKey") || (key1 === "name")) || (key1 === "href")) || (key1 === "alternatePaths"))){
const err1 = {instancePath:instancePath+"/galeristNavigation",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs26 === errors){
if(data11.pageKey !== undefined){
const _errs27 = errors;
if("galerist" !== data11.pageKey){
const err2 = {instancePath:instancePath+"/galeristNavigation/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/pageKey/const",keyword:"const",params:{allowedValue: "galerist"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var valid6 = _errs27 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data11.name !== undefined){
let data13 = data11.name;
const _errs28 = errors;
if(errors === _errs28){
if(typeof data13 === "string"){
if(func2(data13) > 120){
const err3 = {instancePath:instancePath+"/galeristNavigation/name",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/name/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
}
else {
const err4 = {instancePath:instancePath+"/galeristNavigation/name",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
}
var valid6 = _errs28 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data11.href !== undefined){
let data14 = data11.href;
const _errs30 = errors;
if(errors === _errs30){
if(typeof data14 === "string"){
if(func2(data14) > 2048){
const err5 = {instancePath:instancePath+"/galeristNavigation/href",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
else {
const err6 = {instancePath:instancePath+"/galeristNavigation/href",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
var valid6 = _errs30 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data11.alternatePaths !== undefined){
let data15 = data11.alternatePaths;
const _errs32 = errors;
if(errors === _errs32){
if(data15 && typeof data15 == "object" && !Array.isArray(data15)){
for(const key2 in data15){
let data16 = data15[key2];
const _errs35 = errors;
if(errors === _errs35){
if(typeof data16 === "string"){
if(func2(data16) > 2048){
const err7 = {instancePath:instancePath+"/galeristNavigation/alternatePaths/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/alternatePaths/additionalProperties/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
else {
const err8 = {instancePath:instancePath+"/galeristNavigation/alternatePaths/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/alternatePaths/additionalProperties/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
}
var valid7 = _errs35 === errors;
if(!valid7){
break;
}
}
}
else {
const err9 = {instancePath:instancePath+"/galeristNavigation/alternatePaths",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/properties/alternatePaths/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
var valid6 = _errs32 === errors;
}
else {
var valid6 = true;
}
}
}
}
}
}
}
else {
const err10 = {instancePath:instancePath+"/galeristNavigation",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristNavigation/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
}
var _valid0 = _errs23 === errors;
valid4 = valid4 || _valid0;
const _errs37 = errors;
if(data11 !== null){
const err11 = {instancePath:instancePath+"/galeristNavigation",schemaPath:"#/properties/galeristNavigation/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
var _valid0 = _errs37 === errors;
valid4 = valid4 || _valid0;
if(!valid4){
const err12 = {instancePath:instancePath+"/galeristNavigation",schemaPath:"#/properties/galeristNavigation/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
validate22.errors = vErrors;
return false;
}
else {
errors = _errs22;
if(vErrors !== null){
if(_errs22){
vErrors.length = _errs22;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs21 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.pageIdentity !== undefined){
let data17 = data.pageIdentity;
const _errs39 = errors;
const _errs40 = errors;
if(errors === _errs40){
if(data17 && typeof data17 == "object" && !Array.isArray(data17)){
let missing2;
if(((((data17.pageKey === undefined) && (missing2 = "pageKey")) || ((data17.name === undefined) && (missing2 = "name"))) || ((data17.canonicalPath === undefined) && (missing2 = "canonicalPath"))) || ((data17.alternatePaths === undefined) && (missing2 = "alternatePaths"))){
validate22.errors = [{instancePath:instancePath+"/pageIdentity",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs42 = errors;
for(const key3 in data17){
if(!((((key3 === "pageKey") || (key3 === "name")) || (key3 === "canonicalPath")) || (key3 === "alternatePaths"))){
validate22.errors = [{instancePath:instancePath+"/pageIdentity",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs42 === errors){
if(data17.pageKey !== undefined){
const _errs43 = errors;
if("galerist" !== data17.pageKey){
validate22.errors = [{instancePath:instancePath+"/pageIdentity/pageKey",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/pageKey/const",keyword:"const",params:{allowedValue: "galerist"},message:"must be equal to constant"}];
return false;
}
var valid9 = _errs43 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data17.name !== undefined){
let data19 = data17.name;
const _errs44 = errors;
if(errors === _errs44){
if(typeof data19 === "string"){
if(func2(data19) > 120){
validate22.errors = [{instancePath:instancePath+"/pageIdentity/name",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/name/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/pageIdentity/name",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid9 = _errs44 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data17.canonicalPath !== undefined){
let data20 = data17.canonicalPath;
const _errs46 = errors;
if(errors === _errs46){
if(typeof data20 === "string"){
if(func2(data20) > 2048){
validate22.errors = [{instancePath:instancePath+"/pageIdentity/canonicalPath",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/canonicalPath/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/pageIdentity/canonicalPath",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/canonicalPath/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid9 = _errs46 === errors;
}
else {
var valid9 = true;
}
if(valid9){
if(data17.alternatePaths !== undefined){
let data21 = data17.alternatePaths;
const _errs48 = errors;
if(errors === _errs48){
if(data21 && typeof data21 == "object" && !Array.isArray(data21)){
for(const key4 in data21){
let data22 = data21[key4];
const _errs51 = errors;
if(errors === _errs51){
if(typeof data22 === "string"){
if(func2(data22) > 2048){
validate22.errors = [{instancePath:instancePath+"/pageIdentity/alternatePaths/" + key4.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/alternatePaths/additionalProperties/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/pageIdentity/alternatePaths/" + key4.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/alternatePaths/additionalProperties/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid10 = _errs51 === errors;
if(!valid10){
break;
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/pageIdentity/alternatePaths",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/properties/alternatePaths/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid9 = _errs48 === errors;
}
else {
var valid9 = true;
}
}
}
}
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/pageIdentity",schemaPath:"#/$defs/HomePresentationPublic/$defs/PresentationGaleristIdentity/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs39 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.footer !== undefined){
let data23 = data.footer;
const _errs53 = errors;
const _errs54 = errors;
let valid11 = false;
const _errs55 = errors;
if(!(validate68(data23, {instancePath:instancePath+"/footer",parentData:data,parentDataProperty:"footer",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate68.errors : vErrors.concat(validate68.errors);
errors = vErrors.length;
}
var _valid1 = _errs55 === errors;
valid11 = valid11 || _valid1;
const _errs56 = errors;
if(data23 !== null){
const err13 = {instancePath:instancePath+"/footer",schemaPath:"#/properties/footer/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
var _valid1 = _errs56 === errors;
valid11 = valid11 || _valid1;
if(!valid11){
const err14 = {instancePath:instancePath+"/footer",schemaPath:"#/properties/footer/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
validate22.errors = vErrors;
return false;
}
else {
errors = _errs54;
if(vErrors !== null){
if(_errs54){
vErrors.length = _errs54;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs53 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.metaDescription !== undefined){
let data24 = data.metaDescription;
const _errs58 = errors;
if(errors === _errs58){
if(typeof data24 === "string"){
if(func2(data24) > 320){
validate22.errors = [{instancePath:instancePath+"/metaDescription",schemaPath:"#/properties/metaDescription/maxLength",keyword:"maxLength",params:{limit: 320},message:"must NOT have more than 320 characters"}];
return false;
}
else {
if(func2(data24) < 1){
validate22.errors = [{instancePath:instancePath+"/metaDescription",schemaPath:"#/properties/metaDescription/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/metaDescription",schemaPath:"#/properties/metaDescription/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs58 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.loader !== undefined){
let data25 = data.loader;
const _errs60 = errors;
const _errs61 = errors;
let valid12 = false;
const _errs62 = errors;
if(!(validate25(data25, {instancePath:instancePath+"/loader",parentData:data,parentDataProperty:"loader",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
errors = vErrors.length;
}
var _valid2 = _errs62 === errors;
valid12 = valid12 || _valid2;
const _errs63 = errors;
if(data25 !== null){
const err15 = {instancePath:instancePath+"/loader",schemaPath:"#/properties/loader/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
var _valid2 = _errs63 === errors;
valid12 = valid12 || _valid2;
if(!valid12){
const err16 = {instancePath:instancePath+"/loader",schemaPath:"#/properties/loader/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
validate22.errors = vErrors;
return false;
}
else {
errors = _errs61;
if(vErrors !== null){
if(_errs61){
vErrors.length = _errs61;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs60 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.metaTitle !== undefined){
let data26 = data.metaTitle;
const _errs65 = errors;
if(errors === _errs65){
if(typeof data26 === "string"){
if(func2(data26) > 160){
validate22.errors = [{instancePath:instancePath+"/metaTitle",schemaPath:"#/properties/metaTitle/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data26) < 1){
validate22.errors = [{instancePath:instancePath+"/metaTitle",schemaPath:"#/properties/metaTitle/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/metaTitle",schemaPath:"#/properties/metaTitle/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs65 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.artworkAddresses !== undefined){
const _errs67 = errors;
if(!(validate88(data.artworkAddresses, {instancePath:instancePath+"/artworkAddresses",parentData:data,parentDataProperty:"artworkAddresses",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate88.errors : vErrors.concat(validate88.errors);
errors = vErrors.length;
}
var valid0 = _errs67 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate22.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate22.errors = vErrors;
return errors === 0;
}
validate22.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema91 = {"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"contentRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"policy":{"$ref":"#/$defs/RuntimeContent/$defs/L86b16b620b19895d98662d9d"},"messages":{"type":"object","maxProperties":5000,"additionalProperties":{"type":"string","maxLength":20000}},"logo":{"anyOf":[{"$ref":"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"whiteLogo":{"anyOf":[{"$ref":"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"legalPage":{"anyOf":[{"$ref":"#/$defs/RuntimeContent/$defs/L8c56f85cd5762622f3610933"},{"type":"null"}]},"selectedCatalogueId":{"type":"string","minLength":1,"maxLength":160}},"required":["contractVersion","contentRevision","locale","policy","messages","logo","whiteLogo","legalPage","selectedCatalogueId"],"description":"Runtime profile only. No new properties or message keys are injected into the legacy SiteContentPublic contract.","$defs":{"L1c70fdf6ece3d8c2a9b37403":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"byteSize":{"type":"integer","minimum":1},"mimeType":{"type":"string","enum":["image/webp"]}},"required":["id","width","height","byteSize","mimeType"]},"L224f209b9c4018c1dcfdb81e":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","content"]},"L86b16b620b19895d98662d9d":{"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"siteId":{"type":"string","format":"uuid"},"mode":{"type":"string","enum":["bootstrap","managed"]},"publicRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"defaultLocale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"locales":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083"},"maxItems":8,"minItems":1},"retiredCodes":{"type":"array","items":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"issuedAt":{"type":"string","format":"date-time"},"validUntil":{"type":"string","format":"date-time"}},"required":["contractVersion","siteId","mode","publicRevision","defaultLocale","locales","retiredCodes","catalogueId","issuedAt","validUntil"]},"L8c56f85cd5762622f3610933":{"type":"object","additionalProperties":false,"properties":{"title":{"type":"string","minLength":1,"maxLength":160},"body":{"$ref":"#/$defs/RuntimeContent/$defs/L224f209b9c4018c1dcfdb81e"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"required":["title","body","locale"]},"La091aba45f3b19a703a51a0b":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]},"Lc3b184bffa7e5fdc29c6e6c5":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"Lc930bf0efb5201b3fc169083":{"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"intlLocale":{"type":"string","maxLength":35},"label":{"type":"string","minLength":1,"maxLength":80},"direction":{"type":"string","enum":["ltr"]}},"required":["code","intlLocale","label","direction"]}}};
const schema94 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"byteSize":{"type":"integer","minimum":1},"mimeType":{"type":"string","enum":["image/webp"]}},"required":["id","width","height","byteSize","mimeType"]};
const schema92 = {"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"siteId":{"type":"string","format":"uuid"},"mode":{"type":"string","enum":["bootstrap","managed"]},"publicRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"defaultLocale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"locales":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083"},"maxItems":8,"minItems":1},"retiredCodes":{"type":"array","items":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"issuedAt":{"type":"string","format":"date-time"},"validUntil":{"type":"string","format":"date-time"}},"required":["contractVersion","siteId","mode","publicRevision","defaultLocale","locales","retiredCodes","catalogueId","issuedAt","validUntil"]};
const schema93 = {"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"intlLocale":{"type":"string","maxLength":35},"label":{"type":"string","minLength":1,"maxLength":80},"direction":{"type":"string","enum":["ltr"]}},"required":["code","intlLocale","label","direction"]};
const formats90 = dependency1.fullFormats["date-time"];

function validate94(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate94.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((((((data.contractVersion === undefined) && (missing0 = "contractVersion")) || ((data.siteId === undefined) && (missing0 = "siteId"))) || ((data.mode === undefined) && (missing0 = "mode"))) || ((data.publicRevision === undefined) && (missing0 = "publicRevision"))) || ((data.defaultLocale === undefined) && (missing0 = "defaultLocale"))) || ((data.locales === undefined) && (missing0 = "locales"))) || ((data.retiredCodes === undefined) && (missing0 = "retiredCodes"))) || ((data.catalogueId === undefined) && (missing0 = "catalogueId"))) || ((data.issuedAt === undefined) && (missing0 = "issuedAt"))) || ((data.validUntil === undefined) && (missing0 = "validUntil"))){
validate94.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema92.properties, key0))){
validate94.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.contractVersion !== undefined){
let data0 = data.contractVersion;
const _errs2 = errors;
if(!(((typeof data0 == "number") && (!(data0 % 1) && !isNaN(data0))) && (isFinite(data0)))){
validate94.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(1 !== data0){
validate94.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.siteId !== undefined){
let data1 = data.siteId;
const _errs4 = errors;
if(errors === _errs4){
if(errors === _errs4){
if(typeof data1 === "string"){
if(!(formats0.test(data1))){
validate94.errors = [{instancePath:instancePath+"/siteId",schemaPath:"#/properties/siteId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate94.errors = [{instancePath:instancePath+"/siteId",schemaPath:"#/properties/siteId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.mode !== undefined){
let data2 = data.mode;
const _errs6 = errors;
if(typeof data2 !== "string"){
validate94.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data2 === "bootstrap") || (data2 === "managed"))){
validate94.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/enum",keyword:"enum",params:{allowedValues: schema92.properties.mode.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.publicRevision !== undefined){
let data3 = data.publicRevision;
const _errs8 = errors;
if(errors === _errs8){
if(typeof data3 === "string"){
if(!pattern71.test(data3)){
validate94.errors = [{instancePath:instancePath+"/publicRevision",schemaPath:"#/properties/publicRevision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""}];
return false;
}
}
else {
validate94.errors = [{instancePath:instancePath+"/publicRevision",schemaPath:"#/properties/publicRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.defaultLocale !== undefined){
let data4 = data.defaultLocale;
const _errs10 = errors;
if(errors === _errs10){
if(typeof data4 === "string"){
if(func2(data4) > 35){
validate94.errors = [{instancePath:instancePath+"/defaultLocale",schemaPath:"#/properties/defaultLocale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data4)){
validate94.errors = [{instancePath:instancePath+"/defaultLocale",schemaPath:"#/properties/defaultLocale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/defaultLocale",schemaPath:"#/properties/defaultLocale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs10 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.locales !== undefined){
let data5 = data.locales;
const _errs12 = errors;
if(errors === _errs12){
if(Array.isArray(data5)){
if(data5.length > 8){
validate94.errors = [{instancePath:instancePath+"/locales",schemaPath:"#/properties/locales/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"}];
return false;
}
else {
if(data5.length < 1){
validate94.errors = [{instancePath:instancePath+"/locales",schemaPath:"#/properties/locales/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data5.length;
for(let i0=0; i0<len0; i0++){
let data6 = data5[i0];
const _errs14 = errors;
const _errs15 = errors;
if(errors === _errs15){
if(data6 && typeof data6 == "object" && !Array.isArray(data6)){
let missing1;
if(((((data6.code === undefined) && (missing1 = "code")) || ((data6.intlLocale === undefined) && (missing1 = "intlLocale"))) || ((data6.label === undefined) && (missing1 = "label"))) || ((data6.direction === undefined) && (missing1 = "direction"))){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs17 = errors;
for(const key1 in data6){
if(!((((key1 === "code") || (key1 === "intlLocale")) || (key1 === "label")) || (key1 === "direction"))){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs17 === errors){
if(data6.code !== undefined){
let data7 = data6.code;
const _errs18 = errors;
if(errors === _errs18){
if(typeof data7 === "string"){
if(func2(data7) > 35){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/code",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/code/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data7)){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/code",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/code/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/code",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/code/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs18 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data6.intlLocale !== undefined){
let data8 = data6.intlLocale;
const _errs20 = errors;
if(errors === _errs20){
if(typeof data8 === "string"){
if(func2(data8) > 35){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/intlLocale",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/intlLocale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
}
else {
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/intlLocale",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/intlLocale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs20 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data6.label !== undefined){
let data9 = data6.label;
const _errs22 = errors;
if(errors === _errs22){
if(typeof data9 === "string"){
if(func2(data9) > 80){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/label",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/label/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(func2(data9) < 1){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/label",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/label/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/label",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/label/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs22 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data6.direction !== undefined){
let data10 = data6.direction;
const _errs24 = errors;
if(typeof data10 !== "string"){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/direction",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/direction/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(data10 === "ltr")){
validate94.errors = [{instancePath:instancePath+"/locales/" + i0+"/direction",schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/direction/enum",keyword:"enum",params:{allowedValues: schema93.properties.direction.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid3 = _errs24 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/locales/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/Lc930bf0efb5201b3fc169083/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid1 = _errs14 === errors;
if(!valid1){
break;
}
}
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/locales",schemaPath:"#/properties/locales/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs12 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.retiredCodes !== undefined){
let data11 = data.retiredCodes;
const _errs26 = errors;
if(errors === _errs26){
if(Array.isArray(data11)){
var valid4 = true;
const len1 = data11.length;
for(let i1=0; i1<len1; i1++){
let data12 = data11[i1];
const _errs28 = errors;
if(errors === _errs28){
if(typeof data12 === "string"){
if(func2(data12) > 35){
validate94.errors = [{instancePath:instancePath+"/retiredCodes/" + i1,schemaPath:"#/properties/retiredCodes/items/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data12)){
validate94.errors = [{instancePath:instancePath+"/retiredCodes/" + i1,schemaPath:"#/properties/retiredCodes/items/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/retiredCodes/" + i1,schemaPath:"#/properties/retiredCodes/items/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs28 === errors;
if(!valid4){
break;
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/retiredCodes",schemaPath:"#/properties/retiredCodes/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs26 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.catalogueId !== undefined){
let data13 = data.catalogueId;
const _errs30 = errors;
if(errors === _errs30){
if(typeof data13 === "string"){
if(func2(data13) > 160){
validate94.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data13) < 1){
validate94.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate94.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs30 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.issuedAt !== undefined){
let data14 = data.issuedAt;
const _errs32 = errors;
if(errors === _errs32){
if(errors === _errs32){
if(typeof data14 === "string"){
if(!(formats90.validate(data14))){
validate94.errors = [{instancePath:instancePath+"/issuedAt",schemaPath:"#/properties/issuedAt/format",keyword:"format",params:{format: "date-time"},message:"must match format \""+"date-time"+"\""}];
return false;
}
}
else {
validate94.errors = [{instancePath:instancePath+"/issuedAt",schemaPath:"#/properties/issuedAt/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs32 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.validUntil !== undefined){
let data15 = data.validUntil;
const _errs34 = errors;
if(errors === _errs34){
if(errors === _errs34){
if(typeof data15 === "string"){
if(!(formats90.validate(data15))){
validate94.errors = [{instancePath:instancePath+"/validUntil",schemaPath:"#/properties/validUntil/format",keyword:"format",params:{format: "date-time"},message:"must match format \""+"date-time"+"\""}];
return false;
}
}
else {
validate94.errors = [{instancePath:instancePath+"/validUntil",schemaPath:"#/properties/validUntil/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs34 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate94.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate94.errors = vErrors;
return errors === 0;
}
validate94.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema96 = {"type":"object","additionalProperties":false,"properties":{"title":{"type":"string","minLength":1,"maxLength":160},"body":{"$ref":"#/$defs/RuntimeContent/$defs/L224f209b9c4018c1dcfdb81e"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"required":["title","body","locale"]};
const schema97 = {"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","content"]};
const schema98 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/RuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]};
const schema99 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]};
const wrapper2 = {validate: validate98};

function validate98(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate98.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
let passing0 = null;
const _errs1 = errors;
if(errors === _errs1){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((data.type === undefined) && (missing0 = "type")) || ((data.text === undefined) && (missing0 = "text"))){
const err0 = {instancePath,schemaPath:"#/oneOf/0/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs3 = errors;
for(const key0 in data){
if(!(((key0 === "type") || (key0 === "text")) || (key0 === "marks"))){
const err1 = {instancePath,schemaPath:"#/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs3 === errors){
if(data.type !== undefined){
const _errs4 = errors;
if("text" !== data.type){
const err2 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/0/properties/type/const",keyword:"const",params:{allowedValue: "text"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
var valid1 = _errs4 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.text !== undefined){
let data1 = data.text;
const _errs5 = errors;
if(errors === _errs5){
if(typeof data1 === "string"){
if(func2(data1) > 131072){
const err3 = {instancePath:instancePath+"/text",schemaPath:"#/oneOf/0/properties/text/maxLength",keyword:"maxLength",params:{limit: 131072},message:"must NOT have more than 131072 characters"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
else {
if(func2(data1) < 1){
const err4 = {instancePath:instancePath+"/text",schemaPath:"#/oneOf/0/properties/text/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
}
}
else {
const err5 = {instancePath:instancePath+"/text",schemaPath:"#/oneOf/0/properties/text/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
var valid1 = _errs5 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.marks !== undefined){
let data2 = data.marks;
const _errs7 = errors;
if(errors === _errs7){
if(Array.isArray(data2)){
if(data2.length > 3){
const err6 = {instancePath:instancePath+"/marks",schemaPath:"#/oneOf/0/properties/marks/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
else {
var valid2 = true;
const len0 = data2.length;
for(let i0=0; i0<len0; i0++){
let data3 = data2[i0];
const _errs9 = errors;
const _errs11 = errors;
let valid4 = false;
let passing1 = null;
const _errs12 = errors;
if(errors === _errs12){
if(data3 && typeof data3 == "object" && !Array.isArray(data3)){
let missing1;
if((data3.type === undefined) && (missing1 = "type")){
const err7 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
else {
const _errs14 = errors;
for(const key1 in data3){
if(!(key1 === "type")){
const err8 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
break;
}
}
if(_errs14 === errors){
if(data3.type !== undefined){
let data4 = data3.type;
if(!((data4 === "bold") || (data4 === "italic"))){
const err9 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/properties/type/enum",keyword:"enum",params:{allowedValues: schema99.oneOf[0].properties.type.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
}
}
}
else {
const err10 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
}
var _valid1 = _errs12 === errors;
if(_valid1){
valid4 = true;
passing1 = 0;
var props0 = true;
}
const _errs16 = errors;
if(errors === _errs16){
if(data3 && typeof data3 == "object" && !Array.isArray(data3)){
let missing2;
if(((data3.type === undefined) && (missing2 = "type")) || ((data3.attrs === undefined) && (missing2 = "attrs"))){
const err11 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
else {
const _errs18 = errors;
for(const key2 in data3){
if(!((key2 === "type") || (key2 === "attrs"))){
const err12 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
break;
}
}
if(_errs18 === errors){
if(data3.type !== undefined){
const _errs19 = errors;
if("link" !== data3.type){
const err13 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/type/const",keyword:"const",params:{allowedValue: "link"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
var valid6 = _errs19 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data3.attrs !== undefined){
let data6 = data3.attrs;
const _errs20 = errors;
if(errors === _errs20){
if(data6 && typeof data6 == "object" && !Array.isArray(data6)){
let missing3;
if((data6.href === undefined) && (missing3 = "href")){
const err14 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
else {
const _errs22 = errors;
for(const key3 in data6){
if(!(key3 === "href")){
const err15 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
break;
}
}
if(_errs22 === errors){
if(data6.href !== undefined){
let data7 = data6.href;
const _errs23 = errors;
if(errors === _errs23){
if(typeof data7 === "string"){
if(func2(data7) > 2048){
const err16 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
else {
if(!pattern54.test(data7)){
const err17 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/properties/href/pattern",keyword:"pattern",params:{pattern: "^(?:https://|/(?!/)|#|mailto:|tel:)"},message:"must match pattern \""+"^(?:https://|/(?!/)|#|mailto:|tel:)"+"\""};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
}
}
else {
const err18 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
}
}
}
}
}
else {
const err19 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
}
var valid6 = _errs20 === errors;
}
else {
var valid6 = true;
}
}
}
}
}
else {
const err20 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
}
var _valid1 = _errs16 === errors;
if(_valid1 && valid4){
valid4 = false;
passing1 = [passing1, 1];
}
else {
if(_valid1){
valid4 = true;
passing1 = 1;
if(props0 !== true){
props0 = true;
}
}
}
if(!valid4){
const err21 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/RuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf",keyword:"oneOf",params:{passingSchemas: passing1},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
else {
errors = _errs11;
if(vErrors !== null){
if(_errs11){
vErrors.length = _errs11;
}
else {
vErrors = null;
}
}
}
var valid2 = _errs9 === errors;
if(!valid2){
break;
}
}
}
}
else {
const err22 = {instancePath:instancePath+"/marks",schemaPath:"#/oneOf/0/properties/marks/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
}
var valid1 = _errs7 === errors;
}
else {
var valid1 = true;
}
}
}
}
}
}
else {
const err23 = {instancePath,schemaPath:"#/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
}
var _valid0 = _errs1 === errors;
if(_valid0){
valid0 = true;
passing0 = 0;
var props1 = true;
}
const _errs25 = errors;
if(errors === _errs25){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing4;
if(((data.type === undefined) && (missing4 = "type")) || ((data.attrs === undefined) && (missing4 = "attrs"))){
const err24 = {instancePath,schemaPath:"#/oneOf/1/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
else {
const _errs27 = errors;
for(const key4 in data){
if(!(((key4 === "type") || (key4 === "attrs")) || (key4 === "content"))){
const err25 = {instancePath,schemaPath:"#/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
break;
}
}
if(_errs27 === errors){
if(data.type !== undefined){
const _errs28 = errors;
if("heading" !== data.type){
const err26 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/1/properties/type/const",keyword:"const",params:{allowedValue: "heading"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
var valid8 = _errs28 === errors;
}
else {
var valid8 = true;
}
if(valid8){
if(data.attrs !== undefined){
let data9 = data.attrs;
const _errs29 = errors;
if(errors === _errs29){
if(data9 && typeof data9 == "object" && !Array.isArray(data9)){
let missing5;
if((data9.level === undefined) && (missing5 = "level")){
const err27 = {instancePath:instancePath+"/attrs",schemaPath:"#/oneOf/1/properties/attrs/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
else {
const _errs31 = errors;
for(const key5 in data9){
if(!(key5 === "level")){
const err28 = {instancePath:instancePath+"/attrs",schemaPath:"#/oneOf/1/properties/attrs/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
break;
}
}
if(_errs31 === errors){
if(data9.level !== undefined){
let data10 = data9.level;
if(!((data10 === 2) || (data10 === 3))){
const err29 = {instancePath:instancePath+"/attrs/level",schemaPath:"#/oneOf/1/properties/attrs/properties/level/enum",keyword:"enum",params:{allowedValues: schema98.oneOf[1].properties.attrs.properties.level.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
}
}
}
}
else {
const err30 = {instancePath:instancePath+"/attrs",schemaPath:"#/oneOf/1/properties/attrs/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
}
var valid8 = _errs29 === errors;
}
else {
var valid8 = true;
}
if(valid8){
if(data.content !== undefined){
let data11 = data.content;
const _errs33 = errors;
if(errors === _errs33){
if(Array.isArray(data11)){
if(data11.length > 10000){
const err31 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/1/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
else {
var valid10 = true;
const len1 = data11.length;
for(let i1=0; i1<len1; i1++){
const _errs35 = errors;
if(!(wrapper2.validate(data11[i1], {instancePath:instancePath+"/content/" + i1,parentData:data11,parentDataProperty:i1,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? wrapper2.validate.errors : vErrors.concat(wrapper2.validate.errors);
errors = vErrors.length;
}
var valid10 = _errs35 === errors;
if(!valid10){
break;
}
}
}
}
else {
const err32 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/1/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
}
var valid8 = _errs33 === errors;
}
else {
var valid8 = true;
}
}
}
}
}
}
else {
const err33 = {instancePath,schemaPath:"#/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
}
var _valid0 = _errs25 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid0 = true;
passing0 = 1;
if(props1 !== true){
props1 = true;
}
}
const _errs36 = errors;
if(errors === _errs36){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing6;
if((data.type === undefined) && (missing6 = "type")){
const err34 = {instancePath,schemaPath:"#/oneOf/2/required",keyword:"required",params:{missingProperty: missing6},message:"must have required property '"+missing6+"'"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
}
else {
const _errs38 = errors;
for(const key6 in data){
if(!((key6 === "type") || (key6 === "content"))){
const err35 = {instancePath,schemaPath:"#/oneOf/2/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key6},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
break;
}
}
if(_errs38 === errors){
if(data.type !== undefined){
let data13 = data.type;
const _errs39 = errors;
if(!(((((data13 === "paragraph") || (data13 === "bulletList")) || (data13 === "orderedList")) || (data13 === "listItem")) || (data13 === "blockquote"))){
const err36 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/2/properties/type/enum",keyword:"enum",params:{allowedValues: schema98.oneOf[2].properties.type.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err36];
}
else {
vErrors.push(err36);
}
errors++;
}
var valid11 = _errs39 === errors;
}
else {
var valid11 = true;
}
if(valid11){
if(data.content !== undefined){
let data14 = data.content;
const _errs40 = errors;
if(errors === _errs40){
if(Array.isArray(data14)){
if(data14.length > 10000){
const err37 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/2/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"};
if(vErrors === null){
vErrors = [err37];
}
else {
vErrors.push(err37);
}
errors++;
}
else {
var valid12 = true;
const len2 = data14.length;
for(let i2=0; i2<len2; i2++){
const _errs42 = errors;
if(!(wrapper2.validate(data14[i2], {instancePath:instancePath+"/content/" + i2,parentData:data14,parentDataProperty:i2,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? wrapper2.validate.errors : vErrors.concat(wrapper2.validate.errors);
errors = vErrors.length;
}
var valid12 = _errs42 === errors;
if(!valid12){
break;
}
}
}
}
else {
const err38 = {instancePath:instancePath+"/content",schemaPath:"#/oneOf/2/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err38];
}
else {
vErrors.push(err38);
}
errors++;
}
}
var valid11 = _errs40 === errors;
}
else {
var valid11 = true;
}
}
}
}
}
else {
const err39 = {instancePath,schemaPath:"#/oneOf/2/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err39];
}
else {
vErrors.push(err39);
}
errors++;
}
}
var _valid0 = _errs36 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 2];
}
else {
if(_valid0){
valid0 = true;
passing0 = 2;
if(props1 !== true){
props1 = true;
}
}
const _errs43 = errors;
if(errors === _errs43){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing7;
if((data.type === undefined) && (missing7 = "type")){
const err40 = {instancePath,schemaPath:"#/oneOf/3/required",keyword:"required",params:{missingProperty: missing7},message:"must have required property '"+missing7+"'"};
if(vErrors === null){
vErrors = [err40];
}
else {
vErrors.push(err40);
}
errors++;
}
else {
const _errs45 = errors;
for(const key7 in data){
if(!(key7 === "type")){
const err41 = {instancePath,schemaPath:"#/oneOf/3/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key7},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err41];
}
else {
vErrors.push(err41);
}
errors++;
break;
}
}
if(_errs45 === errors){
if(data.type !== undefined){
if("hardBreak" !== data.type){
const err42 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/3/properties/type/const",keyword:"const",params:{allowedValue: "hardBreak"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err42];
}
else {
vErrors.push(err42);
}
errors++;
}
}
}
}
}
else {
const err43 = {instancePath,schemaPath:"#/oneOf/3/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err43];
}
else {
vErrors.push(err43);
}
errors++;
}
}
var _valid0 = _errs43 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 3];
}
else {
if(_valid0){
valid0 = true;
passing0 = 3;
if(props1 !== true){
props1 = true;
}
}
}
}
}
if(!valid0){
const err44 = {instancePath,schemaPath:"#/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err44];
}
else {
vErrors.push(err44);
}
errors++;
validate98.errors = vErrors;
return false;
}
else {
errors = _errs0;
if(vErrors !== null){
if(_errs0){
vErrors.length = _errs0;
}
else {
vErrors = null;
}
}
}
validate98.errors = vErrors;
evaluated0.props = props1;
return errors === 0;
}
validate98.evaluated = {"dynamicProps":true,"dynamicItems":false};


function validate97(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate97.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((data.type === undefined) && (missing0 = "type")) || ((data.content === undefined) && (missing0 = "content"))){
validate97.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((key0 === "type") || (key0 === "content"))){
validate97.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.type !== undefined){
const _errs2 = errors;
if("doc" !== data.type){
validate97.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "doc"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.content !== undefined){
let data1 = data.content;
const _errs3 = errors;
if(errors === _errs3){
if(Array.isArray(data1)){
if(data1.length > 10000){
validate97.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data1.length;
for(let i0=0; i0<len0; i0++){
const _errs5 = errors;
if(!(validate98(data1[i0], {instancePath:instancePath+"/content/" + i0,parentData:data1,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate98.errors : vErrors.concat(validate98.errors);
errors = vErrors.length;
}
var valid1 = _errs5 === errors;
if(!valid1){
break;
}
}
}
}
else {
validate97.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs3 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
else {
validate97.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate97.errors = vErrors;
return errors === 0;
}
validate97.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate96(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate96.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((data.title === undefined) && (missing0 = "title")) || ((data.body === undefined) && (missing0 = "body"))) || ((data.locale === undefined) && (missing0 = "locale"))){
validate96.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((key0 === "title") || (key0 === "body")) || (key0 === "locale"))){
validate96.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.title !== undefined){
let data0 = data.title;
const _errs2 = errors;
if(errors === _errs2){
if(typeof data0 === "string"){
if(func2(data0) > 160){
validate96.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data0) < 1){
validate96.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate96.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.body !== undefined){
const _errs4 = errors;
if(!(validate97(data.body, {instancePath:instancePath+"/body",parentData:data,parentDataProperty:"body",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate97.errors : vErrors.concat(validate97.errors);
errors = vErrors.length;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.locale !== undefined){
let data2 = data.locale;
const _errs5 = errors;
if(errors === _errs5){
if(typeof data2 === "string"){
if(func2(data2) > 35){
validate96.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data2)){
validate96.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate96.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
else {
validate96.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate96.errors = vErrors;
return errors === 0;
}
validate96.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate93(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate93.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((((((data.contractVersion === undefined) && (missing0 = "contractVersion")) || ((data.contentRevision === undefined) && (missing0 = "contentRevision"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.policy === undefined) && (missing0 = "policy"))) || ((data.messages === undefined) && (missing0 = "messages"))) || ((data.logo === undefined) && (missing0 = "logo"))) || ((data.whiteLogo === undefined) && (missing0 = "whiteLogo"))) || ((data.legalPage === undefined) && (missing0 = "legalPage"))) || ((data.selectedCatalogueId === undefined) && (missing0 = "selectedCatalogueId"))){
validate93.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema91.properties, key0))){
validate93.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.contractVersion !== undefined){
let data0 = data.contractVersion;
const _errs2 = errors;
if(!(((typeof data0 == "number") && (!(data0 % 1) && !isNaN(data0))) && (isFinite(data0)))){
validate93.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(1 !== data0){
validate93.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.contentRevision !== undefined){
let data1 = data.contentRevision;
const _errs4 = errors;
if(errors === _errs4){
if(typeof data1 === "string"){
if(!pattern71.test(data1)){
validate93.errors = [{instancePath:instancePath+"/contentRevision",schemaPath:"#/properties/contentRevision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""}];
return false;
}
}
else {
validate93.errors = [{instancePath:instancePath+"/contentRevision",schemaPath:"#/properties/contentRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.locale !== undefined){
let data2 = data.locale;
const _errs6 = errors;
if(errors === _errs6){
if(typeof data2 === "string"){
if(func2(data2) > 35){
validate93.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern4.test(data2)){
validate93.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate93.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.policy !== undefined){
const _errs8 = errors;
if(!(validate94(data.policy, {instancePath:instancePath+"/policy",parentData:data,parentDataProperty:"policy",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate94.errors : vErrors.concat(validate94.errors);
errors = vErrors.length;
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.messages !== undefined){
let data4 = data.messages;
const _errs9 = errors;
if(errors === _errs9){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
if(Object.keys(data4).length > 5000){
validate93.errors = [{instancePath:instancePath+"/messages",schemaPath:"#/properties/messages/maxProperties",keyword:"maxProperties",params:{limit: 5000},message:"must NOT have more than 5000 properties"}];
return false;
}
else {
for(const key1 in data4){
let data5 = data4[key1];
const _errs12 = errors;
if(errors === _errs12){
if(typeof data5 === "string"){
if(func2(data5) > 20000){
validate93.errors = [{instancePath:instancePath+"/messages/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/properties/messages/additionalProperties/maxLength",keyword:"maxLength",params:{limit: 20000},message:"must NOT have more than 20000 characters"}];
return false;
}
}
else {
validate93.errors = [{instancePath:instancePath+"/messages/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/properties/messages/additionalProperties/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs12 === errors;
if(!valid1){
break;
}
}
}
}
else {
validate93.errors = [{instancePath:instancePath+"/messages",schemaPath:"#/properties/messages/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs9 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.logo !== undefined){
let data6 = data.logo;
const _errs14 = errors;
const _errs15 = errors;
let valid2 = false;
const _errs16 = errors;
const _errs17 = errors;
if(errors === _errs17){
if(data6 && typeof data6 == "object" && !Array.isArray(data6)){
let missing1;
if((((((data6.id === undefined) && (missing1 = "id")) || ((data6.width === undefined) && (missing1 = "width"))) || ((data6.height === undefined) && (missing1 = "height"))) || ((data6.byteSize === undefined) && (missing1 = "byteSize"))) || ((data6.mimeType === undefined) && (missing1 = "mimeType"))){
const err0 = {instancePath:instancePath+"/logo",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs19 = errors;
for(const key2 in data6){
if(!(((((key2 === "id") || (key2 === "width")) || (key2 === "height")) || (key2 === "byteSize")) || (key2 === "mimeType"))){
const err1 = {instancePath:instancePath+"/logo",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs19 === errors){
if(data6.id !== undefined){
let data7 = data6.id;
const _errs20 = errors;
if(errors === _errs20){
if(errors === _errs20){
if(typeof data7 === "string"){
if(!(formats0.test(data7))){
const err2 = {instancePath:instancePath+"/logo/id",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
}
else {
const err3 = {instancePath:instancePath+"/logo/id",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
}
}
var valid4 = _errs20 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.width !== undefined){
let data8 = data6.width;
const _errs22 = errors;
if(!(((typeof data8 == "number") && (!(data8 % 1) && !isNaN(data8))) && (isFinite(data8)))){
const err4 = {instancePath:instancePath+"/logo/width",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
if(errors === _errs22){
if((typeof data8 == "number") && (isFinite(data8))){
if(data8 < 1 || isNaN(data8)){
const err5 = {instancePath:instancePath+"/logo/width",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
}
}
var valid4 = _errs22 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.height !== undefined){
let data9 = data6.height;
const _errs24 = errors;
if(!(((typeof data9 == "number") && (!(data9 % 1) && !isNaN(data9))) && (isFinite(data9)))){
const err6 = {instancePath:instancePath+"/logo/height",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
if(errors === _errs24){
if((typeof data9 == "number") && (isFinite(data9))){
if(data9 < 1 || isNaN(data9)){
const err7 = {instancePath:instancePath+"/logo/height",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
}
var valid4 = _errs24 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.byteSize !== undefined){
let data10 = data6.byteSize;
const _errs26 = errors;
if(!(((typeof data10 == "number") && (!(data10 % 1) && !isNaN(data10))) && (isFinite(data10)))){
const err8 = {instancePath:instancePath+"/logo/byteSize",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
if(errors === _errs26){
if((typeof data10 == "number") && (isFinite(data10))){
if(data10 < 1 || isNaN(data10)){
const err9 = {instancePath:instancePath+"/logo/byteSize",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
}
var valid4 = _errs26 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.mimeType !== undefined){
let data11 = data6.mimeType;
const _errs28 = errors;
if(typeof data11 !== "string"){
const err10 = {instancePath:instancePath+"/logo/mimeType",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
if(!(data11 === "image/webp")){
const err11 = {instancePath:instancePath+"/logo/mimeType",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/enum",keyword:"enum",params:{allowedValues: schema94.properties.mimeType.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
var valid4 = _errs28 === errors;
}
else {
var valid4 = true;
}
}
}
}
}
}
}
}
else {
const err12 = {instancePath:instancePath+"/logo",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
}
var _valid0 = _errs16 === errors;
valid2 = valid2 || _valid0;
const _errs30 = errors;
if(data6 !== null){
const err13 = {instancePath:instancePath+"/logo",schemaPath:"#/properties/logo/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
var _valid0 = _errs30 === errors;
valid2 = valid2 || _valid0;
if(!valid2){
const err14 = {instancePath:instancePath+"/logo",schemaPath:"#/properties/logo/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
validate93.errors = vErrors;
return false;
}
else {
errors = _errs15;
if(vErrors !== null){
if(_errs15){
vErrors.length = _errs15;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs14 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.whiteLogo !== undefined){
let data12 = data.whiteLogo;
const _errs32 = errors;
const _errs33 = errors;
let valid5 = false;
const _errs34 = errors;
const _errs35 = errors;
if(errors === _errs35){
if(data12 && typeof data12 == "object" && !Array.isArray(data12)){
let missing2;
if((((((data12.id === undefined) && (missing2 = "id")) || ((data12.width === undefined) && (missing2 = "width"))) || ((data12.height === undefined) && (missing2 = "height"))) || ((data12.byteSize === undefined) && (missing2 = "byteSize"))) || ((data12.mimeType === undefined) && (missing2 = "mimeType"))){
const err15 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
else {
const _errs37 = errors;
for(const key3 in data12){
if(!(((((key3 === "id") || (key3 === "width")) || (key3 === "height")) || (key3 === "byteSize")) || (key3 === "mimeType"))){
const err16 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
break;
}
}
if(_errs37 === errors){
if(data12.id !== undefined){
let data13 = data12.id;
const _errs38 = errors;
if(errors === _errs38){
if(errors === _errs38){
if(typeof data13 === "string"){
if(!(formats0.test(data13))){
const err17 = {instancePath:instancePath+"/whiteLogo/id",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
}
else {
const err18 = {instancePath:instancePath+"/whiteLogo/id",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
}
}
var valid7 = _errs38 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data12.width !== undefined){
let data14 = data12.width;
const _errs40 = errors;
if(!(((typeof data14 == "number") && (!(data14 % 1) && !isNaN(data14))) && (isFinite(data14)))){
const err19 = {instancePath:instancePath+"/whiteLogo/width",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
if(errors === _errs40){
if((typeof data14 == "number") && (isFinite(data14))){
if(data14 < 1 || isNaN(data14)){
const err20 = {instancePath:instancePath+"/whiteLogo/width",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
}
}
var valid7 = _errs40 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data12.height !== undefined){
let data15 = data12.height;
const _errs42 = errors;
if(!(((typeof data15 == "number") && (!(data15 % 1) && !isNaN(data15))) && (isFinite(data15)))){
const err21 = {instancePath:instancePath+"/whiteLogo/height",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
if(errors === _errs42){
if((typeof data15 == "number") && (isFinite(data15))){
if(data15 < 1 || isNaN(data15)){
const err22 = {instancePath:instancePath+"/whiteLogo/height",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
}
}
var valid7 = _errs42 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data12.byteSize !== undefined){
let data16 = data12.byteSize;
const _errs44 = errors;
if(!(((typeof data16 == "number") && (!(data16 % 1) && !isNaN(data16))) && (isFinite(data16)))){
const err23 = {instancePath:instancePath+"/whiteLogo/byteSize",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
if(errors === _errs44){
if((typeof data16 == "number") && (isFinite(data16))){
if(data16 < 1 || isNaN(data16)){
const err24 = {instancePath:instancePath+"/whiteLogo/byteSize",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
}
var valid7 = _errs44 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data12.mimeType !== undefined){
let data17 = data12.mimeType;
const _errs46 = errors;
if(typeof data17 !== "string"){
const err25 = {instancePath:instancePath+"/whiteLogo/mimeType",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
if(!(data17 === "image/webp")){
const err26 = {instancePath:instancePath+"/whiteLogo/mimeType",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/enum",keyword:"enum",params:{allowedValues: schema94.properties.mimeType.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
var valid7 = _errs46 === errors;
}
else {
var valid7 = true;
}
}
}
}
}
}
}
}
else {
const err27 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/$defs/RuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
}
var _valid1 = _errs34 === errors;
valid5 = valid5 || _valid1;
const _errs48 = errors;
if(data12 !== null){
const err28 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/properties/whiteLogo/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
var _valid1 = _errs48 === errors;
valid5 = valid5 || _valid1;
if(!valid5){
const err29 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/properties/whiteLogo/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
validate93.errors = vErrors;
return false;
}
else {
errors = _errs33;
if(vErrors !== null){
if(_errs33){
vErrors.length = _errs33;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs32 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.legalPage !== undefined){
let data18 = data.legalPage;
const _errs50 = errors;
const _errs51 = errors;
let valid8 = false;
const _errs52 = errors;
if(!(validate96(data18, {instancePath:instancePath+"/legalPage",parentData:data,parentDataProperty:"legalPage",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate96.errors : vErrors.concat(validate96.errors);
errors = vErrors.length;
}
var _valid2 = _errs52 === errors;
valid8 = valid8 || _valid2;
const _errs53 = errors;
if(data18 !== null){
const err30 = {instancePath:instancePath+"/legalPage",schemaPath:"#/properties/legalPage/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
var _valid2 = _errs53 === errors;
valid8 = valid8 || _valid2;
if(!valid8){
const err31 = {instancePath:instancePath+"/legalPage",schemaPath:"#/properties/legalPage/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
validate93.errors = vErrors;
return false;
}
else {
errors = _errs51;
if(vErrors !== null){
if(_errs51){
vErrors.length = _errs51;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs50 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.selectedCatalogueId !== undefined){
let data19 = data.selectedCatalogueId;
const _errs55 = errors;
if(errors === _errs55){
if(typeof data19 === "string"){
if(func2(data19) > 160){
validate93.errors = [{instancePath:instancePath+"/selectedCatalogueId",schemaPath:"#/properties/selectedCatalogueId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data19) < 1){
validate93.errors = [{instancePath:instancePath+"/selectedCatalogueId",schemaPath:"#/properties/selectedCatalogueId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate93.errors = [{instancePath:instancePath+"/selectedCatalogueId",schemaPath:"#/properties/selectedCatalogueId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs55 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate93.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate93.errors = vErrors;
return errors === 0;
}
validate93.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema102 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"state":{"const":"disabled"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"unavailable"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"ready"},"projection":{"$ref":"#/$defs/OurTeamPublicProjection"}},"required":["state","projection"]}]};
const schema103 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"releaseId":{"type":"string","format":"uuid"},"pageKey":{"type":"string","enum":["home","news","artworks","exhibitions","publications","expertise","contact","artworkDetail","galerist"]},"locale":{"type":"string"},"section":{"anyOf":[{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"afterSectionId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]},"title":{"type":"string","maxLength":200},"founders":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"firstName":{"type":"string","minLength":1,"maxLength":100},"lastName":{"type":"string","minLength":1,"maxLength":100},"photo":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]}},"required":["font"]}}]},"focalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]},"email":{"type":"string","format":"email","maxLength":254},"phone":{"type":"string","maxLength":64},"position":{"type":"string","minLength":1,"maxLength":120}},"required":["id","firstName","lastName","photo","focalPoint"]}},"members":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"firstName":{"type":"string","minLength":1,"maxLength":100},"lastName":{"type":"string","minLength":1,"maxLength":100},"photo":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]}},"required":["font"]}}]},"focalPoint":{"type":"object","additionalProperties":false,"properties":{"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}},"required":["x","y"]},"email":{"type":"string","format":"email","maxLength":254},"phone":{"type":"string","maxLength":64},"position":{"type":"string","minLength":1,"maxLength":120}},"required":["id","firstName","lastName","photo","focalPoint"]}}},"required":["id","afterSectionId","title","founders","members"]},{"type":"null"}]}},"required":["schemaVersion","releaseId","pageKey","locale","section"]};

function validate103(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate103.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
let passing0 = null;
const _errs1 = errors;
if(errors === _errs1){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((data.state === undefined) && (missing0 = "state")){
const err0 = {instancePath,schemaPath:"#/oneOf/0/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs3 = errors;
for(const key0 in data){
if(!(key0 === "state")){
const err1 = {instancePath,schemaPath:"#/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs3 === errors){
if(data.state !== undefined){
if("disabled" !== data.state){
const err2 = {instancePath:instancePath+"/state",schemaPath:"#/oneOf/0/properties/state/const",keyword:"const",params:{allowedValue: "disabled"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
}
}
}
}
else {
const err3 = {instancePath,schemaPath:"#/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
}
var _valid0 = _errs1 === errors;
if(_valid0){
valid0 = true;
passing0 = 0;
var props0 = true;
}
const _errs5 = errors;
if(errors === _errs5){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing1;
if((data.state === undefined) && (missing1 = "state")){
const err4 = {instancePath,schemaPath:"#/oneOf/1/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
else {
const _errs7 = errors;
for(const key1 in data){
if(!(key1 === "state")){
const err5 = {instancePath,schemaPath:"#/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
break;
}
}
if(_errs7 === errors){
if(data.state !== undefined){
if("unavailable" !== data.state){
const err6 = {instancePath:instancePath+"/state",schemaPath:"#/oneOf/1/properties/state/const",keyword:"const",params:{allowedValue: "unavailable"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
}
}
}
else {
const err7 = {instancePath,schemaPath:"#/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
var _valid0 = _errs5 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid0 = true;
passing0 = 1;
if(props0 !== true){
props0 = true;
}
}
const _errs9 = errors;
if(errors === _errs9){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing2;
if(((data.state === undefined) && (missing2 = "state")) || ((data.projection === undefined) && (missing2 = "projection"))){
const err8 = {instancePath,schemaPath:"#/oneOf/2/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
else {
const _errs11 = errors;
for(const key2 in data){
if(!((key2 === "state") || (key2 === "projection"))){
const err9 = {instancePath,schemaPath:"#/oneOf/2/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
break;
}
}
if(_errs11 === errors){
if(data.state !== undefined){
const _errs12 = errors;
if("ready" !== data.state){
const err10 = {instancePath:instancePath+"/state",schemaPath:"#/oneOf/2/properties/state/const",keyword:"const",params:{allowedValue: "ready"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
var valid3 = _errs12 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data.projection !== undefined){
let data3 = data.projection;
const _errs13 = errors;
const _errs14 = errors;
if(errors === _errs14){
if(data3 && typeof data3 == "object" && !Array.isArray(data3)){
let missing3;
if((((((data3.schemaVersion === undefined) && (missing3 = "schemaVersion")) || ((data3.releaseId === undefined) && (missing3 = "releaseId"))) || ((data3.pageKey === undefined) && (missing3 = "pageKey"))) || ((data3.locale === undefined) && (missing3 = "locale"))) || ((data3.section === undefined) && (missing3 = "section"))){
const err11 = {instancePath:instancePath+"/projection",schemaPath:"#/$defs/OurTeamPublicProjection/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
else {
const _errs16 = errors;
for(const key3 in data3){
if(!(((((key3 === "schemaVersion") || (key3 === "releaseId")) || (key3 === "pageKey")) || (key3 === "locale")) || (key3 === "section"))){
const err12 = {instancePath:instancePath+"/projection",schemaPath:"#/$defs/OurTeamPublicProjection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
break;
}
}
if(_errs16 === errors){
if(data3.schemaVersion !== undefined){
const _errs17 = errors;
if(1 !== data3.schemaVersion){
const err13 = {instancePath:instancePath+"/projection/schemaVersion",schemaPath:"#/$defs/OurTeamPublicProjection/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
var valid5 = _errs17 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data3.releaseId !== undefined){
let data5 = data3.releaseId;
const _errs18 = errors;
if(errors === _errs18){
if(errors === _errs18){
if(typeof data5 === "string"){
if(!(formats0.test(data5))){
const err14 = {instancePath:instancePath+"/projection/releaseId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/releaseId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
}
else {
const err15 = {instancePath:instancePath+"/projection/releaseId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/releaseId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
}
}
var valid5 = _errs18 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data3.pageKey !== undefined){
let data6 = data3.pageKey;
const _errs20 = errors;
if(typeof data6 !== "string"){
const err16 = {instancePath:instancePath+"/projection/pageKey",schemaPath:"#/$defs/OurTeamPublicProjection/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
if(!(((((((((data6 === "home") || (data6 === "news")) || (data6 === "artworks")) || (data6 === "exhibitions")) || (data6 === "publications")) || (data6 === "expertise")) || (data6 === "contact")) || (data6 === "artworkDetail")) || (data6 === "galerist"))){
const err17 = {instancePath:instancePath+"/projection/pageKey",schemaPath:"#/$defs/OurTeamPublicProjection/properties/pageKey/enum",keyword:"enum",params:{allowedValues: schema103.properties.pageKey.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
var valid5 = _errs20 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data3.locale !== undefined){
const _errs22 = errors;
if(typeof data3.locale !== "string"){
const err18 = {instancePath:instancePath+"/projection/locale",schemaPath:"#/$defs/OurTeamPublicProjection/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
var valid5 = _errs22 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data3.section !== undefined){
let data8 = data3.section;
const _errs24 = errors;
const _errs25 = errors;
let valid6 = false;
const _errs26 = errors;
if(errors === _errs26){
if(data8 && typeof data8 == "object" && !Array.isArray(data8)){
let missing4;
if((((((data8.id === undefined) && (missing4 = "id")) || ((data8.afterSectionId === undefined) && (missing4 = "afterSectionId"))) || ((data8.title === undefined) && (missing4 = "title"))) || ((data8.founders === undefined) && (missing4 = "founders"))) || ((data8.members === undefined) && (missing4 = "members"))){
const err19 = {instancePath:instancePath+"/projection/section",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
else {
const _errs28 = errors;
for(const key4 in data8){
if(!(((((key4 === "id") || (key4 === "afterSectionId")) || (key4 === "title")) || (key4 === "founders")) || (key4 === "members"))){
const err20 = {instancePath:instancePath+"/projection/section",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
break;
}
}
if(_errs28 === errors){
if(data8.id !== undefined){
let data9 = data8.id;
const _errs29 = errors;
if(errors === _errs29){
if(errors === _errs29){
if(typeof data9 === "string"){
if(!(formats0.test(data9))){
const err21 = {instancePath:instancePath+"/projection/section/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
}
else {
const err22 = {instancePath:instancePath+"/projection/section/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
}
}
var valid7 = _errs29 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data8.afterSectionId !== undefined){
let data10 = data8.afterSectionId;
const _errs31 = errors;
const _errs32 = errors;
let valid8 = false;
const _errs33 = errors;
if(errors === _errs33){
if(errors === _errs33){
if(typeof data10 === "string"){
if(!(formats0.test(data10))){
const err23 = {instancePath:instancePath+"/projection/section/afterSectionId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/afterSectionId/anyOf/0/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
}
else {
const err24 = {instancePath:instancePath+"/projection/section/afterSectionId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/afterSectionId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
}
var _valid2 = _errs33 === errors;
valid8 = valid8 || _valid2;
const _errs35 = errors;
if(data10 !== null){
const err25 = {instancePath:instancePath+"/projection/section/afterSectionId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/afterSectionId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
var _valid2 = _errs35 === errors;
valid8 = valid8 || _valid2;
if(!valid8){
const err26 = {instancePath:instancePath+"/projection/section/afterSectionId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/afterSectionId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
else {
errors = _errs32;
if(vErrors !== null){
if(_errs32){
vErrors.length = _errs32;
}
else {
vErrors = null;
}
}
}
var valid7 = _errs31 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data8.title !== undefined){
let data11 = data8.title;
const _errs37 = errors;
if(errors === _errs37){
if(typeof data11 === "string"){
if(func2(data11) > 200){
const err27 = {instancePath:instancePath+"/projection/section/title",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/title/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
}
else {
const err28 = {instancePath:instancePath+"/projection/section/title",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/title/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
}
var valid7 = _errs37 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data8.founders !== undefined){
let data12 = data8.founders;
const _errs39 = errors;
if(errors === _errs39){
if(Array.isArray(data12)){
var valid9 = true;
const len0 = data12.length;
for(let i0=0; i0<len0; i0++){
let data13 = data12[i0];
const _errs41 = errors;
if(errors === _errs41){
if(data13 && typeof data13 == "object" && !Array.isArray(data13)){
let missing5;
if((((((data13.id === undefined) && (missing5 = "id")) || ((data13.firstName === undefined) && (missing5 = "firstName"))) || ((data13.lastName === undefined) && (missing5 = "lastName"))) || ((data13.photo === undefined) && (missing5 = "photo"))) || ((data13.focalPoint === undefined) && (missing5 = "focalPoint"))){
const err29 = {instancePath:instancePath+"/projection/section/founders/" + i0,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
else {
const _errs43 = errors;
for(const key5 in data13){
if(!((((((((key5 === "id") || (key5 === "firstName")) || (key5 === "lastName")) || (key5 === "photo")) || (key5 === "focalPoint")) || (key5 === "email")) || (key5 === "phone")) || (key5 === "position"))){
const err30 = {instancePath:instancePath+"/projection/section/founders/" + i0,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
break;
}
}
if(_errs43 === errors){
if(data13.id !== undefined){
let data14 = data13.id;
const _errs44 = errors;
if(errors === _errs44){
if(errors === _errs44){
if(typeof data14 === "string"){
if(!(formats0.test(data14))){
const err31 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
else {
const err32 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
}
}
var valid10 = _errs44 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data13.firstName !== undefined){
let data15 = data13.firstName;
const _errs46 = errors;
if(errors === _errs46){
if(typeof data15 === "string"){
if(func2(data15) > 100){
const err33 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/firstName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/firstName/maxLength",keyword:"maxLength",params:{limit: 100},message:"must NOT have more than 100 characters"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
else {
if(func2(data15) < 1){
const err34 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/firstName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/firstName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
}
}
}
else {
const err35 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/firstName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/firstName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
}
}
var valid10 = _errs46 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data13.lastName !== undefined){
let data16 = data13.lastName;
const _errs48 = errors;
if(errors === _errs48){
if(typeof data16 === "string"){
if(func2(data16) > 100){
const err36 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/lastName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/lastName/maxLength",keyword:"maxLength",params:{limit: 100},message:"must NOT have more than 100 characters"};
if(vErrors === null){
vErrors = [err36];
}
else {
vErrors.push(err36);
}
errors++;
}
else {
if(func2(data16) < 1){
const err37 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/lastName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/lastName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err37];
}
else {
vErrors.push(err37);
}
errors++;
}
}
}
else {
const err38 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/lastName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/lastName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err38];
}
else {
vErrors.push(err38);
}
errors++;
}
}
var valid10 = _errs48 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data13.photo !== undefined){
let data17 = data13.photo;
const _errs50 = errors;
const _errs53 = errors;
let valid12 = true;
const _errs54 = errors;
if(data17 && typeof data17 == "object" && !Array.isArray(data17)){
let missing6;
if((data17.kind === undefined) && (missing6 = "kind")){
const err39 = {};
if(vErrors === null){
vErrors = [err39];
}
else {
vErrors.push(err39);
}
errors++;
}
else {
if(data17.kind !== undefined){
if("font" !== data17.kind){
const err40 = {};
if(vErrors === null){
vErrors = [err40];
}
else {
vErrors.push(err40);
}
errors++;
}
}
}
}
var _valid3 = _errs54 === errors;
errors = _errs53;
if(vErrors !== null){
if(_errs53){
vErrors.length = _errs53;
}
else {
vErrors = null;
}
}
if(_valid3){
const _errs56 = errors;
if(data17 && typeof data17 == "object" && !Array.isArray(data17)){
let missing7;
if((data17.font === undefined) && (missing7 = "font")){
const err41 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/required",keyword:"required",params:{missingProperty: missing7},message:"must have required property '"+missing7+"'"};
if(vErrors === null){
vErrors = [err41];
}
else {
vErrors.push(err41);
}
errors++;
}
else {
if(data17.font !== undefined){
let data19 = data17.font;
const _errs57 = errors;
if(errors === _errs57){
if(data19 && typeof data19 == "object" && !Array.isArray(data19)){
let missing8;
if((((data19.familyId === undefined) && (missing8 = "familyId")) || ((data19.weight === undefined) && (missing8 = "weight"))) || ((data19.style === undefined) && (missing8 = "style"))){
const err42 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/required",keyword:"required",params:{missingProperty: missing8},message:"must have required property '"+missing8+"'"};
if(vErrors === null){
vErrors = [err42];
}
else {
vErrors.push(err42);
}
errors++;
}
else {
const _errs59 = errors;
for(const key6 in data19){
if(!(((key6 === "familyId") || (key6 === "weight")) || (key6 === "style"))){
const err43 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key6},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err43];
}
else {
vErrors.push(err43);
}
errors++;
break;
}
}
if(_errs59 === errors){
if(data19.familyId !== undefined){
let data20 = data19.familyId;
const _errs60 = errors;
if(errors === _errs60){
if(errors === _errs60){
if(typeof data20 === "string"){
if(!(formats0.test(data20))){
const err44 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err44];
}
else {
vErrors.push(err44);
}
errors++;
}
}
else {
const err45 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err45];
}
else {
vErrors.push(err45);
}
errors++;
}
}
}
var valid15 = _errs60 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data19.weight !== undefined){
let data21 = data19.weight;
const _errs62 = errors;
if(!(((typeof data21 == "number") && (!(data21 % 1) && !isNaN(data21))) && (isFinite(data21)))){
const err46 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err46];
}
else {
vErrors.push(err46);
}
errors++;
}
if(!(((((((((data21 === 100) || (data21 === 200)) || (data21 === 300)) || (data21 === 400)) || (data21 === 500)) || (data21 === 600)) || (data21 === 700)) || (data21 === 800)) || (data21 === 900))){
const err47 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/properties/weight/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.founders.items.properties.photo.allOf[0].then.properties.font.properties.weight.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err47];
}
else {
vErrors.push(err47);
}
errors++;
}
var valid15 = _errs62 === errors;
}
else {
var valid15 = true;
}
if(valid15){
if(data19.style !== undefined){
let data22 = data19.style;
const _errs64 = errors;
if(typeof data22 !== "string"){
const err48 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err48];
}
else {
vErrors.push(err48);
}
errors++;
}
if(!((data22 === "normal") || (data22 === "italic"))){
const err49 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/properties/style/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.founders.items.properties.photo.allOf[0].then.properties.font.properties.style.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err49];
}
else {
vErrors.push(err49);
}
errors++;
}
var valid15 = _errs64 === errors;
}
else {
var valid15 = true;
}
}
}
}
}
}
else {
const err50 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/then/properties/font/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err50];
}
else {
vErrors.push(err50);
}
errors++;
}
}
}
}
}
var _valid3 = _errs56 === errors;
valid12 = _valid3;
if(valid12){
var props1 = {};
props1.font = true;
props1.kind = true;
}
}
if(!valid12){
const err51 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/allOf/0/if",keyword:"if",params:{failingKeyword: "then"},message:"must match \"then\" schema"};
if(vErrors === null){
vErrors = [err51];
}
else {
vErrors.push(err51);
}
errors++;
}
if(errors === _errs50){
if(data17 && typeof data17 == "object" && !Array.isArray(data17)){
let missing9;
if((((((data17.id === undefined) && (missing9 = "id")) || ((data17.kind === undefined) && (missing9 = "kind"))) || ((data17.path === undefined) && (missing9 = "path"))) || ((data17.mimeType === undefined) && (missing9 = "mimeType"))) || ((data17.byteSize === undefined) && (missing9 = "byteSize"))){
const err52 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/required",keyword:"required",params:{missingProperty: missing9},message:"must have required property '"+missing9+"'"};
if(vErrors === null){
vErrors = [err52];
}
else {
vErrors.push(err52);
}
errors++;
}
else {
const _errs66 = errors;
for(const key7 in data17){
if(!(func1.call(schema103.properties.section.anyOf[0].properties.founders.items.properties.photo.properties, key7))){
const err53 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key7},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err53];
}
else {
vErrors.push(err53);
}
errors++;
break;
}
}
if(_errs66 === errors){
if(data17.id !== undefined){
let data23 = data17.id;
const _errs67 = errors;
if(errors === _errs67){
if(errors === _errs67){
if(typeof data23 === "string"){
if(!(formats0.test(data23))){
const err54 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err54];
}
else {
vErrors.push(err54);
}
errors++;
}
}
else {
const err55 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err55];
}
else {
vErrors.push(err55);
}
errors++;
}
}
}
var valid16 = _errs67 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.kind !== undefined){
let data24 = data17.kind;
const _errs69 = errors;
if(typeof data24 !== "string"){
const err56 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/kind",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/kind/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err56];
}
else {
vErrors.push(err56);
}
errors++;
}
if(!(((data24 === "image") || (data24 === "video")) || (data24 === "font"))){
const err57 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/kind",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/kind/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.founders.items.properties.photo.properties.kind.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err57];
}
else {
vErrors.push(err57);
}
errors++;
}
var valid16 = _errs69 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.path !== undefined){
let data25 = data17.path;
const _errs71 = errors;
if(errors === _errs71){
if(typeof data25 === "string"){
if(func2(data25) > 200){
const err58 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"};
if(vErrors === null){
vErrors = [err58];
}
else {
vErrors.push(err58);
}
errors++;
}
else {
if(!pattern38.test(data25)){
const err59 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""};
if(vErrors === null){
vErrors = [err59];
}
else {
vErrors.push(err59);
}
errors++;
}
}
}
else {
const err60 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err60];
}
else {
vErrors.push(err60);
}
errors++;
}
}
var valid16 = _errs71 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.mimeType !== undefined){
let data26 = data17.mimeType;
const _errs73 = errors;
if(errors === _errs73){
if(typeof data26 === "string"){
if(func2(data26) > 80){
const err61 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/mimeType",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/mimeType/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"};
if(vErrors === null){
vErrors = [err61];
}
else {
vErrors.push(err61);
}
errors++;
}
else {
if(!pattern39.test(data26)){
const err62 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/mimeType",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/mimeType/pattern",keyword:"pattern",params:{pattern: "^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"},message:"must match pattern \""+"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"+"\""};
if(vErrors === null){
vErrors = [err62];
}
else {
vErrors.push(err62);
}
errors++;
}
}
}
else {
const err63 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/mimeType",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err63];
}
else {
vErrors.push(err63);
}
errors++;
}
}
var valid16 = _errs73 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.byteSize !== undefined){
let data27 = data17.byteSize;
const _errs75 = errors;
if(!(((typeof data27 == "number") && (!(data27 % 1) && !isNaN(data27))) && (isFinite(data27)))){
const err64 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/byteSize",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err64];
}
else {
vErrors.push(err64);
}
errors++;
}
if(errors === _errs75){
if((typeof data27 == "number") && (isFinite(data27))){
if(data27 > 20971520 || isNaN(data27)){
const err65 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/byteSize",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/byteSize/maximum",keyword:"maximum",params:{comparison: "<=", limit: 20971520},message:"must be <= 20971520"};
if(vErrors === null){
vErrors = [err65];
}
else {
vErrors.push(err65);
}
errors++;
}
else {
if(data27 < 1 || isNaN(data27)){
const err66 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/byteSize",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err66];
}
else {
vErrors.push(err66);
}
errors++;
}
}
}
}
var valid16 = _errs75 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.width !== undefined){
let data28 = data17.width;
const _errs77 = errors;
if(!(((typeof data28 == "number") && (!(data28 % 1) && !isNaN(data28))) && (isFinite(data28)))){
const err67 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err67];
}
else {
vErrors.push(err67);
}
errors++;
}
if(errors === _errs77){
if((typeof data28 == "number") && (isFinite(data28))){
if(data28 < 1 || isNaN(data28)){
const err68 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err68];
}
else {
vErrors.push(err68);
}
errors++;
}
}
}
var valid16 = _errs77 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.height !== undefined){
let data29 = data17.height;
const _errs79 = errors;
if(!(((typeof data29 == "number") && (!(data29 % 1) && !isNaN(data29))) && (isFinite(data29)))){
const err69 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err69];
}
else {
vErrors.push(err69);
}
errors++;
}
if(errors === _errs79){
if((typeof data29 == "number") && (isFinite(data29))){
if(data29 < 1 || isNaN(data29)){
const err70 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err70];
}
else {
vErrors.push(err70);
}
errors++;
}
}
}
var valid16 = _errs79 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.font !== undefined){
let data30 = data17.font;
const _errs81 = errors;
if(errors === _errs81){
if(data30 && typeof data30 == "object" && !Array.isArray(data30)){
let missing10;
if((((data30.familyId === undefined) && (missing10 = "familyId")) || ((data30.weight === undefined) && (missing10 = "weight"))) || ((data30.style === undefined) && (missing10 = "style"))){
const err71 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/required",keyword:"required",params:{missingProperty: missing10},message:"must have required property '"+missing10+"'"};
if(vErrors === null){
vErrors = [err71];
}
else {
vErrors.push(err71);
}
errors++;
}
else {
const _errs83 = errors;
for(const key8 in data30){
if(!(((key8 === "familyId") || (key8 === "weight")) || (key8 === "style"))){
const err72 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key8},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err72];
}
else {
vErrors.push(err72);
}
errors++;
break;
}
}
if(_errs83 === errors){
if(data30.familyId !== undefined){
let data31 = data30.familyId;
const _errs84 = errors;
if(errors === _errs84){
if(errors === _errs84){
if(typeof data31 === "string"){
if(!(formats0.test(data31))){
const err73 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err73];
}
else {
vErrors.push(err73);
}
errors++;
}
}
else {
const err74 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err74];
}
else {
vErrors.push(err74);
}
errors++;
}
}
}
var valid17 = _errs84 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data30.weight !== undefined){
let data32 = data30.weight;
const _errs86 = errors;
if(!(((typeof data32 == "number") && (!(data32 % 1) && !isNaN(data32))) && (isFinite(data32)))){
const err75 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err75];
}
else {
vErrors.push(err75);
}
errors++;
}
if(!(((((((((data32 === 100) || (data32 === 200)) || (data32 === 300)) || (data32 === 400)) || (data32 === 500)) || (data32 === 600)) || (data32 === 700)) || (data32 === 800)) || (data32 === 900))){
const err76 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/properties/weight/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.founders.items.properties.photo.properties.font.properties.weight.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err76];
}
else {
vErrors.push(err76);
}
errors++;
}
var valid17 = _errs86 === errors;
}
else {
var valid17 = true;
}
if(valid17){
if(data30.style !== undefined){
let data33 = data30.style;
const _errs88 = errors;
if(typeof data33 !== "string"){
const err77 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err77];
}
else {
vErrors.push(err77);
}
errors++;
}
if(!((data33 === "normal") || (data33 === "italic"))){
const err78 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/properties/style/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.founders.items.properties.photo.properties.font.properties.style.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err78];
}
else {
vErrors.push(err78);
}
errors++;
}
var valid17 = _errs88 === errors;
}
else {
var valid17 = true;
}
}
}
}
}
}
else {
const err79 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/font/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err79];
}
else {
vErrors.push(err79);
}
errors++;
}
}
var valid16 = _errs81 === errors;
}
else {
var valid16 = true;
}
if(valid16){
if(data17.variants !== undefined){
let data34 = data17.variants;
const _errs90 = errors;
if(errors === _errs90){
if(Array.isArray(data34)){
if(data34.length > 3){
const err80 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err80];
}
else {
vErrors.push(err80);
}
errors++;
}
else {
var valid18 = true;
const len1 = data34.length;
for(let i1=0; i1<len1; i1++){
let data35 = data34[i1];
const _errs92 = errors;
if(errors === _errs92){
if(data35 && typeof data35 == "object" && !Array.isArray(data35)){
let missing11;
if(((((data35.variant === undefined) && (missing11 = "variant")) || ((data35.path === undefined) && (missing11 = "path"))) || ((data35.width === undefined) && (missing11 = "width"))) || ((data35.height === undefined) && (missing11 = "height"))){
const err81 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/required",keyword:"required",params:{missingProperty: missing11},message:"must have required property '"+missing11+"'"};
if(vErrors === null){
vErrors = [err81];
}
else {
vErrors.push(err81);
}
errors++;
}
else {
const _errs94 = errors;
for(const key9 in data35){
if(!((((key9 === "variant") || (key9 === "path")) || (key9 === "width")) || (key9 === "height"))){
const err82 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key9},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err82];
}
else {
vErrors.push(err82);
}
errors++;
break;
}
}
if(_errs94 === errors){
if(data35.variant !== undefined){
let data36 = data35.variant;
const _errs95 = errors;
if(typeof data36 !== "string"){
const err83 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/variant",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err83];
}
else {
vErrors.push(err83);
}
errors++;
}
if(!(((data36 === "w640") || (data36 === "w1280")) || (data36 === "w1920"))){
const err84 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/variant",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/variant/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.founders.items.properties.photo.properties.variants.items.properties.variant.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err84];
}
else {
vErrors.push(err84);
}
errors++;
}
var valid19 = _errs95 === errors;
}
else {
var valid19 = true;
}
if(valid19){
if(data35.path !== undefined){
let data37 = data35.path;
const _errs97 = errors;
if(errors === _errs97){
if(typeof data37 === "string"){
if(func2(data37) > 200){
const err85 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"};
if(vErrors === null){
vErrors = [err85];
}
else {
vErrors.push(err85);
}
errors++;
}
else {
if(!pattern38.test(data37)){
const err86 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""};
if(vErrors === null){
vErrors = [err86];
}
else {
vErrors.push(err86);
}
errors++;
}
}
}
else {
const err87 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err87];
}
else {
vErrors.push(err87);
}
errors++;
}
}
var valid19 = _errs97 === errors;
}
else {
var valid19 = true;
}
if(valid19){
if(data35.width !== undefined){
let data38 = data35.width;
const _errs99 = errors;
if(!(((typeof data38 == "number") && (!(data38 % 1) && !isNaN(data38))) && (isFinite(data38)))){
const err88 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err88];
}
else {
vErrors.push(err88);
}
errors++;
}
if(errors === _errs99){
if((typeof data38 == "number") && (isFinite(data38))){
if(data38 < 1 || isNaN(data38)){
const err89 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err89];
}
else {
vErrors.push(err89);
}
errors++;
}
}
}
var valid19 = _errs99 === errors;
}
else {
var valid19 = true;
}
if(valid19){
if(data35.height !== undefined){
let data39 = data35.height;
const _errs101 = errors;
if(!(((typeof data39 == "number") && (!(data39 % 1) && !isNaN(data39))) && (isFinite(data39)))){
const err90 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err90];
}
else {
vErrors.push(err90);
}
errors++;
}
if(errors === _errs101){
if((typeof data39 == "number") && (isFinite(data39))){
if(data39 < 1 || isNaN(data39)){
const err91 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1+"/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err91];
}
else {
vErrors.push(err91);
}
errors++;
}
}
}
var valid19 = _errs101 === errors;
}
else {
var valid19 = true;
}
}
}
}
}
}
}
else {
const err92 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants/" + i1,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err92];
}
else {
vErrors.push(err92);
}
errors++;
}
}
var valid18 = _errs92 === errors;
if(!valid18){
break;
}
}
}
}
else {
const err93 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo/variants",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/properties/variants/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err93];
}
else {
vErrors.push(err93);
}
errors++;
}
}
var valid16 = _errs90 === errors;
}
else {
var valid16 = true;
}
}
}
}
}
}
}
}
}
}
}
}
else {
const err94 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/photo/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err94];
}
else {
vErrors.push(err94);
}
errors++;
}
}
var valid10 = _errs50 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data13.focalPoint !== undefined){
let data40 = data13.focalPoint;
const _errs103 = errors;
if(errors === _errs103){
if(data40 && typeof data40 == "object" && !Array.isArray(data40)){
let missing12;
if(((data40.x === undefined) && (missing12 = "x")) || ((data40.y === undefined) && (missing12 = "y"))){
const err95 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/required",keyword:"required",params:{missingProperty: missing12},message:"must have required property '"+missing12+"'"};
if(vErrors === null){
vErrors = [err95];
}
else {
vErrors.push(err95);
}
errors++;
}
else {
const _errs105 = errors;
for(const key10 in data40){
if(!((key10 === "x") || (key10 === "y"))){
const err96 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key10},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err96];
}
else {
vErrors.push(err96);
}
errors++;
break;
}
}
if(_errs105 === errors){
if(data40.x !== undefined){
let data41 = data40.x;
const _errs106 = errors;
if(errors === _errs106){
if((typeof data41 == "number") && (isFinite(data41))){
if(data41 > 1 || isNaN(data41)){
const err97 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint/x",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err97];
}
else {
vErrors.push(err97);
}
errors++;
}
else {
if(data41 < 0 || isNaN(data41)){
const err98 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint/x",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err98];
}
else {
vErrors.push(err98);
}
errors++;
}
}
}
else {
const err99 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint/x",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err99];
}
else {
vErrors.push(err99);
}
errors++;
}
}
var valid20 = _errs106 === errors;
}
else {
var valid20 = true;
}
if(valid20){
if(data40.y !== undefined){
let data42 = data40.y;
const _errs108 = errors;
if(errors === _errs108){
if((typeof data42 == "number") && (isFinite(data42))){
if(data42 > 1 || isNaN(data42)){
const err100 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint/y",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err100];
}
else {
vErrors.push(err100);
}
errors++;
}
else {
if(data42 < 0 || isNaN(data42)){
const err101 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint/y",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err101];
}
else {
vErrors.push(err101);
}
errors++;
}
}
}
else {
const err102 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint/y",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err102];
}
else {
vErrors.push(err102);
}
errors++;
}
}
var valid20 = _errs108 === errors;
}
else {
var valid20 = true;
}
}
}
}
}
else {
const err103 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/focalPoint",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/focalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err103];
}
else {
vErrors.push(err103);
}
errors++;
}
}
var valid10 = _errs103 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data13.email !== undefined){
let data43 = data13.email;
const _errs110 = errors;
if(errors === _errs110){
if(errors === _errs110){
if(typeof data43 === "string"){
if(func2(data43) > 254){
const err104 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/email",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/email/maxLength",keyword:"maxLength",params:{limit: 254},message:"must NOT have more than 254 characters"};
if(vErrors === null){
vErrors = [err104];
}
else {
vErrors.push(err104);
}
errors++;
}
else {
if(!(formats24.test(data43))){
const err105 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/email",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/email/format",keyword:"format",params:{format: "email"},message:"must match format \""+"email"+"\""};
if(vErrors === null){
vErrors = [err105];
}
else {
vErrors.push(err105);
}
errors++;
}
}
}
else {
const err106 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/email",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/email/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err106];
}
else {
vErrors.push(err106);
}
errors++;
}
}
}
var valid10 = _errs110 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data13.phone !== undefined){
let data44 = data13.phone;
const _errs112 = errors;
if(errors === _errs112){
if(typeof data44 === "string"){
if(func2(data44) > 64){
const err107 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/phone",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/phone/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err107];
}
else {
vErrors.push(err107);
}
errors++;
}
}
else {
const err108 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/phone",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/phone/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err108];
}
else {
vErrors.push(err108);
}
errors++;
}
}
var valid10 = _errs112 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data13.position !== undefined){
let data45 = data13.position;
const _errs114 = errors;
if(errors === _errs114){
if(typeof data45 === "string"){
if(func2(data45) > 120){
const err109 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/position",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/position/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err109];
}
else {
vErrors.push(err109);
}
errors++;
}
else {
if(func2(data45) < 1){
const err110 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/position",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/position/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err110];
}
else {
vErrors.push(err110);
}
errors++;
}
}
}
else {
const err111 = {instancePath:instancePath+"/projection/section/founders/" + i0+"/position",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/properties/position/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err111];
}
else {
vErrors.push(err111);
}
errors++;
}
}
var valid10 = _errs114 === errors;
}
else {
var valid10 = true;
}
}
}
}
}
}
}
}
}
}
}
else {
const err112 = {instancePath:instancePath+"/projection/section/founders/" + i0,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err112];
}
else {
vErrors.push(err112);
}
errors++;
}
}
var valid9 = _errs41 === errors;
if(!valid9){
break;
}
}
}
else {
const err113 = {instancePath:instancePath+"/projection/section/founders",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/founders/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err113];
}
else {
vErrors.push(err113);
}
errors++;
}
}
var valid7 = _errs39 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data8.members !== undefined){
let data46 = data8.members;
const _errs116 = errors;
if(errors === _errs116){
if(Array.isArray(data46)){
var valid21 = true;
const len2 = data46.length;
for(let i2=0; i2<len2; i2++){
let data47 = data46[i2];
const _errs118 = errors;
if(errors === _errs118){
if(data47 && typeof data47 == "object" && !Array.isArray(data47)){
let missing13;
if((((((data47.id === undefined) && (missing13 = "id")) || ((data47.firstName === undefined) && (missing13 = "firstName"))) || ((data47.lastName === undefined) && (missing13 = "lastName"))) || ((data47.photo === undefined) && (missing13 = "photo"))) || ((data47.focalPoint === undefined) && (missing13 = "focalPoint"))){
const err114 = {instancePath:instancePath+"/projection/section/members/" + i2,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/required",keyword:"required",params:{missingProperty: missing13},message:"must have required property '"+missing13+"'"};
if(vErrors === null){
vErrors = [err114];
}
else {
vErrors.push(err114);
}
errors++;
}
else {
const _errs120 = errors;
for(const key11 in data47){
if(!((((((((key11 === "id") || (key11 === "firstName")) || (key11 === "lastName")) || (key11 === "photo")) || (key11 === "focalPoint")) || (key11 === "email")) || (key11 === "phone")) || (key11 === "position"))){
const err115 = {instancePath:instancePath+"/projection/section/members/" + i2,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key11},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err115];
}
else {
vErrors.push(err115);
}
errors++;
break;
}
}
if(_errs120 === errors){
if(data47.id !== undefined){
let data48 = data47.id;
const _errs121 = errors;
if(errors === _errs121){
if(errors === _errs121){
if(typeof data48 === "string"){
if(!(formats0.test(data48))){
const err116 = {instancePath:instancePath+"/projection/section/members/" + i2+"/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err116];
}
else {
vErrors.push(err116);
}
errors++;
}
}
else {
const err117 = {instancePath:instancePath+"/projection/section/members/" + i2+"/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err117];
}
else {
vErrors.push(err117);
}
errors++;
}
}
}
var valid22 = _errs121 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data47.firstName !== undefined){
let data49 = data47.firstName;
const _errs123 = errors;
if(errors === _errs123){
if(typeof data49 === "string"){
if(func2(data49) > 100){
const err118 = {instancePath:instancePath+"/projection/section/members/" + i2+"/firstName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/firstName/maxLength",keyword:"maxLength",params:{limit: 100},message:"must NOT have more than 100 characters"};
if(vErrors === null){
vErrors = [err118];
}
else {
vErrors.push(err118);
}
errors++;
}
else {
if(func2(data49) < 1){
const err119 = {instancePath:instancePath+"/projection/section/members/" + i2+"/firstName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/firstName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err119];
}
else {
vErrors.push(err119);
}
errors++;
}
}
}
else {
const err120 = {instancePath:instancePath+"/projection/section/members/" + i2+"/firstName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/firstName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err120];
}
else {
vErrors.push(err120);
}
errors++;
}
}
var valid22 = _errs123 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data47.lastName !== undefined){
let data50 = data47.lastName;
const _errs125 = errors;
if(errors === _errs125){
if(typeof data50 === "string"){
if(func2(data50) > 100){
const err121 = {instancePath:instancePath+"/projection/section/members/" + i2+"/lastName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/lastName/maxLength",keyword:"maxLength",params:{limit: 100},message:"must NOT have more than 100 characters"};
if(vErrors === null){
vErrors = [err121];
}
else {
vErrors.push(err121);
}
errors++;
}
else {
if(func2(data50) < 1){
const err122 = {instancePath:instancePath+"/projection/section/members/" + i2+"/lastName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/lastName/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err122];
}
else {
vErrors.push(err122);
}
errors++;
}
}
}
else {
const err123 = {instancePath:instancePath+"/projection/section/members/" + i2+"/lastName",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/lastName/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err123];
}
else {
vErrors.push(err123);
}
errors++;
}
}
var valid22 = _errs125 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data47.photo !== undefined){
let data51 = data47.photo;
const _errs127 = errors;
const _errs130 = errors;
let valid24 = true;
const _errs131 = errors;
if(data51 && typeof data51 == "object" && !Array.isArray(data51)){
let missing14;
if((data51.kind === undefined) && (missing14 = "kind")){
const err124 = {};
if(vErrors === null){
vErrors = [err124];
}
else {
vErrors.push(err124);
}
errors++;
}
else {
if(data51.kind !== undefined){
if("font" !== data51.kind){
const err125 = {};
if(vErrors === null){
vErrors = [err125];
}
else {
vErrors.push(err125);
}
errors++;
}
}
}
}
var _valid4 = _errs131 === errors;
errors = _errs130;
if(vErrors !== null){
if(_errs130){
vErrors.length = _errs130;
}
else {
vErrors = null;
}
}
if(_valid4){
const _errs133 = errors;
if(data51 && typeof data51 == "object" && !Array.isArray(data51)){
let missing15;
if((data51.font === undefined) && (missing15 = "font")){
const err126 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/required",keyword:"required",params:{missingProperty: missing15},message:"must have required property '"+missing15+"'"};
if(vErrors === null){
vErrors = [err126];
}
else {
vErrors.push(err126);
}
errors++;
}
else {
if(data51.font !== undefined){
let data53 = data51.font;
const _errs134 = errors;
if(errors === _errs134){
if(data53 && typeof data53 == "object" && !Array.isArray(data53)){
let missing16;
if((((data53.familyId === undefined) && (missing16 = "familyId")) || ((data53.weight === undefined) && (missing16 = "weight"))) || ((data53.style === undefined) && (missing16 = "style"))){
const err127 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/required",keyword:"required",params:{missingProperty: missing16},message:"must have required property '"+missing16+"'"};
if(vErrors === null){
vErrors = [err127];
}
else {
vErrors.push(err127);
}
errors++;
}
else {
const _errs136 = errors;
for(const key12 in data53){
if(!(((key12 === "familyId") || (key12 === "weight")) || (key12 === "style"))){
const err128 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key12},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err128];
}
else {
vErrors.push(err128);
}
errors++;
break;
}
}
if(_errs136 === errors){
if(data53.familyId !== undefined){
let data54 = data53.familyId;
const _errs137 = errors;
if(errors === _errs137){
if(errors === _errs137){
if(typeof data54 === "string"){
if(!(formats0.test(data54))){
const err129 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err129];
}
else {
vErrors.push(err129);
}
errors++;
}
}
else {
const err130 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err130];
}
else {
vErrors.push(err130);
}
errors++;
}
}
}
var valid27 = _errs137 === errors;
}
else {
var valid27 = true;
}
if(valid27){
if(data53.weight !== undefined){
let data55 = data53.weight;
const _errs139 = errors;
if(!(((typeof data55 == "number") && (!(data55 % 1) && !isNaN(data55))) && (isFinite(data55)))){
const err131 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err131];
}
else {
vErrors.push(err131);
}
errors++;
}
if(!(((((((((data55 === 100) || (data55 === 200)) || (data55 === 300)) || (data55 === 400)) || (data55 === 500)) || (data55 === 600)) || (data55 === 700)) || (data55 === 800)) || (data55 === 900))){
const err132 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/properties/weight/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.members.items.properties.photo.allOf[0].then.properties.font.properties.weight.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err132];
}
else {
vErrors.push(err132);
}
errors++;
}
var valid27 = _errs139 === errors;
}
else {
var valid27 = true;
}
if(valid27){
if(data53.style !== undefined){
let data56 = data53.style;
const _errs141 = errors;
if(typeof data56 !== "string"){
const err133 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err133];
}
else {
vErrors.push(err133);
}
errors++;
}
if(!((data56 === "normal") || (data56 === "italic"))){
const err134 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/properties/style/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.members.items.properties.photo.allOf[0].then.properties.font.properties.style.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err134];
}
else {
vErrors.push(err134);
}
errors++;
}
var valid27 = _errs141 === errors;
}
else {
var valid27 = true;
}
}
}
}
}
}
else {
const err135 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/then/properties/font/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err135];
}
else {
vErrors.push(err135);
}
errors++;
}
}
}
}
}
var _valid4 = _errs133 === errors;
valid24 = _valid4;
if(valid24){
var props2 = {};
props2.font = true;
props2.kind = true;
}
}
if(!valid24){
const err136 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/allOf/0/if",keyword:"if",params:{failingKeyword: "then"},message:"must match \"then\" schema"};
if(vErrors === null){
vErrors = [err136];
}
else {
vErrors.push(err136);
}
errors++;
}
if(errors === _errs127){
if(data51 && typeof data51 == "object" && !Array.isArray(data51)){
let missing17;
if((((((data51.id === undefined) && (missing17 = "id")) || ((data51.kind === undefined) && (missing17 = "kind"))) || ((data51.path === undefined) && (missing17 = "path"))) || ((data51.mimeType === undefined) && (missing17 = "mimeType"))) || ((data51.byteSize === undefined) && (missing17 = "byteSize"))){
const err137 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/required",keyword:"required",params:{missingProperty: missing17},message:"must have required property '"+missing17+"'"};
if(vErrors === null){
vErrors = [err137];
}
else {
vErrors.push(err137);
}
errors++;
}
else {
const _errs143 = errors;
for(const key13 in data51){
if(!(func1.call(schema103.properties.section.anyOf[0].properties.members.items.properties.photo.properties, key13))){
const err138 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key13},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err138];
}
else {
vErrors.push(err138);
}
errors++;
break;
}
}
if(_errs143 === errors){
if(data51.id !== undefined){
let data57 = data51.id;
const _errs144 = errors;
if(errors === _errs144){
if(errors === _errs144){
if(typeof data57 === "string"){
if(!(formats0.test(data57))){
const err139 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err139];
}
else {
vErrors.push(err139);
}
errors++;
}
}
else {
const err140 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/id",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err140];
}
else {
vErrors.push(err140);
}
errors++;
}
}
}
var valid28 = _errs144 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.kind !== undefined){
let data58 = data51.kind;
const _errs146 = errors;
if(typeof data58 !== "string"){
const err141 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/kind",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/kind/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err141];
}
else {
vErrors.push(err141);
}
errors++;
}
if(!(((data58 === "image") || (data58 === "video")) || (data58 === "font"))){
const err142 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/kind",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/kind/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.members.items.properties.photo.properties.kind.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err142];
}
else {
vErrors.push(err142);
}
errors++;
}
var valid28 = _errs146 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.path !== undefined){
let data59 = data51.path;
const _errs148 = errors;
if(errors === _errs148){
if(typeof data59 === "string"){
if(func2(data59) > 200){
const err143 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"};
if(vErrors === null){
vErrors = [err143];
}
else {
vErrors.push(err143);
}
errors++;
}
else {
if(!pattern38.test(data59)){
const err144 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""};
if(vErrors === null){
vErrors = [err144];
}
else {
vErrors.push(err144);
}
errors++;
}
}
}
else {
const err145 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err145];
}
else {
vErrors.push(err145);
}
errors++;
}
}
var valid28 = _errs148 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.mimeType !== undefined){
let data60 = data51.mimeType;
const _errs150 = errors;
if(errors === _errs150){
if(typeof data60 === "string"){
if(func2(data60) > 80){
const err146 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/mimeType",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/mimeType/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"};
if(vErrors === null){
vErrors = [err146];
}
else {
vErrors.push(err146);
}
errors++;
}
else {
if(!pattern39.test(data60)){
const err147 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/mimeType",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/mimeType/pattern",keyword:"pattern",params:{pattern: "^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"},message:"must match pattern \""+"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"+"\""};
if(vErrors === null){
vErrors = [err147];
}
else {
vErrors.push(err147);
}
errors++;
}
}
}
else {
const err148 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/mimeType",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err148];
}
else {
vErrors.push(err148);
}
errors++;
}
}
var valid28 = _errs150 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.byteSize !== undefined){
let data61 = data51.byteSize;
const _errs152 = errors;
if(!(((typeof data61 == "number") && (!(data61 % 1) && !isNaN(data61))) && (isFinite(data61)))){
const err149 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/byteSize",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err149];
}
else {
vErrors.push(err149);
}
errors++;
}
if(errors === _errs152){
if((typeof data61 == "number") && (isFinite(data61))){
if(data61 > 20971520 || isNaN(data61)){
const err150 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/byteSize",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/byteSize/maximum",keyword:"maximum",params:{comparison: "<=", limit: 20971520},message:"must be <= 20971520"};
if(vErrors === null){
vErrors = [err150];
}
else {
vErrors.push(err150);
}
errors++;
}
else {
if(data61 < 1 || isNaN(data61)){
const err151 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/byteSize",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err151];
}
else {
vErrors.push(err151);
}
errors++;
}
}
}
}
var valid28 = _errs152 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.width !== undefined){
let data62 = data51.width;
const _errs154 = errors;
if(!(((typeof data62 == "number") && (!(data62 % 1) && !isNaN(data62))) && (isFinite(data62)))){
const err152 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err152];
}
else {
vErrors.push(err152);
}
errors++;
}
if(errors === _errs154){
if((typeof data62 == "number") && (isFinite(data62))){
if(data62 < 1 || isNaN(data62)){
const err153 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err153];
}
else {
vErrors.push(err153);
}
errors++;
}
}
}
var valid28 = _errs154 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.height !== undefined){
let data63 = data51.height;
const _errs156 = errors;
if(!(((typeof data63 == "number") && (!(data63 % 1) && !isNaN(data63))) && (isFinite(data63)))){
const err154 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err154];
}
else {
vErrors.push(err154);
}
errors++;
}
if(errors === _errs156){
if((typeof data63 == "number") && (isFinite(data63))){
if(data63 < 1 || isNaN(data63)){
const err155 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err155];
}
else {
vErrors.push(err155);
}
errors++;
}
}
}
var valid28 = _errs156 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.font !== undefined){
let data64 = data51.font;
const _errs158 = errors;
if(errors === _errs158){
if(data64 && typeof data64 == "object" && !Array.isArray(data64)){
let missing18;
if((((data64.familyId === undefined) && (missing18 = "familyId")) || ((data64.weight === undefined) && (missing18 = "weight"))) || ((data64.style === undefined) && (missing18 = "style"))){
const err156 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/required",keyword:"required",params:{missingProperty: missing18},message:"must have required property '"+missing18+"'"};
if(vErrors === null){
vErrors = [err156];
}
else {
vErrors.push(err156);
}
errors++;
}
else {
const _errs160 = errors;
for(const key14 in data64){
if(!(((key14 === "familyId") || (key14 === "weight")) || (key14 === "style"))){
const err157 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key14},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err157];
}
else {
vErrors.push(err157);
}
errors++;
break;
}
}
if(_errs160 === errors){
if(data64.familyId !== undefined){
let data65 = data64.familyId;
const _errs161 = errors;
if(errors === _errs161){
if(errors === _errs161){
if(typeof data65 === "string"){
if(!(formats0.test(data65))){
const err158 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err158];
}
else {
vErrors.push(err158);
}
errors++;
}
}
else {
const err159 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/familyId",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err159];
}
else {
vErrors.push(err159);
}
errors++;
}
}
}
var valid29 = _errs161 === errors;
}
else {
var valid29 = true;
}
if(valid29){
if(data64.weight !== undefined){
let data66 = data64.weight;
const _errs163 = errors;
if(!(((typeof data66 == "number") && (!(data66 % 1) && !isNaN(data66))) && (isFinite(data66)))){
const err160 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err160];
}
else {
vErrors.push(err160);
}
errors++;
}
if(!(((((((((data66 === 100) || (data66 === 200)) || (data66 === 300)) || (data66 === 400)) || (data66 === 500)) || (data66 === 600)) || (data66 === 700)) || (data66 === 800)) || (data66 === 900))){
const err161 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/weight",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/properties/weight/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.members.items.properties.photo.properties.font.properties.weight.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err161];
}
else {
vErrors.push(err161);
}
errors++;
}
var valid29 = _errs163 === errors;
}
else {
var valid29 = true;
}
if(valid29){
if(data64.style !== undefined){
let data67 = data64.style;
const _errs165 = errors;
if(typeof data67 !== "string"){
const err162 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err162];
}
else {
vErrors.push(err162);
}
errors++;
}
if(!((data67 === "normal") || (data67 === "italic"))){
const err163 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font/style",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/properties/style/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.members.items.properties.photo.properties.font.properties.style.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err163];
}
else {
vErrors.push(err163);
}
errors++;
}
var valid29 = _errs165 === errors;
}
else {
var valid29 = true;
}
}
}
}
}
}
else {
const err164 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/font",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/font/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err164];
}
else {
vErrors.push(err164);
}
errors++;
}
}
var valid28 = _errs158 === errors;
}
else {
var valid28 = true;
}
if(valid28){
if(data51.variants !== undefined){
let data68 = data51.variants;
const _errs167 = errors;
if(errors === _errs167){
if(Array.isArray(data68)){
if(data68.length > 3){
const err165 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"};
if(vErrors === null){
vErrors = [err165];
}
else {
vErrors.push(err165);
}
errors++;
}
else {
var valid30 = true;
const len3 = data68.length;
for(let i3=0; i3<len3; i3++){
let data69 = data68[i3];
const _errs169 = errors;
if(errors === _errs169){
if(data69 && typeof data69 == "object" && !Array.isArray(data69)){
let missing19;
if(((((data69.variant === undefined) && (missing19 = "variant")) || ((data69.path === undefined) && (missing19 = "path"))) || ((data69.width === undefined) && (missing19 = "width"))) || ((data69.height === undefined) && (missing19 = "height"))){
const err166 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/required",keyword:"required",params:{missingProperty: missing19},message:"must have required property '"+missing19+"'"};
if(vErrors === null){
vErrors = [err166];
}
else {
vErrors.push(err166);
}
errors++;
}
else {
const _errs171 = errors;
for(const key15 in data69){
if(!((((key15 === "variant") || (key15 === "path")) || (key15 === "width")) || (key15 === "height"))){
const err167 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key15},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err167];
}
else {
vErrors.push(err167);
}
errors++;
break;
}
}
if(_errs171 === errors){
if(data69.variant !== undefined){
let data70 = data69.variant;
const _errs172 = errors;
if(typeof data70 !== "string"){
const err168 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/variant",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err168];
}
else {
vErrors.push(err168);
}
errors++;
}
if(!(((data70 === "w640") || (data70 === "w1280")) || (data70 === "w1920"))){
const err169 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/variant",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/variant/enum",keyword:"enum",params:{allowedValues: schema103.properties.section.anyOf[0].properties.members.items.properties.photo.properties.variants.items.properties.variant.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err169];
}
else {
vErrors.push(err169);
}
errors++;
}
var valid31 = _errs172 === errors;
}
else {
var valid31 = true;
}
if(valid31){
if(data69.path !== undefined){
let data71 = data69.path;
const _errs174 = errors;
if(errors === _errs174){
if(typeof data71 === "string"){
if(func2(data71) > 200){
const err170 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"};
if(vErrors === null){
vErrors = [err170];
}
else {
vErrors.push(err170);
}
errors++;
}
else {
if(!pattern38.test(data71)){
const err171 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""};
if(vErrors === null){
vErrors = [err171];
}
else {
vErrors.push(err171);
}
errors++;
}
}
}
else {
const err172 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/path",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err172];
}
else {
vErrors.push(err172);
}
errors++;
}
}
var valid31 = _errs174 === errors;
}
else {
var valid31 = true;
}
if(valid31){
if(data69.width !== undefined){
let data72 = data69.width;
const _errs176 = errors;
if(!(((typeof data72 == "number") && (!(data72 % 1) && !isNaN(data72))) && (isFinite(data72)))){
const err173 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err173];
}
else {
vErrors.push(err173);
}
errors++;
}
if(errors === _errs176){
if((typeof data72 == "number") && (isFinite(data72))){
if(data72 < 1 || isNaN(data72)){
const err174 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/width",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err174];
}
else {
vErrors.push(err174);
}
errors++;
}
}
}
var valid31 = _errs176 === errors;
}
else {
var valid31 = true;
}
if(valid31){
if(data69.height !== undefined){
let data73 = data69.height;
const _errs178 = errors;
if(!(((typeof data73 == "number") && (!(data73 % 1) && !isNaN(data73))) && (isFinite(data73)))){
const err175 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err175];
}
else {
vErrors.push(err175);
}
errors++;
}
if(errors === _errs178){
if((typeof data73 == "number") && (isFinite(data73))){
if(data73 < 1 || isNaN(data73)){
const err176 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3+"/height",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
if(vErrors === null){
vErrors = [err176];
}
else {
vErrors.push(err176);
}
errors++;
}
}
}
var valid31 = _errs178 === errors;
}
else {
var valid31 = true;
}
}
}
}
}
}
}
else {
const err177 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants/" + i3,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err177];
}
else {
vErrors.push(err177);
}
errors++;
}
}
var valid30 = _errs169 === errors;
if(!valid30){
break;
}
}
}
}
else {
const err178 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo/variants",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/properties/variants/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err178];
}
else {
vErrors.push(err178);
}
errors++;
}
}
var valid28 = _errs167 === errors;
}
else {
var valid28 = true;
}
}
}
}
}
}
}
}
}
}
}
}
else {
const err179 = {instancePath:instancePath+"/projection/section/members/" + i2+"/photo",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/photo/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err179];
}
else {
vErrors.push(err179);
}
errors++;
}
}
var valid22 = _errs127 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data47.focalPoint !== undefined){
let data74 = data47.focalPoint;
const _errs180 = errors;
if(errors === _errs180){
if(data74 && typeof data74 == "object" && !Array.isArray(data74)){
let missing20;
if(((data74.x === undefined) && (missing20 = "x")) || ((data74.y === undefined) && (missing20 = "y"))){
const err180 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/required",keyword:"required",params:{missingProperty: missing20},message:"must have required property '"+missing20+"'"};
if(vErrors === null){
vErrors = [err180];
}
else {
vErrors.push(err180);
}
errors++;
}
else {
const _errs182 = errors;
for(const key16 in data74){
if(!((key16 === "x") || (key16 === "y"))){
const err181 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key16},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err181];
}
else {
vErrors.push(err181);
}
errors++;
break;
}
}
if(_errs182 === errors){
if(data74.x !== undefined){
let data75 = data74.x;
const _errs183 = errors;
if(errors === _errs183){
if((typeof data75 == "number") && (isFinite(data75))){
if(data75 > 1 || isNaN(data75)){
const err182 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint/x",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err182];
}
else {
vErrors.push(err182);
}
errors++;
}
else {
if(data75 < 0 || isNaN(data75)){
const err183 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint/x",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err183];
}
else {
vErrors.push(err183);
}
errors++;
}
}
}
else {
const err184 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint/x",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err184];
}
else {
vErrors.push(err184);
}
errors++;
}
}
var valid32 = _errs183 === errors;
}
else {
var valid32 = true;
}
if(valid32){
if(data74.y !== undefined){
let data76 = data74.y;
const _errs185 = errors;
if(errors === _errs185){
if((typeof data76 == "number") && (isFinite(data76))){
if(data76 > 1 || isNaN(data76)){
const err185 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint/y",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err185];
}
else {
vErrors.push(err185);
}
errors++;
}
else {
if(data76 < 0 || isNaN(data76)){
const err186 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint/y",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err186];
}
else {
vErrors.push(err186);
}
errors++;
}
}
}
else {
const err187 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint/y",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err187];
}
else {
vErrors.push(err187);
}
errors++;
}
}
var valid32 = _errs185 === errors;
}
else {
var valid32 = true;
}
}
}
}
}
else {
const err188 = {instancePath:instancePath+"/projection/section/members/" + i2+"/focalPoint",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/focalPoint/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err188];
}
else {
vErrors.push(err188);
}
errors++;
}
}
var valid22 = _errs180 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data47.email !== undefined){
let data77 = data47.email;
const _errs187 = errors;
if(errors === _errs187){
if(errors === _errs187){
if(typeof data77 === "string"){
if(func2(data77) > 254){
const err189 = {instancePath:instancePath+"/projection/section/members/" + i2+"/email",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/email/maxLength",keyword:"maxLength",params:{limit: 254},message:"must NOT have more than 254 characters"};
if(vErrors === null){
vErrors = [err189];
}
else {
vErrors.push(err189);
}
errors++;
}
else {
if(!(formats24.test(data77))){
const err190 = {instancePath:instancePath+"/projection/section/members/" + i2+"/email",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/email/format",keyword:"format",params:{format: "email"},message:"must match format \""+"email"+"\""};
if(vErrors === null){
vErrors = [err190];
}
else {
vErrors.push(err190);
}
errors++;
}
}
}
else {
const err191 = {instancePath:instancePath+"/projection/section/members/" + i2+"/email",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/email/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err191];
}
else {
vErrors.push(err191);
}
errors++;
}
}
}
var valid22 = _errs187 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data47.phone !== undefined){
let data78 = data47.phone;
const _errs189 = errors;
if(errors === _errs189){
if(typeof data78 === "string"){
if(func2(data78) > 64){
const err192 = {instancePath:instancePath+"/projection/section/members/" + i2+"/phone",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/phone/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err192];
}
else {
vErrors.push(err192);
}
errors++;
}
}
else {
const err193 = {instancePath:instancePath+"/projection/section/members/" + i2+"/phone",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/phone/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err193];
}
else {
vErrors.push(err193);
}
errors++;
}
}
var valid22 = _errs189 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data47.position !== undefined){
let data79 = data47.position;
const _errs191 = errors;
if(errors === _errs191){
if(typeof data79 === "string"){
if(func2(data79) > 120){
const err194 = {instancePath:instancePath+"/projection/section/members/" + i2+"/position",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/position/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err194];
}
else {
vErrors.push(err194);
}
errors++;
}
else {
if(func2(data79) < 1){
const err195 = {instancePath:instancePath+"/projection/section/members/" + i2+"/position",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/position/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err195];
}
else {
vErrors.push(err195);
}
errors++;
}
}
}
else {
const err196 = {instancePath:instancePath+"/projection/section/members/" + i2+"/position",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/properties/position/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err196];
}
else {
vErrors.push(err196);
}
errors++;
}
}
var valid22 = _errs191 === errors;
}
else {
var valid22 = true;
}
}
}
}
}
}
}
}
}
}
}
else {
const err197 = {instancePath:instancePath+"/projection/section/members/" + i2,schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err197];
}
else {
vErrors.push(err197);
}
errors++;
}
}
var valid21 = _errs118 === errors;
if(!valid21){
break;
}
}
}
else {
const err198 = {instancePath:instancePath+"/projection/section/members",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/properties/members/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err198];
}
else {
vErrors.push(err198);
}
errors++;
}
}
var valid7 = _errs116 === errors;
}
else {
var valid7 = true;
}
}
}
}
}
}
}
}
else {
const err199 = {instancePath:instancePath+"/projection/section",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err199];
}
else {
vErrors.push(err199);
}
errors++;
}
}
var _valid1 = _errs26 === errors;
valid6 = valid6 || _valid1;
const _errs193 = errors;
if(data8 !== null){
const err200 = {instancePath:instancePath+"/projection/section",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err200];
}
else {
vErrors.push(err200);
}
errors++;
}
var _valid1 = _errs193 === errors;
valid6 = valid6 || _valid1;
if(!valid6){
const err201 = {instancePath:instancePath+"/projection/section",schemaPath:"#/$defs/OurTeamPublicProjection/properties/section/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err201];
}
else {
vErrors.push(err201);
}
errors++;
}
else {
errors = _errs25;
if(vErrors !== null){
if(_errs25){
vErrors.length = _errs25;
}
else {
vErrors = null;
}
}
}
var valid5 = _errs24 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
}
}
}
else {
const err202 = {instancePath:instancePath+"/projection",schemaPath:"#/$defs/OurTeamPublicProjection/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err202];
}
else {
vErrors.push(err202);
}
errors++;
}
}
var valid3 = _errs13 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
else {
const err203 = {instancePath,schemaPath:"#/oneOf/2/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err203];
}
else {
vErrors.push(err203);
}
errors++;
}
}
var _valid0 = _errs9 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 2];
}
else {
if(_valid0){
valid0 = true;
passing0 = 2;
if(props0 !== true){
props0 = true;
}
}
}
}
if(!valid0){
const err204 = {instancePath,schemaPath:"#/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err204];
}
else {
vErrors.push(err204);
}
errors++;
validate103.errors = vErrors;
return false;
}
else {
errors = _errs0;
if(vErrors !== null){
if(_errs0){
vErrors.length = _errs0;
}
else {
vErrors = null;
}
}
}
validate103.errors = vErrors;
evaluated0.props = props0;
return errors === 0;
}
validate103.evaluated = {"dynamicProps":true,"dynamicItems":false};

const schema104 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"state":{"const":"disabled"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"unavailable"}},"required":["state"]},{"type":"object","additionalProperties":false,"properties":{"state":{"const":"available"},"placements":{"type":"array","maxItems":30,"items":{"$ref":"#/$defs/InstagramStripResolvedPlacement"}},"resolvedTeamPlacement":{"anyOf":[{"$ref":"#/$defs/InstagramStripResolvedTeamPlacement"},{"type":"null"}]}},"required":["state","placements","resolvedTeamPlacement"]}]};
const schema105 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"afterSectionId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]},"side":{"type":"string","enum":["beforeTeam","afterTeam"]},"order":{"type":"integer","minimum":0}},"required":["id","afterSectionId","side","order"]};
const schema106 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"afterSectionId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["id","afterSectionId"]};

function validate105(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate105.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
let passing0 = null;
const _errs1 = errors;
if(errors === _errs1){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((data.state === undefined) && (missing0 = "state")){
const err0 = {instancePath,schemaPath:"#/oneOf/0/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs3 = errors;
for(const key0 in data){
if(!(key0 === "state")){
const err1 = {instancePath,schemaPath:"#/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs3 === errors){
if(data.state !== undefined){
if("disabled" !== data.state){
const err2 = {instancePath:instancePath+"/state",schemaPath:"#/oneOf/0/properties/state/const",keyword:"const",params:{allowedValue: "disabled"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
}
}
}
}
else {
const err3 = {instancePath,schemaPath:"#/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
}
var _valid0 = _errs1 === errors;
if(_valid0){
valid0 = true;
passing0 = 0;
var props0 = true;
}
const _errs5 = errors;
if(errors === _errs5){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing1;
if((data.state === undefined) && (missing1 = "state")){
const err4 = {instancePath,schemaPath:"#/oneOf/1/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
else {
const _errs7 = errors;
for(const key1 in data){
if(!(key1 === "state")){
const err5 = {instancePath,schemaPath:"#/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
break;
}
}
if(_errs7 === errors){
if(data.state !== undefined){
if("unavailable" !== data.state){
const err6 = {instancePath:instancePath+"/state",schemaPath:"#/oneOf/1/properties/state/const",keyword:"const",params:{allowedValue: "unavailable"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
}
}
}
}
else {
const err7 = {instancePath,schemaPath:"#/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
var _valid0 = _errs5 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid0 = true;
passing0 = 1;
if(props0 !== true){
props0 = true;
}
}
const _errs9 = errors;
if(errors === _errs9){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing2;
if((((data.state === undefined) && (missing2 = "state")) || ((data.placements === undefined) && (missing2 = "placements"))) || ((data.resolvedTeamPlacement === undefined) && (missing2 = "resolvedTeamPlacement"))){
const err8 = {instancePath,schemaPath:"#/oneOf/2/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
else {
const _errs11 = errors;
for(const key2 in data){
if(!(((key2 === "state") || (key2 === "placements")) || (key2 === "resolvedTeamPlacement"))){
const err9 = {instancePath,schemaPath:"#/oneOf/2/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
break;
}
}
if(_errs11 === errors){
if(data.state !== undefined){
const _errs12 = errors;
if("available" !== data.state){
const err10 = {instancePath:instancePath+"/state",schemaPath:"#/oneOf/2/properties/state/const",keyword:"const",params:{allowedValue: "available"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
var valid3 = _errs12 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data.placements !== undefined){
let data3 = data.placements;
const _errs13 = errors;
if(errors === _errs13){
if(Array.isArray(data3)){
if(data3.length > 30){
const err11 = {instancePath:instancePath+"/placements",schemaPath:"#/oneOf/2/properties/placements/maxItems",keyword:"maxItems",params:{limit: 30},message:"must NOT have more than 30 items"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
else {
var valid4 = true;
const len0 = data3.length;
for(let i0=0; i0<len0; i0++){
let data4 = data3[i0];
const _errs15 = errors;
const _errs16 = errors;
if(errors === _errs16){
if(data4 && typeof data4 == "object" && !Array.isArray(data4)){
let missing3;
if(((((data4.id === undefined) && (missing3 = "id")) || ((data4.afterSectionId === undefined) && (missing3 = "afterSectionId"))) || ((data4.side === undefined) && (missing3 = "side"))) || ((data4.order === undefined) && (missing3 = "order"))){
const err12 = {instancePath:instancePath+"/placements/" + i0,schemaPath:"#/$defs/InstagramStripResolvedPlacement/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
else {
const _errs18 = errors;
for(const key3 in data4){
if(!((((key3 === "id") || (key3 === "afterSectionId")) || (key3 === "side")) || (key3 === "order"))){
const err13 = {instancePath:instancePath+"/placements/" + i0,schemaPath:"#/$defs/InstagramStripResolvedPlacement/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
break;
}
}
if(_errs18 === errors){
if(data4.id !== undefined){
let data5 = data4.id;
const _errs19 = errors;
if(errors === _errs19){
if(errors === _errs19){
if(typeof data5 === "string"){
if(!(formats0.test(data5))){
const err14 = {instancePath:instancePath+"/placements/" + i0+"/id",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
}
else {
const err15 = {instancePath:instancePath+"/placements/" + i0+"/id",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
}
}
var valid6 = _errs19 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data4.afterSectionId !== undefined){
let data6 = data4.afterSectionId;
const _errs21 = errors;
const _errs22 = errors;
let valid7 = false;
const _errs23 = errors;
if(errors === _errs23){
if(errors === _errs23){
if(typeof data6 === "string"){
if(!(formats0.test(data6))){
const err16 = {instancePath:instancePath+"/placements/" + i0+"/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/afterSectionId/anyOf/0/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
}
else {
const err17 = {instancePath:instancePath+"/placements/" + i0+"/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/afterSectionId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
}
}
var _valid1 = _errs23 === errors;
valid7 = valid7 || _valid1;
const _errs25 = errors;
if(data6 !== null){
const err18 = {instancePath:instancePath+"/placements/" + i0+"/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/afterSectionId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
var _valid1 = _errs25 === errors;
valid7 = valid7 || _valid1;
if(!valid7){
const err19 = {instancePath:instancePath+"/placements/" + i0+"/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/afterSectionId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
else {
errors = _errs22;
if(vErrors !== null){
if(_errs22){
vErrors.length = _errs22;
}
else {
vErrors = null;
}
}
}
var valid6 = _errs21 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data4.side !== undefined){
let data7 = data4.side;
const _errs27 = errors;
if(typeof data7 !== "string"){
const err20 = {instancePath:instancePath+"/placements/" + i0+"/side",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/side/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
if(!((data7 === "beforeTeam") || (data7 === "afterTeam"))){
const err21 = {instancePath:instancePath+"/placements/" + i0+"/side",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/side/enum",keyword:"enum",params:{allowedValues: schema105.properties.side.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
var valid6 = _errs27 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data4.order !== undefined){
let data8 = data4.order;
const _errs29 = errors;
if(!(((typeof data8 == "number") && (!(data8 % 1) && !isNaN(data8))) && (isFinite(data8)))){
const err22 = {instancePath:instancePath+"/placements/" + i0+"/order",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/order/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
if(errors === _errs29){
if((typeof data8 == "number") && (isFinite(data8))){
if(data8 < 0 || isNaN(data8)){
const err23 = {instancePath:instancePath+"/placements/" + i0+"/order",schemaPath:"#/$defs/InstagramStripResolvedPlacement/properties/order/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
}
}
var valid6 = _errs29 === errors;
}
else {
var valid6 = true;
}
}
}
}
}
}
}
else {
const err24 = {instancePath:instancePath+"/placements/" + i0,schemaPath:"#/$defs/InstagramStripResolvedPlacement/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
}
var valid4 = _errs15 === errors;
if(!valid4){
break;
}
}
}
}
else {
const err25 = {instancePath:instancePath+"/placements",schemaPath:"#/oneOf/2/properties/placements/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
}
var valid3 = _errs13 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data.resolvedTeamPlacement !== undefined){
let data9 = data.resolvedTeamPlacement;
const _errs31 = errors;
const _errs32 = errors;
let valid8 = false;
const _errs33 = errors;
const _errs34 = errors;
if(errors === _errs34){
if(data9 && typeof data9 == "object" && !Array.isArray(data9)){
let missing4;
if(((data9.id === undefined) && (missing4 = "id")) || ((data9.afterSectionId === undefined) && (missing4 = "afterSectionId"))){
const err26 = {instancePath:instancePath+"/resolvedTeamPlacement",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
else {
const _errs36 = errors;
for(const key4 in data9){
if(!((key4 === "id") || (key4 === "afterSectionId"))){
const err27 = {instancePath:instancePath+"/resolvedTeamPlacement",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
break;
}
}
if(_errs36 === errors){
if(data9.id !== undefined){
let data10 = data9.id;
const _errs37 = errors;
if(errors === _errs37){
if(errors === _errs37){
if(typeof data10 === "string"){
if(!(formats0.test(data10))){
const err28 = {instancePath:instancePath+"/resolvedTeamPlacement/id",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
}
else {
const err29 = {instancePath:instancePath+"/resolvedTeamPlacement/id",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
}
}
var valid10 = _errs37 === errors;
}
else {
var valid10 = true;
}
if(valid10){
if(data9.afterSectionId !== undefined){
let data11 = data9.afterSectionId;
const _errs39 = errors;
const _errs40 = errors;
let valid11 = false;
const _errs41 = errors;
if(errors === _errs41){
if(errors === _errs41){
if(typeof data11 === "string"){
if(!(formats0.test(data11))){
const err30 = {instancePath:instancePath+"/resolvedTeamPlacement/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/properties/afterSectionId/anyOf/0/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
}
else {
const err31 = {instancePath:instancePath+"/resolvedTeamPlacement/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/properties/afterSectionId/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
}
var _valid3 = _errs41 === errors;
valid11 = valid11 || _valid3;
const _errs43 = errors;
if(data11 !== null){
const err32 = {instancePath:instancePath+"/resolvedTeamPlacement/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/properties/afterSectionId/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
var _valid3 = _errs43 === errors;
valid11 = valid11 || _valid3;
if(!valid11){
const err33 = {instancePath:instancePath+"/resolvedTeamPlacement/afterSectionId",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/properties/afterSectionId/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
else {
errors = _errs40;
if(vErrors !== null){
if(_errs40){
vErrors.length = _errs40;
}
else {
vErrors = null;
}
}
}
var valid10 = _errs39 === errors;
}
else {
var valid10 = true;
}
}
}
}
}
else {
const err34 = {instancePath:instancePath+"/resolvedTeamPlacement",schemaPath:"#/$defs/InstagramStripResolvedTeamPlacement/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
}
}
var _valid2 = _errs33 === errors;
valid8 = valid8 || _valid2;
const _errs45 = errors;
if(data9 !== null){
const err35 = {instancePath:instancePath+"/resolvedTeamPlacement",schemaPath:"#/oneOf/2/properties/resolvedTeamPlacement/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
}
var _valid2 = _errs45 === errors;
valid8 = valid8 || _valid2;
if(!valid8){
const err36 = {instancePath:instancePath+"/resolvedTeamPlacement",schemaPath:"#/oneOf/2/properties/resolvedTeamPlacement/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err36];
}
else {
vErrors.push(err36);
}
errors++;
}
else {
errors = _errs32;
if(vErrors !== null){
if(_errs32){
vErrors.length = _errs32;
}
else {
vErrors = null;
}
}
}
var valid3 = _errs31 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
else {
const err37 = {instancePath,schemaPath:"#/oneOf/2/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err37];
}
else {
vErrors.push(err37);
}
errors++;
}
}
var _valid0 = _errs9 === errors;
if(_valid0 && valid0){
valid0 = false;
passing0 = [passing0, 2];
}
else {
if(_valid0){
valid0 = true;
passing0 = 2;
if(props0 !== true){
props0 = true;
}
}
}
}
if(!valid0){
const err38 = {instancePath,schemaPath:"#/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err38];
}
else {
vErrors.push(err38);
}
errors++;
validate105.errors = vErrors;
return false;
}
else {
errors = _errs0;
if(vErrors !== null){
if(_errs0){
vErrors.length = _errs0;
}
else {
vErrors = null;
}
}
}
validate105.errors = vErrors;
evaluated0.props = props0;
return errors === 0;
}
validate105.evaluated = {"dynamicProps":true,"dynamicItems":false};


function validate21(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate21.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((((((((((((data.schemaVersion === undefined) && (missing0 = "schemaVersion")) || ((data.scope === undefined) && (missing0 = "scope"))) || ((data.siteId === undefined) && (missing0 = "siteId"))) || ((data.dataNamespace === undefined) && (missing0 = "dataNamespace"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.releaseId === undefined) && (missing0 = "releaseId"))) || ((data.fenceDigest === undefined) && (missing0 = "fenceDigest"))) || ((data.catalogueId === undefined) && (missing0 = "catalogueId"))) || ((data.profileId === undefined) && (missing0 = "profileId"))) || ((data.manifestFingerprint === undefined) && (missing0 = "manifestFingerprint"))) || ((data.mode === undefined) && (missing0 = "mode"))) || ((data.presentation === undefined) && (missing0 = "presentation"))) || ((data.siteContent === undefined) && (missing0 = "siteContent"))) || ((data.navigation === undefined) && (missing0 = "navigation"))) || ((data.team === undefined) && (missing0 = "team"))) || ((data.instagram === undefined) && (missing0 = "instagram"))){
validate21.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema32.properties, key0))){
validate21.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.schemaVersion !== undefined){
const _errs2 = errors;
if(1 !== data.schemaVersion){
validate21.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.scope !== undefined){
const _errs3 = errors;
if("public" !== data.scope){
validate21.errors = [{instancePath:instancePath+"/scope",schemaPath:"#/properties/scope/const",keyword:"const",params:{allowedValue: "public"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs3 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.siteId !== undefined){
let data2 = data.siteId;
const _errs4 = errors;
if(errors === _errs4){
if(errors === _errs4){
if(typeof data2 === "string"){
if(!(formats0.test(data2))){
validate21.errors = [{instancePath:instancePath+"/siteId",schemaPath:"#/properties/siteId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate21.errors = [{instancePath:instancePath+"/siteId",schemaPath:"#/properties/siteId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.dataNamespace !== undefined){
let data3 = data.dataNamespace;
const _errs6 = errors;
if(errors === _errs6){
if(typeof data3 === "string"){
if(func2(data3) > 160){
validate21.errors = [{instancePath:instancePath+"/dataNamespace",schemaPath:"#/properties/dataNamespace/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data3) < 1){
validate21.errors = [{instancePath:instancePath+"/dataNamespace",schemaPath:"#/properties/dataNamespace/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/dataNamespace",schemaPath:"#/properties/dataNamespace/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.locale !== undefined){
let data4 = data.locale;
const _errs8 = errors;
if(errors === _errs8){
if(typeof data4 === "string"){
if(func2(data4) > 35){
validate21.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(func2(data4) < 2){
validate21.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/minLength",keyword:"minLength",params:{limit: 2},message:"must NOT have fewer than 2 characters"}];
return false;
}
else {
if(!pattern4.test(data4)){
validate21.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.releaseId !== undefined){
let data5 = data.releaseId;
const _errs10 = errors;
if(errors === _errs10){
if(errors === _errs10){
if(typeof data5 === "string"){
if(!(formats0.test(data5))){
validate21.errors = [{instancePath:instancePath+"/releaseId",schemaPath:"#/properties/releaseId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate21.errors = [{instancePath:instancePath+"/releaseId",schemaPath:"#/properties/releaseId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid0 = _errs10 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.fenceDigest !== undefined){
let data6 = data.fenceDigest;
const _errs12 = errors;
if(errors === _errs12){
if(typeof data6 === "string"){
if(!pattern5.test(data6)){
validate21.errors = [{instancePath:instancePath+"/fenceDigest",schemaPath:"#/properties/fenceDigest/pattern",keyword:"pattern",params:{pattern: "^[0-9a-f]{64}$"},message:"must match pattern \""+"^[0-9a-f]{64}$"+"\""}];
return false;
}
}
else {
validate21.errors = [{instancePath:instancePath+"/fenceDigest",schemaPath:"#/properties/fenceDigest/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs12 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.catalogueId !== undefined){
let data7 = data.catalogueId;
const _errs14 = errors;
if(errors === _errs14){
if(typeof data7 === "string"){
if(func2(data7) > 160){
validate21.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data7) < 1){
validate21.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs14 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.profileId !== undefined){
let data8 = data.profileId;
const _errs16 = errors;
if(errors === _errs16){
if(typeof data8 === "string"){
if(func2(data8) > 160){
validate21.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data8) < 1){
validate21.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs16 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.manifestFingerprint !== undefined){
let data9 = data.manifestFingerprint;
const _errs18 = errors;
if(errors === _errs18){
if(typeof data9 === "string"){
if(!pattern5.test(data9)){
validate21.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/pattern",keyword:"pattern",params:{pattern: "^[0-9a-f]{64}$"},message:"must match pattern \""+"^[0-9a-f]{64}$"+"\""}];
return false;
}
}
else {
validate21.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs18 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.mode !== undefined){
let data10 = data.mode;
const _errs20 = errors;
if(!((data10 === "prepared") || (data10 === "fresh"))){
validate21.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/enum",keyword:"enum",params:{allowedValues: schema32.properties.mode.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs20 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.presentation !== undefined){
const _errs21 = errors;
if(!(validate22(data.presentation, {instancePath:instancePath+"/presentation",parentData:data,parentDataProperty:"presentation",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate22.errors : vErrors.concat(validate22.errors);
errors = vErrors.length;
}
var valid0 = _errs21 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.siteContent !== undefined){
const _errs22 = errors;
if(!(validate93(data.siteContent, {instancePath:instancePath+"/siteContent",parentData:data,parentDataProperty:"siteContent",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate93.errors : vErrors.concat(validate93.errors);
errors = vErrors.length;
}
var valid0 = _errs22 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.navigation !== undefined){
let data13 = data.navigation;
const _errs23 = errors;
const _errs24 = errors;
let valid1 = false;
let passing0 = null;
const _errs25 = errors;
const _errs26 = errors;
if(errors === _errs26){
if(data13 && typeof data13 == "object" && !Array.isArray(data13)){
let missing1;
if(((((((data13.schemaVersion === undefined) && (missing1 = "schemaVersion")) || ((data13.scope === undefined) && (missing1 = "scope"))) || ((data13.revision === undefined) && (missing1 = "revision"))) || ((data13.releaseId === undefined) && (missing1 = "releaseId"))) || ((data13.locale === undefined) && (missing1 = "locale"))) || ((data13.items === undefined) && (missing1 = "items"))){
const err0 = {instancePath:instancePath+"/navigation",schemaPath:"#/$defs/NavigationPublicProjection/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs28 = errors;
for(const key1 in data13){
if(!((((((key1 === "schemaVersion") || (key1 === "scope")) || (key1 === "revision")) || (key1 === "releaseId")) || (key1 === "locale")) || (key1 === "items"))){
const err1 = {instancePath:instancePath+"/navigation",schemaPath:"#/$defs/NavigationPublicProjection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
break;
}
}
if(_errs28 === errors){
if(data13.schemaVersion !== undefined){
let data14 = data13.schemaVersion;
const _errs29 = errors;
if(!(((typeof data14 == "number") && (!(data14 % 1) && !isNaN(data14))) && (isFinite(data14)))){
const err2 = {instancePath:instancePath+"/navigation/schemaVersion",schemaPath:"#/$defs/NavigationPublicProjection/properties/schemaVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
if(1 !== data14){
const err3 = {instancePath:instancePath+"/navigation/schemaVersion",schemaPath:"#/$defs/NavigationPublicProjection/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
var valid3 = _errs29 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data13.scope !== undefined){
let data15 = data13.scope;
const _errs31 = errors;
if(typeof data15 !== "string"){
const err4 = {instancePath:instancePath+"/navigation/scope",schemaPath:"#/$defs/NavigationPublicProjection/properties/scope/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
if("public" !== data15){
const err5 = {instancePath:instancePath+"/navigation/scope",schemaPath:"#/$defs/NavigationPublicProjection/properties/scope/const",keyword:"const",params:{allowedValue: "public"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
var valid3 = _errs31 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data13.revision !== undefined){
let data16 = data13.revision;
const _errs33 = errors;
if(errors === _errs33){
if(typeof data16 === "string"){
if(func2(data16) > 19){
const err6 = {instancePath:instancePath+"/navigation/revision",schemaPath:"#/$defs/NavigationPublicProjection/properties/revision/maxLength",keyword:"maxLength",params:{limit: 19},message:"must NOT have more than 19 characters"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
else {
if(!pattern71.test(data16)){
const err7 = {instancePath:instancePath+"/navigation/revision",schemaPath:"#/$defs/NavigationPublicProjection/properties/revision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
}
else {
const err8 = {instancePath:instancePath+"/navigation/revision",schemaPath:"#/$defs/NavigationPublicProjection/properties/revision/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
}
var valid3 = _errs33 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data13.releaseId !== undefined){
let data17 = data13.releaseId;
const _errs35 = errors;
if(errors === _errs35){
if(errors === _errs35){
if(typeof data17 === "string"){
if(!(formats0.test(data17))){
const err9 = {instancePath:instancePath+"/navigation/releaseId",schemaPath:"#/$defs/NavigationPublicProjection/properties/releaseId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
}
else {
const err10 = {instancePath:instancePath+"/navigation/releaseId",schemaPath:"#/$defs/NavigationPublicProjection/properties/releaseId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
}
}
var valid3 = _errs35 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data13.locale !== undefined){
let data18 = data13.locale;
const _errs37 = errors;
if(errors === _errs37){
if(typeof data18 === "string"){
if(func2(data18) > 35){
const err11 = {instancePath:instancePath+"/navigation/locale",schemaPath:"#/$defs/NavigationPublicProjection/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
else {
if(!pattern4.test(data18)){
const err12 = {instancePath:instancePath+"/navigation/locale",schemaPath:"#/$defs/NavigationPublicProjection/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
}
}
else {
const err13 = {instancePath:instancePath+"/navigation/locale",schemaPath:"#/$defs/NavigationPublicProjection/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
}
var valid3 = _errs37 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data13.items !== undefined){
let data19 = data13.items;
const _errs39 = errors;
const _errs41 = errors;
if(errors === _errs41){
if(Array.isArray(data19)){
const _errs43 = errors;
const len0 = data19.length;
let valid5 = true;
if(data19.length > 0){
let count0 = 0;
for(let i0=0; i0<len0; i0++){
let data20 = data19[i0];
const _errs44 = errors;
if(errors === _errs44){
if(data20 && typeof data20 == "object" && !Array.isArray(data20)){
let missing2;
if((data20.pageKey === undefined) && (missing2 = "pageKey")){
const err14 = {instancePath:instancePath+"/navigation/items/" + i0,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/0/contains/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
else {
if(data20.pageKey !== undefined){
if("galerist" !== data20.pageKey){
const err15 = {instancePath:instancePath+"/navigation/items/" + i0+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/0/contains/properties/pageKey/const",keyword:"const",params:{allowedValue: "galerist"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
}
}
}
else {
const err16 = {instancePath:instancePath+"/navigation/items/" + i0,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/0/contains/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
}
var _valid1 = _errs44 === errors;
if(_valid1){
count0++;
if(count0 > 1){
valid5 = false;
break;
}
if(count0 >= 0){
valid5 = true;
}
}
}
}
if(!valid5){
const err17 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/0/contains",keyword:"contains",params:{minContains: 0, maxContains: 1},message:"must contain at least 0 and no more than 1 valid item(s)"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
else {
errors = _errs43;
if(vErrors !== null){
if(_errs43){
vErrors.length = _errs43;
}
else {
vErrors = null;
}
}
}
}
else {
const err18 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/0/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
}
var valid4 = _errs41 === errors;
if(valid4){
const _errs47 = errors;
if(errors === _errs47){
if(Array.isArray(data19)){
const _errs49 = errors;
const len1 = data19.length;
let valid7 = true;
if(data19.length > 0){
let count1 = 0;
for(let i1=0; i1<len1; i1++){
let data22 = data19[i1];
const _errs50 = errors;
if(errors === _errs50){
if(data22 && typeof data22 == "object" && !Array.isArray(data22)){
let missing3;
if((data22.pageKey === undefined) && (missing3 = "pageKey")){
const err19 = {instancePath:instancePath+"/navigation/items/" + i1,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/1/contains/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
else {
if(data22.pageKey !== undefined){
if("news" !== data22.pageKey){
const err20 = {instancePath:instancePath+"/navigation/items/" + i1+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/1/contains/properties/pageKey/const",keyword:"const",params:{allowedValue: "news"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
}
}
}
else {
const err21 = {instancePath:instancePath+"/navigation/items/" + i1,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/1/contains/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
}
var _valid2 = _errs50 === errors;
if(_valid2){
count1++;
if(count1 > 1){
valid7 = false;
break;
}
if(count1 >= 0){
valid7 = true;
}
}
}
}
if(!valid7){
const err22 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/1/contains",keyword:"contains",params:{minContains: 0, maxContains: 1},message:"must contain at least 0 and no more than 1 valid item(s)"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
else {
errors = _errs49;
if(vErrors !== null){
if(_errs49){
vErrors.length = _errs49;
}
else {
vErrors = null;
}
}
}
}
else {
const err23 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/1/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
}
var valid4 = _errs47 === errors;
if(valid4){
const _errs53 = errors;
if(errors === _errs53){
if(Array.isArray(data19)){
const _errs55 = errors;
const len2 = data19.length;
let valid9 = true;
if(data19.length > 0){
let count2 = 0;
for(let i2=0; i2<len2; i2++){
let data24 = data19[i2];
const _errs56 = errors;
if(errors === _errs56){
if(data24 && typeof data24 == "object" && !Array.isArray(data24)){
let missing4;
if((data24.pageKey === undefined) && (missing4 = "pageKey")){
const err24 = {instancePath:instancePath+"/navigation/items/" + i2,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/2/contains/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
}
else {
if(data24.pageKey !== undefined){
if("artworks" !== data24.pageKey){
const err25 = {instancePath:instancePath+"/navigation/items/" + i2+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/2/contains/properties/pageKey/const",keyword:"const",params:{allowedValue: "artworks"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
}
}
}
else {
const err26 = {instancePath:instancePath+"/navigation/items/" + i2,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/2/contains/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
}
}
var _valid3 = _errs56 === errors;
if(_valid3){
count2++;
if(count2 > 1){
valid9 = false;
break;
}
if(count2 >= 0){
valid9 = true;
}
}
}
}
if(!valid9){
const err27 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/2/contains",keyword:"contains",params:{minContains: 0, maxContains: 1},message:"must contain at least 0 and no more than 1 valid item(s)"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
else {
errors = _errs55;
if(vErrors !== null){
if(_errs55){
vErrors.length = _errs55;
}
else {
vErrors = null;
}
}
}
}
else {
const err28 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/2/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
}
var valid4 = _errs53 === errors;
if(valid4){
const _errs59 = errors;
if(errors === _errs59){
if(Array.isArray(data19)){
const _errs61 = errors;
const len3 = data19.length;
let valid11 = true;
if(data19.length > 0){
let count3 = 0;
for(let i3=0; i3<len3; i3++){
let data26 = data19[i3];
const _errs62 = errors;
if(errors === _errs62){
if(data26 && typeof data26 == "object" && !Array.isArray(data26)){
let missing5;
if((data26.pageKey === undefined) && (missing5 = "pageKey")){
const err29 = {instancePath:instancePath+"/navigation/items/" + i3,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/3/contains/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
else {
if(data26.pageKey !== undefined){
if("exhibitions" !== data26.pageKey){
const err30 = {instancePath:instancePath+"/navigation/items/" + i3+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/3/contains/properties/pageKey/const",keyword:"const",params:{allowedValue: "exhibitions"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
}
}
}
else {
const err31 = {instancePath:instancePath+"/navigation/items/" + i3,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/3/contains/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
}
}
var _valid4 = _errs62 === errors;
if(_valid4){
count3++;
if(count3 > 1){
valid11 = false;
break;
}
if(count3 >= 0){
valid11 = true;
}
}
}
}
if(!valid11){
const err32 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/3/contains",keyword:"contains",params:{minContains: 0, maxContains: 1},message:"must contain at least 0 and no more than 1 valid item(s)"};
if(vErrors === null){
vErrors = [err32];
}
else {
vErrors.push(err32);
}
errors++;
}
else {
errors = _errs61;
if(vErrors !== null){
if(_errs61){
vErrors.length = _errs61;
}
else {
vErrors = null;
}
}
}
}
else {
const err33 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/3/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err33];
}
else {
vErrors.push(err33);
}
errors++;
}
}
var valid4 = _errs59 === errors;
if(valid4){
const _errs65 = errors;
if(errors === _errs65){
if(Array.isArray(data19)){
const _errs67 = errors;
const len4 = data19.length;
let valid13 = true;
if(data19.length > 0){
let count4 = 0;
for(let i4=0; i4<len4; i4++){
let data28 = data19[i4];
const _errs68 = errors;
if(errors === _errs68){
if(data28 && typeof data28 == "object" && !Array.isArray(data28)){
let missing6;
if((data28.pageKey === undefined) && (missing6 = "pageKey")){
const err34 = {instancePath:instancePath+"/navigation/items/" + i4,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/4/contains/required",keyword:"required",params:{missingProperty: missing6},message:"must have required property '"+missing6+"'"};
if(vErrors === null){
vErrors = [err34];
}
else {
vErrors.push(err34);
}
errors++;
}
else {
if(data28.pageKey !== undefined){
if("publications" !== data28.pageKey){
const err35 = {instancePath:instancePath+"/navigation/items/" + i4+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/4/contains/properties/pageKey/const",keyword:"const",params:{allowedValue: "publications"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err35];
}
else {
vErrors.push(err35);
}
errors++;
}
}
}
}
else {
const err36 = {instancePath:instancePath+"/navigation/items/" + i4,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/4/contains/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err36];
}
else {
vErrors.push(err36);
}
errors++;
}
}
var _valid5 = _errs68 === errors;
if(_valid5){
count4++;
if(count4 > 1){
valid13 = false;
break;
}
if(count4 >= 0){
valid13 = true;
}
}
}
}
if(!valid13){
const err37 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/4/contains",keyword:"contains",params:{minContains: 0, maxContains: 1},message:"must contain at least 0 and no more than 1 valid item(s)"};
if(vErrors === null){
vErrors = [err37];
}
else {
vErrors.push(err37);
}
errors++;
}
else {
errors = _errs67;
if(vErrors !== null){
if(_errs67){
vErrors.length = _errs67;
}
else {
vErrors = null;
}
}
}
}
else {
const err38 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/4/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err38];
}
else {
vErrors.push(err38);
}
errors++;
}
}
var valid4 = _errs65 === errors;
if(valid4){
const _errs71 = errors;
if(errors === _errs71){
if(Array.isArray(data19)){
const _errs73 = errors;
const len5 = data19.length;
let valid15 = true;
if(data19.length > 0){
let count5 = 0;
for(let i5=0; i5<len5; i5++){
let data30 = data19[i5];
const _errs74 = errors;
if(errors === _errs74){
if(data30 && typeof data30 == "object" && !Array.isArray(data30)){
let missing7;
if((data30.pageKey === undefined) && (missing7 = "pageKey")){
const err39 = {instancePath:instancePath+"/navigation/items/" + i5,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/5/contains/required",keyword:"required",params:{missingProperty: missing7},message:"must have required property '"+missing7+"'"};
if(vErrors === null){
vErrors = [err39];
}
else {
vErrors.push(err39);
}
errors++;
}
else {
if(data30.pageKey !== undefined){
if("expertise" !== data30.pageKey){
const err40 = {instancePath:instancePath+"/navigation/items/" + i5+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/5/contains/properties/pageKey/const",keyword:"const",params:{allowedValue: "expertise"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err40];
}
else {
vErrors.push(err40);
}
errors++;
}
}
}
}
else {
const err41 = {instancePath:instancePath+"/navigation/items/" + i5,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/5/contains/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err41];
}
else {
vErrors.push(err41);
}
errors++;
}
}
var _valid6 = _errs74 === errors;
if(_valid6){
count5++;
if(count5 > 1){
valid15 = false;
break;
}
if(count5 >= 0){
valid15 = true;
}
}
}
}
if(!valid15){
const err42 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/5/contains",keyword:"contains",params:{minContains: 0, maxContains: 1},message:"must contain at least 0 and no more than 1 valid item(s)"};
if(vErrors === null){
vErrors = [err42];
}
else {
vErrors.push(err42);
}
errors++;
}
else {
errors = _errs73;
if(vErrors !== null){
if(_errs73){
vErrors.length = _errs73;
}
else {
vErrors = null;
}
}
}
}
else {
const err43 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/5/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err43];
}
else {
vErrors.push(err43);
}
errors++;
}
}
var valid4 = _errs71 === errors;
if(valid4){
const _errs77 = errors;
if(errors === _errs77){
if(Array.isArray(data19)){
const _errs79 = errors;
const len6 = data19.length;
let valid17 = true;
if(data19.length > 0){
let count6 = 0;
for(let i6=0; i6<len6; i6++){
let data32 = data19[i6];
const _errs80 = errors;
if(errors === _errs80){
if(data32 && typeof data32 == "object" && !Array.isArray(data32)){
let missing8;
if((data32.pageKey === undefined) && (missing8 = "pageKey")){
const err44 = {instancePath:instancePath+"/navigation/items/" + i6,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/6/contains/required",keyword:"required",params:{missingProperty: missing8},message:"must have required property '"+missing8+"'"};
if(vErrors === null){
vErrors = [err44];
}
else {
vErrors.push(err44);
}
errors++;
}
else {
if(data32.pageKey !== undefined){
if("contact" !== data32.pageKey){
const err45 = {instancePath:instancePath+"/navigation/items/" + i6+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/6/contains/properties/pageKey/const",keyword:"const",params:{allowedValue: "contact"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err45];
}
else {
vErrors.push(err45);
}
errors++;
}
}
}
}
else {
const err46 = {instancePath:instancePath+"/navigation/items/" + i6,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/6/contains/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err46];
}
else {
vErrors.push(err46);
}
errors++;
}
}
var _valid7 = _errs80 === errors;
if(_valid7){
count6++;
if(count6 > 1){
valid17 = false;
break;
}
if(count6 >= 0){
valid17 = true;
}
}
}
}
if(!valid17){
const err47 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/6/contains",keyword:"contains",params:{minContains: 0, maxContains: 1},message:"must contain at least 0 and no more than 1 valid item(s)"};
if(vErrors === null){
vErrors = [err47];
}
else {
vErrors.push(err47);
}
errors++;
}
else {
errors = _errs79;
if(vErrors !== null){
if(_errs79){
vErrors.length = _errs79;
}
else {
vErrors = null;
}
}
}
}
else {
const err48 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/allOf/6/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err48];
}
else {
vErrors.push(err48);
}
errors++;
}
}
var valid4 = _errs77 === errors;
}
}
}
}
}
}
if(errors === _errs39){
if(Array.isArray(data19)){
if(data19.length > 7){
const err49 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/maxItems",keyword:"maxItems",params:{limit: 7},message:"must NOT have more than 7 items"};
if(vErrors === null){
vErrors = [err49];
}
else {
vErrors.push(err49);
}
errors++;
}
else {
if(data19.length < 0){
const err50 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/minItems",keyword:"minItems",params:{limit: 0},message:"must NOT have fewer than 0 items"};
if(vErrors === null){
vErrors = [err50];
}
else {
vErrors.push(err50);
}
errors++;
}
else {
var valid19 = true;
const len7 = data19.length;
for(let i7=0; i7<len7; i7++){
let data34 = data19[i7];
const _errs83 = errors;
const _errs84 = errors;
let valid20 = false;
let passing1 = null;
const _errs85 = errors;
if(errors === _errs85){
if(data34 && typeof data34 == "object" && !Array.isArray(data34)){
let missing9;
if(((data34.pageKey === undefined) && (missing9 = "pageKey")) || ((data34.href === undefined) && (missing9 = "href"))){
const err51 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/required",keyword:"required",params:{missingProperty: missing9},message:"must have required property '"+missing9+"'"};
if(vErrors === null){
vErrors = [err51];
}
else {
vErrors.push(err51);
}
errors++;
}
else {
const _errs87 = errors;
for(const key2 in data34){
if(!((key2 === "pageKey") || (key2 === "href"))){
const err52 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err52];
}
else {
vErrors.push(err52);
}
errors++;
break;
}
}
if(_errs87 === errors){
if(data34.pageKey !== undefined){
let data35 = data34.pageKey;
const _errs88 = errors;
if(typeof data35 !== "string"){
const err53 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err53];
}
else {
vErrors.push(err53);
}
errors++;
}
if("news" !== data35){
const err54 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/properties/pageKey/const",keyword:"const",params:{allowedValue: "news"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err54];
}
else {
vErrors.push(err54);
}
errors++;
}
var valid21 = _errs88 === errors;
}
else {
var valid21 = true;
}
if(valid21){
if(data34.href !== undefined){
let data36 = data34.href;
const _errs90 = errors;
if(errors === _errs90){
if(typeof data36 === "string"){
if(func2(data36) > 2048){
const err55 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err55];
}
else {
vErrors.push(err55);
}
errors++;
}
else {
if(!pattern81.test(data36)){
const err56 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?news$"},message:"must match pattern \""+"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?news$"+"\""};
if(vErrors === null){
vErrors = [err56];
}
else {
vErrors.push(err56);
}
errors++;
}
}
}
else {
const err57 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err57];
}
else {
vErrors.push(err57);
}
errors++;
}
}
var valid21 = _errs90 === errors;
}
else {
var valid21 = true;
}
}
}
}
}
else {
const err58 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err58];
}
else {
vErrors.push(err58);
}
errors++;
}
}
var _valid8 = _errs85 === errors;
if(_valid8){
valid20 = true;
passing1 = 0;
var props0 = true;
}
const _errs92 = errors;
if(errors === _errs92){
if(data34 && typeof data34 == "object" && !Array.isArray(data34)){
let missing10;
if(((data34.pageKey === undefined) && (missing10 = "pageKey")) || ((data34.href === undefined) && (missing10 = "href"))){
const err59 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/required",keyword:"required",params:{missingProperty: missing10},message:"must have required property '"+missing10+"'"};
if(vErrors === null){
vErrors = [err59];
}
else {
vErrors.push(err59);
}
errors++;
}
else {
const _errs94 = errors;
for(const key3 in data34){
if(!((key3 === "pageKey") || (key3 === "href"))){
const err60 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err60];
}
else {
vErrors.push(err60);
}
errors++;
break;
}
}
if(_errs94 === errors){
if(data34.pageKey !== undefined){
let data37 = data34.pageKey;
const _errs95 = errors;
if(typeof data37 !== "string"){
const err61 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err61];
}
else {
vErrors.push(err61);
}
errors++;
}
if("artworks" !== data37){
const err62 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/properties/pageKey/const",keyword:"const",params:{allowedValue: "artworks"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err62];
}
else {
vErrors.push(err62);
}
errors++;
}
var valid22 = _errs95 === errors;
}
else {
var valid22 = true;
}
if(valid22){
if(data34.href !== undefined){
let data38 = data34.href;
const _errs97 = errors;
if(errors === _errs97){
if(typeof data38 === "string"){
if(func2(data38) > 2048){
const err63 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err63];
}
else {
vErrors.push(err63);
}
errors++;
}
else {
if(!pattern82.test(data38)){
const err64 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?artworks$"},message:"must match pattern \""+"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?artworks$"+"\""};
if(vErrors === null){
vErrors = [err64];
}
else {
vErrors.push(err64);
}
errors++;
}
}
}
else {
const err65 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err65];
}
else {
vErrors.push(err65);
}
errors++;
}
}
var valid22 = _errs97 === errors;
}
else {
var valid22 = true;
}
}
}
}
}
else {
const err66 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err66];
}
else {
vErrors.push(err66);
}
errors++;
}
}
var _valid8 = _errs92 === errors;
if(_valid8 && valid20){
valid20 = false;
passing1 = [passing1, 1];
}
else {
if(_valid8){
valid20 = true;
passing1 = 1;
if(props0 !== true){
props0 = true;
}
}
const _errs99 = errors;
if(errors === _errs99){
if(data34 && typeof data34 == "object" && !Array.isArray(data34)){
let missing11;
if(((data34.pageKey === undefined) && (missing11 = "pageKey")) || ((data34.href === undefined) && (missing11 = "href"))){
const err67 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/required",keyword:"required",params:{missingProperty: missing11},message:"must have required property '"+missing11+"'"};
if(vErrors === null){
vErrors = [err67];
}
else {
vErrors.push(err67);
}
errors++;
}
else {
const _errs101 = errors;
for(const key4 in data34){
if(!((key4 === "pageKey") || (key4 === "href"))){
const err68 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err68];
}
else {
vErrors.push(err68);
}
errors++;
break;
}
}
if(_errs101 === errors){
if(data34.pageKey !== undefined){
let data39 = data34.pageKey;
const _errs102 = errors;
if(typeof data39 !== "string"){
const err69 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err69];
}
else {
vErrors.push(err69);
}
errors++;
}
if("exhibitions" !== data39){
const err70 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/properties/pageKey/const",keyword:"const",params:{allowedValue: "exhibitions"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err70];
}
else {
vErrors.push(err70);
}
errors++;
}
var valid23 = _errs102 === errors;
}
else {
var valid23 = true;
}
if(valid23){
if(data34.href !== undefined){
let data40 = data34.href;
const _errs104 = errors;
if(errors === _errs104){
if(typeof data40 === "string"){
if(func2(data40) > 2048){
const err71 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err71];
}
else {
vErrors.push(err71);
}
errors++;
}
else {
if(!pattern83.test(data40)){
const err72 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?exhibitions$"},message:"must match pattern \""+"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?exhibitions$"+"\""};
if(vErrors === null){
vErrors = [err72];
}
else {
vErrors.push(err72);
}
errors++;
}
}
}
else {
const err73 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err73];
}
else {
vErrors.push(err73);
}
errors++;
}
}
var valid23 = _errs104 === errors;
}
else {
var valid23 = true;
}
}
}
}
}
else {
const err74 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/2/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err74];
}
else {
vErrors.push(err74);
}
errors++;
}
}
var _valid8 = _errs99 === errors;
if(_valid8 && valid20){
valid20 = false;
passing1 = [passing1, 2];
}
else {
if(_valid8){
valid20 = true;
passing1 = 2;
if(props0 !== true){
props0 = true;
}
}
const _errs106 = errors;
if(errors === _errs106){
if(data34 && typeof data34 == "object" && !Array.isArray(data34)){
let missing12;
if(((data34.pageKey === undefined) && (missing12 = "pageKey")) || ((data34.href === undefined) && (missing12 = "href"))){
const err75 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/required",keyword:"required",params:{missingProperty: missing12},message:"must have required property '"+missing12+"'"};
if(vErrors === null){
vErrors = [err75];
}
else {
vErrors.push(err75);
}
errors++;
}
else {
const _errs108 = errors;
for(const key5 in data34){
if(!((key5 === "pageKey") || (key5 === "href"))){
const err76 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err76];
}
else {
vErrors.push(err76);
}
errors++;
break;
}
}
if(_errs108 === errors){
if(data34.pageKey !== undefined){
let data41 = data34.pageKey;
const _errs109 = errors;
if(typeof data41 !== "string"){
const err77 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err77];
}
else {
vErrors.push(err77);
}
errors++;
}
if("publications" !== data41){
const err78 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/properties/pageKey/const",keyword:"const",params:{allowedValue: "publications"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err78];
}
else {
vErrors.push(err78);
}
errors++;
}
var valid24 = _errs109 === errors;
}
else {
var valid24 = true;
}
if(valid24){
if(data34.href !== undefined){
let data42 = data34.href;
const _errs111 = errors;
if(errors === _errs111){
if(typeof data42 === "string"){
if(func2(data42) > 2048){
const err79 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err79];
}
else {
vErrors.push(err79);
}
errors++;
}
else {
if(!pattern84.test(data42)){
const err80 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?publications$"},message:"must match pattern \""+"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?publications$"+"\""};
if(vErrors === null){
vErrors = [err80];
}
else {
vErrors.push(err80);
}
errors++;
}
}
}
else {
const err81 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err81];
}
else {
vErrors.push(err81);
}
errors++;
}
}
var valid24 = _errs111 === errors;
}
else {
var valid24 = true;
}
}
}
}
}
else {
const err82 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/3/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err82];
}
else {
vErrors.push(err82);
}
errors++;
}
}
var _valid8 = _errs106 === errors;
if(_valid8 && valid20){
valid20 = false;
passing1 = [passing1, 3];
}
else {
if(_valid8){
valid20 = true;
passing1 = 3;
if(props0 !== true){
props0 = true;
}
}
const _errs113 = errors;
if(errors === _errs113){
if(data34 && typeof data34 == "object" && !Array.isArray(data34)){
let missing13;
if(((data34.pageKey === undefined) && (missing13 = "pageKey")) || ((data34.href === undefined) && (missing13 = "href"))){
const err83 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/required",keyword:"required",params:{missingProperty: missing13},message:"must have required property '"+missing13+"'"};
if(vErrors === null){
vErrors = [err83];
}
else {
vErrors.push(err83);
}
errors++;
}
else {
const _errs115 = errors;
for(const key6 in data34){
if(!((key6 === "pageKey") || (key6 === "href"))){
const err84 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key6},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err84];
}
else {
vErrors.push(err84);
}
errors++;
break;
}
}
if(_errs115 === errors){
if(data34.pageKey !== undefined){
let data43 = data34.pageKey;
const _errs116 = errors;
if(typeof data43 !== "string"){
const err85 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err85];
}
else {
vErrors.push(err85);
}
errors++;
}
if("expertise" !== data43){
const err86 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/properties/pageKey/const",keyword:"const",params:{allowedValue: "expertise"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err86];
}
else {
vErrors.push(err86);
}
errors++;
}
var valid25 = _errs116 === errors;
}
else {
var valid25 = true;
}
if(valid25){
if(data34.href !== undefined){
let data44 = data34.href;
const _errs118 = errors;
if(errors === _errs118){
if(typeof data44 === "string"){
if(func2(data44) > 2048){
const err87 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err87];
}
else {
vErrors.push(err87);
}
errors++;
}
else {
if(!pattern85.test(data44)){
const err88 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?expertise$"},message:"must match pattern \""+"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?expertise$"+"\""};
if(vErrors === null){
vErrors = [err88];
}
else {
vErrors.push(err88);
}
errors++;
}
}
}
else {
const err89 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err89];
}
else {
vErrors.push(err89);
}
errors++;
}
}
var valid25 = _errs118 === errors;
}
else {
var valid25 = true;
}
}
}
}
}
else {
const err90 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/4/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err90];
}
else {
vErrors.push(err90);
}
errors++;
}
}
var _valid8 = _errs113 === errors;
if(_valid8 && valid20){
valid20 = false;
passing1 = [passing1, 4];
}
else {
if(_valid8){
valid20 = true;
passing1 = 4;
if(props0 !== true){
props0 = true;
}
}
const _errs120 = errors;
if(errors === _errs120){
if(data34 && typeof data34 == "object" && !Array.isArray(data34)){
let missing14;
if(((data34.pageKey === undefined) && (missing14 = "pageKey")) || ((data34.href === undefined) && (missing14 = "href"))){
const err91 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/required",keyword:"required",params:{missingProperty: missing14},message:"must have required property '"+missing14+"'"};
if(vErrors === null){
vErrors = [err91];
}
else {
vErrors.push(err91);
}
errors++;
}
else {
const _errs122 = errors;
for(const key7 in data34){
if(!((key7 === "pageKey") || (key7 === "href"))){
const err92 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key7},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err92];
}
else {
vErrors.push(err92);
}
errors++;
break;
}
}
if(_errs122 === errors){
if(data34.pageKey !== undefined){
let data45 = data34.pageKey;
const _errs123 = errors;
if(typeof data45 !== "string"){
const err93 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err93];
}
else {
vErrors.push(err93);
}
errors++;
}
if("contact" !== data45){
const err94 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/properties/pageKey/const",keyword:"const",params:{allowedValue: "contact"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err94];
}
else {
vErrors.push(err94);
}
errors++;
}
var valid26 = _errs123 === errors;
}
else {
var valid26 = true;
}
if(valid26){
if(data34.href !== undefined){
let data46 = data34.href;
const _errs125 = errors;
if(errors === _errs125){
if(typeof data46 === "string"){
if(func2(data46) > 2048){
const err95 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err95];
}
else {
vErrors.push(err95);
}
errors++;
}
else {
if(!pattern86.test(data46)){
const err96 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?contact$"},message:"must match pattern \""+"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?contact$"+"\""};
if(vErrors === null){
vErrors = [err96];
}
else {
vErrors.push(err96);
}
errors++;
}
}
}
else {
const err97 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err97];
}
else {
vErrors.push(err97);
}
errors++;
}
}
var valid26 = _errs125 === errors;
}
else {
var valid26 = true;
}
}
}
}
}
else {
const err98 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/5/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err98];
}
else {
vErrors.push(err98);
}
errors++;
}
}
var _valid8 = _errs120 === errors;
if(_valid8 && valid20){
valid20 = false;
passing1 = [passing1, 5];
}
else {
if(_valid8){
valid20 = true;
passing1 = 5;
if(props0 !== true){
props0 = true;
}
}
const _errs127 = errors;
if(errors === _errs127){
if(data34 && typeof data34 == "object" && !Array.isArray(data34)){
let missing15;
if((((data34.pageKey === undefined) && (missing15 = "pageKey")) || ((data34.href === undefined) && (missing15 = "href"))) || ((data34.name === undefined) && (missing15 = "name"))){
const err99 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/required",keyword:"required",params:{missingProperty: missing15},message:"must have required property '"+missing15+"'"};
if(vErrors === null){
vErrors = [err99];
}
else {
vErrors.push(err99);
}
errors++;
}
else {
const _errs129 = errors;
for(const key8 in data34){
if(!(((key8 === "pageKey") || (key8 === "href")) || (key8 === "name"))){
const err100 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key8},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err100];
}
else {
vErrors.push(err100);
}
errors++;
break;
}
}
if(_errs129 === errors){
if(data34.pageKey !== undefined){
let data47 = data34.pageKey;
const _errs130 = errors;
if(typeof data47 !== "string"){
const err101 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err101];
}
else {
vErrors.push(err101);
}
errors++;
}
if("galerist" !== data47){
const err102 = {instancePath:instancePath+"/navigation/items/" + i7+"/pageKey",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/pageKey/const",keyword:"const",params:{allowedValue: "galerist"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err102];
}
else {
vErrors.push(err102);
}
errors++;
}
var valid27 = _errs130 === errors;
}
else {
var valid27 = true;
}
if(valid27){
if(data34.href !== undefined){
let data48 = data34.href;
const _errs132 = errors;
if(errors === _errs132){
if(typeof data48 === "string"){
if(func2(data48) > 2048){
const err103 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err103];
}
else {
vErrors.push(err103);
}
errors++;
}
else {
if(!pattern87.test(data48)){
const err104 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/href/pattern",keyword:"pattern",params:{pattern: "^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?[^/\\\\?#\\s]+$"},message:"must match pattern \""+"^/(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*/)?[^/\\\\?#\\s]+$"+"\""};
if(vErrors === null){
vErrors = [err104];
}
else {
vErrors.push(err104);
}
errors++;
}
}
}
else {
const err105 = {instancePath:instancePath+"/navigation/items/" + i7+"/href",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err105];
}
else {
vErrors.push(err105);
}
errors++;
}
}
var valid27 = _errs132 === errors;
}
else {
var valid27 = true;
}
if(valid27){
if(data34.name !== undefined){
let data49 = data34.name;
const _errs134 = errors;
if(errors === _errs134){
if(typeof data49 === "string"){
if(func2(data49) > 120){
const err106 = {instancePath:instancePath+"/navigation/items/" + i7+"/name",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/name/maxLength",keyword:"maxLength",params:{limit: 120},message:"must NOT have more than 120 characters"};
if(vErrors === null){
vErrors = [err106];
}
else {
vErrors.push(err106);
}
errors++;
}
else {
if(func2(data49) < 1){
const err107 = {instancePath:instancePath+"/navigation/items/" + i7+"/name",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/name/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err107];
}
else {
vErrors.push(err107);
}
errors++;
}
}
}
else {
const err108 = {instancePath:instancePath+"/navigation/items/" + i7+"/name",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err108];
}
else {
vErrors.push(err108);
}
errors++;
}
}
var valid27 = _errs134 === errors;
}
else {
var valid27 = true;
}
}
}
}
}
}
else {
const err109 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf/6/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err109];
}
else {
vErrors.push(err109);
}
errors++;
}
}
var _valid8 = _errs127 === errors;
if(_valid8 && valid20){
valid20 = false;
passing1 = [passing1, 6];
}
else {
if(_valid8){
valid20 = true;
passing1 = 6;
if(props0 !== true){
props0 = true;
}
}
}
}
}
}
}
}
if(!valid20){
const err110 = {instancePath:instancePath+"/navigation/items/" + i7,schemaPath:"#/$defs/NavigationPublicProjection/properties/items/items/oneOf",keyword:"oneOf",params:{passingSchemas: passing1},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err110];
}
else {
vErrors.push(err110);
}
errors++;
}
else {
errors = _errs84;
if(vErrors !== null){
if(_errs84){
vErrors.length = _errs84;
}
else {
vErrors = null;
}
}
}
var valid19 = _errs83 === errors;
if(!valid19){
break;
}
}
}
}
}
else {
const err111 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationPublicProjection/properties/items/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err111];
}
else {
vErrors.push(err111);
}
errors++;
}
}
var valid3 = _errs39 === errors;
}
else {
var valid3 = true;
}
}
}
}
}
}
}
}
}
else {
const err112 = {instancePath:instancePath+"/navigation",schemaPath:"#/$defs/NavigationPublicProjection/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err112];
}
else {
vErrors.push(err112);
}
errors++;
}
}
var _valid0 = _errs25 === errors;
if(_valid0){
valid1 = true;
passing0 = 0;
var props1 = true;
}
const _errs136 = errors;
const _errs137 = errors;
if(errors === _errs137){
if(data13 && typeof data13 == "object" && !Array.isArray(data13)){
let missing16;
if(((((((data13.schemaVersion === undefined) && (missing16 = "schemaVersion")) || ((data13.scope === undefined) && (missing16 = "scope"))) || ((data13.revision === undefined) && (missing16 = "revision"))) || ((data13.releaseId === undefined) && (missing16 = "releaseId"))) || ((data13.locale === undefined) && (missing16 = "locale"))) || ((data13.items === undefined) && (missing16 = "items"))){
const err113 = {instancePath:instancePath+"/navigation",schemaPath:"#/$defs/NavigationModulesPublicProjection/required",keyword:"required",params:{missingProperty: missing16},message:"must have required property '"+missing16+"'"};
if(vErrors === null){
vErrors = [err113];
}
else {
vErrors.push(err113);
}
errors++;
}
else {
const _errs139 = errors;
for(const key9 in data13){
if(!((((((key9 === "schemaVersion") || (key9 === "scope")) || (key9 === "revision")) || (key9 === "releaseId")) || (key9 === "locale")) || (key9 === "items"))){
const err114 = {instancePath:instancePath+"/navigation",schemaPath:"#/$defs/NavigationModulesPublicProjection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key9},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err114];
}
else {
vErrors.push(err114);
}
errors++;
break;
}
}
if(_errs139 === errors){
if(data13.schemaVersion !== undefined){
const _errs140 = errors;
if(2 !== data13.schemaVersion){
const err115 = {instancePath:instancePath+"/navigation/schemaVersion",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 2},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err115];
}
else {
vErrors.push(err115);
}
errors++;
}
var valid29 = _errs140 === errors;
}
else {
var valid29 = true;
}
if(valid29){
if(data13.scope !== undefined){
const _errs141 = errors;
if("public" !== data13.scope){
const err116 = {instancePath:instancePath+"/navigation/scope",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/scope/const",keyword:"const",params:{allowedValue: "public"},message:"must be equal to constant"};
if(vErrors === null){
vErrors = [err116];
}
else {
vErrors.push(err116);
}
errors++;
}
var valid29 = _errs141 === errors;
}
else {
var valid29 = true;
}
if(valid29){
if(data13.revision !== undefined){
let data52 = data13.revision;
const _errs142 = errors;
if(errors === _errs142){
if(typeof data52 === "string"){
if(!pattern71.test(data52)){
const err117 = {instancePath:instancePath+"/navigation/revision",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/revision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""};
if(vErrors === null){
vErrors = [err117];
}
else {
vErrors.push(err117);
}
errors++;
}
}
else {
const err118 = {instancePath:instancePath+"/navigation/revision",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/revision/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err118];
}
else {
vErrors.push(err118);
}
errors++;
}
}
var valid29 = _errs142 === errors;
}
else {
var valid29 = true;
}
if(valid29){
if(data13.releaseId !== undefined){
let data53 = data13.releaseId;
const _errs144 = errors;
if(errors === _errs144){
if(errors === _errs144){
if(typeof data53 === "string"){
if(!(formats0.test(data53))){
const err119 = {instancePath:instancePath+"/navigation/releaseId",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/releaseId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err119];
}
else {
vErrors.push(err119);
}
errors++;
}
}
else {
const err120 = {instancePath:instancePath+"/navigation/releaseId",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/releaseId/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err120];
}
else {
vErrors.push(err120);
}
errors++;
}
}
}
var valid29 = _errs144 === errors;
}
else {
var valid29 = true;
}
if(valid29){
if(data13.locale !== undefined){
let data54 = data13.locale;
const _errs146 = errors;
if(errors === _errs146){
if(typeof data54 === "string"){
if(func2(data54) > 35){
const err121 = {instancePath:instancePath+"/navigation/locale",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"};
if(vErrors === null){
vErrors = [err121];
}
else {
vErrors.push(err121);
}
errors++;
}
else {
if(!pattern4.test(data54)){
const err122 = {instancePath:instancePath+"/navigation/locale",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""};
if(vErrors === null){
vErrors = [err122];
}
else {
vErrors.push(err122);
}
errors++;
}
}
}
else {
const err123 = {instancePath:instancePath+"/navigation/locale",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err123];
}
else {
vErrors.push(err123);
}
errors++;
}
}
var valid29 = _errs146 === errors;
}
else {
var valid29 = true;
}
if(valid29){
if(data13.items !== undefined){
let data55 = data13.items;
const _errs148 = errors;
if(errors === _errs148){
if(Array.isArray(data55)){
if(data55.length > 8){
const err124 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"};
if(vErrors === null){
vErrors = [err124];
}
else {
vErrors.push(err124);
}
errors++;
}
else {
var valid30 = true;
const len8 = data55.length;
for(let i8=0; i8<len8; i8++){
let data56 = data55[i8];
const _errs150 = errors;
if(errors === _errs150){
if(data56 && typeof data56 == "object" && !Array.isArray(data56)){
let missing17;
if(((data56.pageKey === undefined) && (missing17 = "pageKey")) || ((data56.href === undefined) && (missing17 = "href"))){
const err125 = {instancePath:instancePath+"/navigation/items/" + i8,schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/required",keyword:"required",params:{missingProperty: missing17},message:"must have required property '"+missing17+"'"};
if(vErrors === null){
vErrors = [err125];
}
else {
vErrors.push(err125);
}
errors++;
}
else {
const _errs152 = errors;
for(const key10 in data56){
if(!(((key10 === "pageKey") || (key10 === "href")) || (key10 === "name"))){
const err126 = {instancePath:instancePath+"/navigation/items/" + i8,schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key10},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err126];
}
else {
vErrors.push(err126);
}
errors++;
break;
}
}
if(_errs152 === errors){
if(data56.pageKey !== undefined){
let data57 = data56.pageKey;
const _errs153 = errors;
if(typeof data57 !== "string"){
const err127 = {instancePath:instancePath+"/navigation/items/" + i8+"/pageKey",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/pageKey/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err127];
}
else {
vErrors.push(err127);
}
errors++;
}
if(!((((((((data57 === "galerist") || (data57 === "news")) || (data57 === "artworks")) || (data57 === "exhibitions")) || (data57 === "publications")) || (data57 === "expertise")) || (data57 === "contact")) || (data57 === "masterpieces"))){
const err128 = {instancePath:instancePath+"/navigation/items/" + i8+"/pageKey",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/pageKey/enum",keyword:"enum",params:{allowedValues: schema101.properties.items.items.properties.pageKey.enum},message:"must be equal to one of the allowed values"};
if(vErrors === null){
vErrors = [err128];
}
else {
vErrors.push(err128);
}
errors++;
}
var valid31 = _errs153 === errors;
}
else {
var valid31 = true;
}
if(valid31){
if(data56.href !== undefined){
let data58 = data56.href;
const _errs155 = errors;
if(errors === _errs155){
if(typeof data58 === "string"){
if(func2(data58) > 2048){
const err129 = {instancePath:instancePath+"/navigation/items/" + i8+"/href",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err129];
}
else {
vErrors.push(err129);
}
errors++;
}
else {
if(func2(data58) < 1){
const err130 = {instancePath:instancePath+"/navigation/items/" + i8+"/href",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/href/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err130];
}
else {
vErrors.push(err130);
}
errors++;
}
}
}
else {
const err131 = {instancePath:instancePath+"/navigation/items/" + i8+"/href",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err131];
}
else {
vErrors.push(err131);
}
errors++;
}
}
var valid31 = _errs155 === errors;
}
else {
var valid31 = true;
}
if(valid31){
if(data56.name !== undefined){
let data59 = data56.name;
const _errs157 = errors;
if(errors === _errs157){
if(typeof data59 === "string"){
if(func2(data59) > 240){
const err132 = {instancePath:instancePath+"/navigation/items/" + i8+"/name",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/name/maxLength",keyword:"maxLength",params:{limit: 240},message:"must NOT have more than 240 characters"};
if(vErrors === null){
vErrors = [err132];
}
else {
vErrors.push(err132);
}
errors++;
}
else {
if(func2(data59) < 1){
const err133 = {instancePath:instancePath+"/navigation/items/" + i8+"/name",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/name/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"};
if(vErrors === null){
vErrors = [err133];
}
else {
vErrors.push(err133);
}
errors++;
}
}
}
else {
const err134 = {instancePath:instancePath+"/navigation/items/" + i8+"/name",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/properties/name/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err134];
}
else {
vErrors.push(err134);
}
errors++;
}
}
var valid31 = _errs157 === errors;
}
else {
var valid31 = true;
}
}
}
}
}
}
else {
const err135 = {instancePath:instancePath+"/navigation/items/" + i8,schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err135];
}
else {
vErrors.push(err135);
}
errors++;
}
}
var valid30 = _errs150 === errors;
if(!valid30){
break;
}
}
}
}
else {
const err136 = {instancePath:instancePath+"/navigation/items",schemaPath:"#/$defs/NavigationModulesPublicProjection/properties/items/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err136];
}
else {
vErrors.push(err136);
}
errors++;
}
}
var valid29 = _errs148 === errors;
}
else {
var valid29 = true;
}
}
}
}
}
}
}
}
}
else {
const err137 = {instancePath:instancePath+"/navigation",schemaPath:"#/$defs/NavigationModulesPublicProjection/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err137];
}
else {
vErrors.push(err137);
}
errors++;
}
}
var _valid0 = _errs136 === errors;
if(_valid0 && valid1){
valid1 = false;
passing0 = [passing0, 1];
}
else {
if(_valid0){
valid1 = true;
passing0 = 1;
if(props1 !== true){
props1 = true;
}
}
}
if(!valid1){
const err138 = {instancePath:instancePath+"/navigation",schemaPath:"#/properties/navigation/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err138];
}
else {
vErrors.push(err138);
}
errors++;
validate21.errors = vErrors;
return false;
}
else {
errors = _errs24;
if(vErrors !== null){
if(_errs24){
vErrors.length = _errs24;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs23 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.team !== undefined){
const _errs159 = errors;
if(!(validate103(data.team, {instancePath:instancePath+"/team",parentData:data,parentDataProperty:"team",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate103.errors : vErrors.concat(validate103.errors);
errors = vErrors.length;
}
var valid0 = _errs159 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.instagram !== undefined){
const _errs160 = errors;
if(!(validate105(data.instagram, {instancePath:instancePath+"/instagram",parentData:data,parentDataProperty:"instagram",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate105.errors : vErrors.concat(validate105.errors);
errors = vErrors.length;
}
var valid0 = _errs160 === errors;
}
else {
var valid0 = true;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
else {
validate21.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate21.errors = vErrors;
return errors === 0;
}
validate21.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate20(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate20.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(!(validate21(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
errors = vErrors.length;
}
validate20.errors = vErrors;
return errors === 0;
}
validate20.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};
