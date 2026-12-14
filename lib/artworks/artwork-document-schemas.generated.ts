/* eslint-disable -- Ajv standalone validator output. */
// @ts-nocheck
// Generated from feature048 contracts and effective public schemas. Do not edit.
import * as dependency0Module from "ajv/dist/runtime/ucs2length.js";
const dependency0 = typeof dependency0Module.default === 'function' ? dependency0Module : dependency0Module.default;
import * as dependency1 from "ajv-formats/dist/formats.js";
export const ARTWORK_DOCUMENT_RESPONSE_MAX=12582912;
export const ARTWORK_DOCUMENT_EXPERIENCE_MAX=10485760;
export const ARTWORK_DOCUMENT_CONTEXT_MAX=1048576;
export const ARTWORK_DOCUMENT_WORK_MAX=2097152;
export const ARTWORK_DOCUMENT_LOADER_MAX=81920;
export const ARTWORK_DOCUMENT_HEADERS=["x-artwork-document-contract","x-site-language-contract","x-artwork-address-contract","x-page-seo-contract","x-presentation-animated-webp","x-artwork-sale-availability"] as const;
export const ARTWORK_DOCUMENT_ALLOWED_HEADERS=["x-artwork-document-contract","x-site-language-contract","x-artwork-address-contract","x-page-seo-contract","x-presentation-animated-webp","x-artwork-sale-availability","x-site-language-revision","x-artwork-document-budget-ms","x-artwork-document-trace-id"] as const;
"use strict";
export const validateArtworkDocumentShape = validate20;
const schema31 = {"$ref":"#/$defs/ArtworkDocumentBody","$defs":{"ArtworkDocumentRuntimeContent":{"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"contentRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"policy":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L86b16b620b19895d98662d9d"},"messages":{"type":"object","maxProperties":5000,"additionalProperties":{"type":"string","maxLength":20000}},"logo":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"whiteLogo":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"legalPage":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L8c56f85cd5762622f3610933"},{"type":"null"}]},"selectedCatalogueId":{"type":"string","minLength":1,"maxLength":160}},"required":["contractVersion","contentRevision","locale","policy","messages","logo","whiteLogo","legalPage","selectedCatalogueId"],"description":"Runtime profile only. No new properties or message keys are injected into the legacy SiteContentPublic contract.","$defs":{"L1c70fdf6ece3d8c2a9b37403":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"byteSize":{"type":"integer","minimum":1},"mimeType":{"type":"string","enum":["image/webp"]}},"required":["id","width","height","byteSize","mimeType"]},"L224f209b9c4018c1dcfdb81e":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","content"]},"L86b16b620b19895d98662d9d":{"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"siteId":{"type":"string","format":"uuid"},"mode":{"type":"string","enum":["bootstrap","managed"]},"publicRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"defaultLocale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"locales":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083"},"maxItems":8,"minItems":1},"retiredCodes":{"type":"array","items":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"issuedAt":{"type":"string","format":"date-time"},"validUntil":{"type":"string","format":"date-time"}},"required":["contractVersion","siteId","mode","publicRevision","defaultLocale","locales","retiredCodes","catalogueId","issuedAt","validUntil"]},"L8c56f85cd5762622f3610933":{"type":"object","additionalProperties":false,"properties":{"title":{"type":"string","minLength":1,"maxLength":160},"body":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L224f209b9c4018c1dcfdb81e"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"required":["title","body","locale"]},"La091aba45f3b19a703a51a0b":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]},"Lc3b184bffa7e5fdc29c6e6c5":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"Lc930bf0efb5201b3fc169083":{"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"intlLocale":{"type":"string","maxLength":35},"label":{"type":"string","minLength":1,"maxLength":80},"direction":{"type":"string","enum":["ltr"]}},"required":["code","intlLocale","label","direction"]}}},"ArtworkDocumentGalleryExperience":{"type":"object","additionalProperties":false,"required":["scope","artwork","locale","description","descriptionLocale","presentationReleaseId","catalogRevision","artworkAddresses"],"properties":{"scope":{"type":"string","const":"public"},"artwork":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryArtwork"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"description":{"type":["string","null"],"maxLength":5000},"descriptionLocale":{"anyOf":[{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},{"type":"null"}]},"presentationReleaseId":{"type":["string","null"],"format":"uuid"},"catalogRevision":{"type":"integer","minimum":0},"heroFocus":{"oneOf":[{"type":"null"},{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection"}]},"importedDescription":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichText"},{"type":"null"}]},"importedDescriptionLocale":{"anyOf":[{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},{"type":"null"}]},"importedProvenance":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichText"},{"type":"null"}]},"importedProvenanceLocale":{"anyOf":[{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},{"type":"null"}]},"availableForSale":{"type":["boolean","null"],"description":"Only returned when X-Artwork-Sale-Availability: 1 is requested. True only for Artlogic stock/consignment (status 1/2) with availability 1. Null means unknown or not synchronized by a compatible worker. Missing on older APIs; hide the availability indicator unless exactly true."},"artworkAddresses":{"$ref":"#/$defs/ArtworkDocumentAddressSet"}},"$defs":{"GalleryArtwork":{"type":"object","additionalProperties":false,"required":["id","title","artist","year","medium","dimensions","media","slug"],"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":["string","null"]},"artist":{"type":["string","null"]},"year":{"type":["string","null"]},"medium":{"type":["string","null"]},"dimensions":{"type":["string","null"]},"media":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia"}},"slug":{"type":"string","minLength":34,"maxLength":113,"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}},"example":{"id":"11111111-1111-4111-8111-111111111111","title":"Étude 01","artist":"Artiste de démonstration","year":"2026","medium":"Encre sur papier","dimensions":"30 × 40 cm","media":[{"id":"22222222-2222-4222-8222-222222222222","alt":"Étude abstraite de démonstration","width":800,"height":600,"path":"/v1/public/media/22222222-2222-4222-8222-222222222222"}],"slug":"etude-01-11111111111141118111111111111111"},"description":"New gallery projection; legacy PublicArtwork remains unchanged. Slug is assigned once, independent of the UUID identity."},"PublicMedia":{"type":"object","additionalProperties":false,"required":["id","alt","width","height","path"],"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":["string","null"]},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"path":{"type":"string","pattern":"^/v1/public/media/"}}},"GalleryFocusSelection":{"type":"object","additionalProperties":false,"required":["mediaId","x","y"],"properties":{"mediaId":{"type":"string","format":"uuid"},"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}}},"EditorialRichText":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type","content"]},"EditorialRichNode":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"EditorialRichMark":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]}}},"ArtworkDocumentEssentialPresentation":{"type":"object","additionalProperties":false,"properties":{"releaseId":{"type":"string","format":"uuid"},"schemaVersion":{"const":1},"profileId":{"type":"string","maxLength":64},"manifestFingerprint":{"type":"string","pattern":"^[0-9a-f]{64}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"pageKey":{"const":"artworkDetail"},"theme":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTheme"},"fontFiles":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationPublicAsset"},"maxItems":216},"sections":{"type":"array","minItems":1,"maxItems":1,"items":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection"}},"metaDescription":{"type":"string","minLength":1,"maxLength":320},"loader":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationPublicAsset"},{"type":"null"}],"description":"Only returned when X-Presentation-Animated-Webp: 1 is requested. The historical response is preserved otherwise."},"metaTitle":{"type":"string","minLength":1,"maxLength":160}},"required":["releaseId","schemaVersion","profileId","manifestFingerprint","locale","pageKey","theme","fontFiles","sections"],"$defs":{"PresentationTheme":{"type":"object","additionalProperties":false,"properties":{"colors":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors"},"typography":{"type":"object","additionalProperties":false,"properties":{"h1":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"h2":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"h3":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"body":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"caption":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"navigation":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"button":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"}},"required":["h1","h2","h3","body","caption","navigation","button"]},"fonts":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily"},"maxItems":12},"loaderImageId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["colors","typography","fonts"]},"PresentationColors":{"type":"object","additionalProperties":false,"properties":{"background":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"surface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"text":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"disabledText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"accent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onAccent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"link":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"linkHover":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"border":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"focus":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"selection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSelection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"error":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onError":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"success":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSuccess":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"warning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onWarning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"}},"required":["background","surface","mutedSurface","inverseSurface","text","mutedText","inverseText","disabledText","accent","onAccent","link","linkHover","border","focus","selection","onSelection","error","onError","success","onSuccess","warning","onWarning"]},"PresentationTypographyRole":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","pattern":"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]},"minSizeRem":{"type":"number","minimum":0.625,"maximum":6},"maxSizeRem":{"type":"number","minimum":0.625,"maximum":6},"lineHeight":{"type":"number","minimum":1,"maximum":2.5},"letterSpacingEm":{"type":"number","minimum":-0.05,"maximum":0.3}},"required":["familyId","weight","style","minSizeRem","maxSizeRem","lineHeight","letterSpacingEm"]},"PresentationFontFamily":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"faces":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"}},"required":["assetId"]},"maxItems":18}},"required":["id","label","faces"]},"PresentationPublicAsset":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor"},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor"}},"required":["font"]}}]},"PresentationFontDescriptor":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"ResolvedPresentationArtworkDetailsSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkDetails"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard"]},"props":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["id","type","schemaVersion","variant","props"]}}},"ArtworkDocumentAddressSet":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/AddressSet","$defs":{"AddressSet":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"mode":{"const":"active"},"addressRevision":{"type":"string","pattern":"^(0|[1-9][0-9]*)$","maxLength":30},"contextRevision":{"type":"string","pattern":"^[A-Za-z0-9_.:-]{1,160}$"},"items":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/Address"},"minItems":1,"maxItems":1}},"required":["schemaVersion","mode","addressRevision","contextRevision","items"],"description":"Extension top-level artworkAddresses négociée. Liste bornée par la réponse métier et ses limites existantes ; dédupliquée par artworkId. Allocation en lots <=100, jamais un scan global.","allOf":[{"if":{"properties":{"mode":{"const":"active"}}},"then":{"properties":{"items":{"items":{"properties":{"slug":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug"},"alternates":{"items":{"properties":{"slug":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug"}}}}}}}}}},{"if":{"properties":{"mode":{"const":"legacy"}}},"then":{"properties":{"items":{"items":{"allOf":[{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}},{"properties":{"alternates":{"items":{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}}}}}]}}}}}],"examples":[{"schemaVersion":1,"mode":"active","addressRevision":"51","contextRevision":"ctx.17","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan","canonicalPath":"/artworks/masque-dan","alternates":[{"locale":"fr","slug":"masque-dan","path":"/artworks/masque-dan"},{"locale":"en","slug":"dan-mask","path":"/en/artworks/dan-mask"}]}]},{"schemaVersion":1,"mode":"legacy","addressRevision":"50","contextRevision":"ctx.16","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan-11111111111141118111111111111111","canonicalPath":"/artworks/masque-dan-11111111111141118111111111111111","alternates":[{"locale":"en","slug":"masque-dan-11111111111141118111111111111111","path":"/en/artworks/masque-dan-11111111111141118111111111111111"}]}]}]},"Address":{"type":"object","additionalProperties":false,"properties":{"artworkId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"canonicalPath":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048},"alternates":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath"},"maxItems":8}},"required":["artworkId","locale","slug","canonicalPath","alternates"],"description":"Chemins serveur du même UUID, locales publiques seulement. Mode actif : slug <=80 ; forme, locale, identité et chemins vérifiés ensemble par le lecteur."},"LocalizedPath":{"type":"object","additionalProperties":false,"properties":{"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"path":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048}},"required":["locale","slug","path"]},"ShortSlug":{"type":"string","minLength":1,"maxLength":80,"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","not":{"anyOf":[{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},{"pattern":"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"}]},"description":"Format V0 réservé, même non attribué ; UUID propre exclu aussi par validation sémantique."}}},"ArtworkDocumentCatalogue":{"type":"string","minLength":1,"maxLength":160},"ArtworkDocumentBody":{"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"type":"integer","const":1},"scope":{"const":"public"},"siteId":{"type":"string","format":"uuid"},"dataNamespace":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"locale":{"type":"string","minLength":2,"maxLength":35,"pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},"catalogueId":{"$ref":"#/$defs/ArtworkDocumentCatalogue"},"profileId":{"type":"string","minLength":1,"maxLength":64},"manifestFingerprint":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"releaseId":{"type":"string","format":"uuid"},"catalogRevision":{"type":"string","pattern":"^(0|[1-9][0-9]{0,29})$","maxLength":30},"addressRevision":{"type":"string","pattern":"^(0|[1-9][0-9]{0,29})$","maxLength":30},"mode":{"enum":["prepared","fresh","mixed"]},"contextProof":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"artworkProof":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"siteContent":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent"},"experience":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience"},"essentialPresentation":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation"},"loaderPreview":{"anyOf":[{"$ref":"#/$defs/ArtworkLoaderDescriptor"},{"type":"null"}]},"supplemental":{"const":"not_requested"}},"required":["schemaVersion","scope","siteId","dataNamespace","locale","catalogueId","profileId","manifestFingerprint","releaseId","catalogRevision","addressRevision","mode","contextProof","artworkProof","siteContent","experience","essentialPresentation","loaderPreview","supplemental"]},"ArtworkLoaderDescriptor":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"},"version":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"width":{"type":"integer","minimum":1,"maximum":9007199254740991},"height":{"type":"integer","minimum":1,"maximum":9007199254740991},"byteSize":{"type":"integer","minimum":1,"maximum":81920},"path":{"type":"string","pattern":"^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$","maxLength":122}},"required":["assetId","version","width","height","byteSize","path"]}}};
const schema32 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"type":"integer","const":1},"scope":{"const":"public"},"siteId":{"type":"string","format":"uuid"},"dataNamespace":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"locale":{"type":"string","minLength":2,"maxLength":35,"pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},"catalogueId":{"$ref":"#/$defs/ArtworkDocumentCatalogue"},"profileId":{"type":"string","minLength":1,"maxLength":64},"manifestFingerprint":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"releaseId":{"type":"string","format":"uuid"},"catalogRevision":{"type":"string","pattern":"^(0|[1-9][0-9]{0,29})$","maxLength":30},"addressRevision":{"type":"string","pattern":"^(0|[1-9][0-9]{0,29})$","maxLength":30},"mode":{"enum":["prepared","fresh","mixed"]},"contextProof":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"artworkProof":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"siteContent":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent"},"experience":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience"},"essentialPresentation":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation"},"loaderPreview":{"anyOf":[{"$ref":"#/$defs/ArtworkLoaderDescriptor"},{"type":"null"}]},"supplemental":{"const":"not_requested"}},"required":["schemaVersion","scope","siteId","dataNamespace","locale","catalogueId","profileId","manifestFingerprint","releaseId","catalogRevision","addressRevision","mode","contextProof","artworkProof","siteContent","experience","essentialPresentation","loaderPreview","supplemental"]};
const schema33 = {"type":"string","minLength":1,"maxLength":160};
const schema70 = {"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"},"version":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"width":{"type":"integer","minimum":1,"maximum":9007199254740991},"height":{"type":"integer","minimum":1,"maximum":9007199254740991},"byteSize":{"type":"integer","minimum":1,"maximum":81920},"path":{"type":"string","pattern":"^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$","maxLength":122}},"required":["assetId","version","width","height","byteSize","path"]};
const func1 = Object.prototype.hasOwnProperty;
const func2 = dependency0.default;
const formats0 = /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const pattern4 = new RegExp("^[a-f0-9]{64}$", "u");
const pattern5 = new RegExp("^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$", "u");
const pattern7 = new RegExp("^(0|[1-9][0-9]{0,29})$", "u");
const pattern77 = new RegExp("^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$", "u");
const schema34 = {"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"contentRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"policy":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L86b16b620b19895d98662d9d"},"messages":{"type":"object","maxProperties":5000,"additionalProperties":{"type":"string","maxLength":20000}},"logo":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"whiteLogo":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403"},{"type":"null"}]},"legalPage":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L8c56f85cd5762622f3610933"},{"type":"null"}]},"selectedCatalogueId":{"type":"string","minLength":1,"maxLength":160}},"required":["contractVersion","contentRevision","locale","policy","messages","logo","whiteLogo","legalPage","selectedCatalogueId"],"description":"Runtime profile only. No new properties or message keys are injected into the legacy SiteContentPublic contract.","$defs":{"L1c70fdf6ece3d8c2a9b37403":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"byteSize":{"type":"integer","minimum":1},"mimeType":{"type":"string","enum":["image/webp"]}},"required":["id","width","height","byteSize","mimeType"]},"L224f209b9c4018c1dcfdb81e":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","content"]},"L86b16b620b19895d98662d9d":{"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"siteId":{"type":"string","format":"uuid"},"mode":{"type":"string","enum":["bootstrap","managed"]},"publicRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"defaultLocale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"locales":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083"},"maxItems":8,"minItems":1},"retiredCodes":{"type":"array","items":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"issuedAt":{"type":"string","format":"date-time"},"validUntil":{"type":"string","format":"date-time"}},"required":["contractVersion","siteId","mode","publicRevision","defaultLocale","locales","retiredCodes","catalogueId","issuedAt","validUntil"]},"L8c56f85cd5762622f3610933":{"type":"object","additionalProperties":false,"properties":{"title":{"type":"string","minLength":1,"maxLength":160},"body":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L224f209b9c4018c1dcfdb81e"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"required":["title","body","locale"]},"La091aba45f3b19a703a51a0b":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]},"Lc3b184bffa7e5fdc29c6e6c5":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"Lc930bf0efb5201b3fc169083":{"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"intlLocale":{"type":"string","maxLength":35},"label":{"type":"string","minLength":1,"maxLength":80},"direction":{"type":"string","enum":["ltr"]}},"required":["code","intlLocale","label","direction"]}}};
const schema37 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"byteSize":{"type":"integer","minimum":1},"mimeType":{"type":"string","enum":["image/webp"]}},"required":["id","width","height","byteSize","mimeType"]};
const pattern11 = new RegExp("^[1-9][0-9]{0,18}$", "u");
const schema35 = {"type":"object","additionalProperties":false,"properties":{"contractVersion":{"type":"integer","const":1},"siteId":{"type":"string","format":"uuid"},"mode":{"type":"string","enum":["bootstrap","managed"]},"publicRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$"},"defaultLocale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"locales":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083"},"maxItems":8,"minItems":1},"retiredCodes":{"type":"array","items":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"catalogueId":{"type":"string","minLength":1,"maxLength":160},"issuedAt":{"type":"string","format":"date-time"},"validUntil":{"type":"string","format":"date-time"}},"required":["contractVersion","siteId","mode","publicRevision","defaultLocale","locales","retiredCodes","catalogueId","issuedAt","validUntil"]};
const schema36 = {"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"intlLocale":{"type":"string","maxLength":35},"label":{"type":"string","minLength":1,"maxLength":80},"direction":{"type":"string","enum":["ltr"]}},"required":["code","intlLocale","label","direction"]};
const formats6 = dependency1.fullFormats["date-time"];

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
if(((((((((((data.contractVersion === undefined) && (missing0 = "contractVersion")) || ((data.siteId === undefined) && (missing0 = "siteId"))) || ((data.mode === undefined) && (missing0 = "mode"))) || ((data.publicRevision === undefined) && (missing0 = "publicRevision"))) || ((data.defaultLocale === undefined) && (missing0 = "defaultLocale"))) || ((data.locales === undefined) && (missing0 = "locales"))) || ((data.retiredCodes === undefined) && (missing0 = "retiredCodes"))) || ((data.catalogueId === undefined) && (missing0 = "catalogueId"))) || ((data.issuedAt === undefined) && (missing0 = "issuedAt"))) || ((data.validUntil === undefined) && (missing0 = "validUntil"))){
validate23.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema35.properties, key0))){
validate23.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.contractVersion !== undefined){
let data0 = data.contractVersion;
const _errs2 = errors;
if(!(((typeof data0 == "number") && (!(data0 % 1) && !isNaN(data0))) && (isFinite(data0)))){
validate23.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(1 !== data0){
validate23.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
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
validate23.errors = [{instancePath:instancePath+"/siteId",schemaPath:"#/properties/siteId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/siteId",schemaPath:"#/properties/siteId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data2 === "bootstrap") || (data2 === "managed"))){
validate23.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/enum",keyword:"enum",params:{allowedValues: schema35.properties.mode.enum},message:"must be equal to one of the allowed values"}];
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
if(!pattern11.test(data3)){
validate23.errors = [{instancePath:instancePath+"/publicRevision",schemaPath:"#/properties/publicRevision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/publicRevision",schemaPath:"#/properties/publicRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath:instancePath+"/defaultLocale",schemaPath:"#/properties/defaultLocale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data4)){
validate23.errors = [{instancePath:instancePath+"/defaultLocale",schemaPath:"#/properties/defaultLocale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/defaultLocale",schemaPath:"#/properties/defaultLocale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath:instancePath+"/locales",schemaPath:"#/properties/locales/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"}];
return false;
}
else {
if(data5.length < 1){
validate23.errors = [{instancePath:instancePath+"/locales",schemaPath:"#/properties/locales/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"}];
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
validate23.errors = [{instancePath:instancePath+"/locales/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs17 = errors;
for(const key1 in data6){
if(!((((key1 === "code") || (key1 === "intlLocale")) || (key1 === "label")) || (key1 === "direction"))){
validate23.errors = [{instancePath:instancePath+"/locales/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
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
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/code",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/code/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data7)){
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/code",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/code/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/code",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/code/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/intlLocale",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/intlLocale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/intlLocale",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/intlLocale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/label",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/label/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(func2(data9) < 1){
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/label",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/label/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/label",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/label/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/direction",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/direction/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(data10 === "ltr")){
validate23.errors = [{instancePath:instancePath+"/locales/" + i0+"/direction",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/properties/direction/enum",keyword:"enum",params:{allowedValues: schema36.properties.direction.enum},message:"must be equal to one of the allowed values"}];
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
validate23.errors = [{instancePath:instancePath+"/locales/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc930bf0efb5201b3fc169083/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate23.errors = [{instancePath:instancePath+"/locales",schemaPath:"#/properties/locales/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate23.errors = [{instancePath:instancePath+"/retiredCodes/" + i1,schemaPath:"#/properties/retiredCodes/items/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data12)){
validate23.errors = [{instancePath:instancePath+"/retiredCodes/" + i1,schemaPath:"#/properties/retiredCodes/items/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/retiredCodes/" + i1,schemaPath:"#/properties/retiredCodes/items/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath:instancePath+"/retiredCodes",schemaPath:"#/properties/retiredCodes/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate23.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data13) < 1){
validate23.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate23.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/properties/catalogueId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!(formats6.validate(data14))){
validate23.errors = [{instancePath:instancePath+"/issuedAt",schemaPath:"#/properties/issuedAt/format",keyword:"format",params:{format: "date-time"},message:"must match format \""+"date-time"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/issuedAt",schemaPath:"#/properties/issuedAt/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!(formats6.validate(data15))){
validate23.errors = [{instancePath:instancePath+"/validUntil",schemaPath:"#/properties/validUntil/format",keyword:"format",params:{format: "date-time"},message:"must match format \""+"date-time"+"\""}];
return false;
}
}
else {
validate23.errors = [{instancePath:instancePath+"/validUntil",schemaPath:"#/properties/validUntil/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate23.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate23.errors = vErrors;
return errors === 0;
}
validate23.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema39 = {"type":"object","additionalProperties":false,"properties":{"title":{"type":"string","minLength":1,"maxLength":160},"body":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/L224f209b9c4018c1dcfdb81e"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35}},"required":["title","body","locale"]};
const schema40 = {"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","content"]};
const schema41 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentRuntimeContent/$defs/Lc3b184bffa7e5fdc29c6e6c5"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]};
const schema42 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]};
const pattern17 = new RegExp("^(?:https://|/(?!/)|#|mailto:|tel:)", "u");
const wrapper0 = {validate: validate27};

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
const err7 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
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
const err8 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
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
const err9 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/properties/type/enum",keyword:"enum",params:{allowedValues: schema42.oneOf[0].properties.type.enum},message:"must be equal to one of the allowed values"};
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
const err10 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
const err11 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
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
const err12 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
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
const err13 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/type/const",keyword:"const",params:{allowedValue: "link"},message:"must be equal to constant"};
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
const err14 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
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
const err15 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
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
const err16 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
else {
if(!pattern17.test(data7)){
const err17 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/properties/href/pattern",keyword:"pattern",params:{pattern: "^(?:https://|/(?!/)|#|mailto:|tel:)"},message:"must match pattern \""+"^(?:https://|/(?!/)|#|mailto:|tel:)"+"\""};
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
const err18 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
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
const err19 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/properties/attrs/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
const err20 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
const err21 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/La091aba45f3b19a703a51a0b/oneOf",keyword:"oneOf",params:{passingSchemas: passing1},message:"must match exactly one schema in oneOf"};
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
const err29 = {instancePath:instancePath+"/attrs/level",schemaPath:"#/oneOf/1/properties/attrs/properties/level/enum",keyword:"enum",params:{allowedValues: schema41.oneOf[1].properties.attrs.properties.level.enum},message:"must be equal to one of the allowed values"};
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
const err36 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/2/properties/type/enum",keyword:"enum",params:{allowedValues: schema41.oneOf[2].properties.type.enum},message:"must be equal to one of the allowed values"};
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
evaluated0.props = props1;
return errors === 0;
}
validate27.evaluated = {"dynamicProps":true,"dynamicItems":false};


function validate26(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate26.evaluated;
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
validate26.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((key0 === "type") || (key0 === "content"))){
validate26.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.type !== undefined){
const _errs2 = errors;
if("doc" !== data.type){
validate26.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "doc"},message:"must be equal to constant"}];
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
validate26.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data1.length;
for(let i0=0; i0<len0; i0++){
const _errs5 = errors;
if(!(validate27(data1[i0], {instancePath:instancePath+"/content/" + i0,parentData:data1,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate27.errors : vErrors.concat(validate27.errors);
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
validate26.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate26.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate26.errors = vErrors;
return errors === 0;
}
validate26.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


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
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((data.title === undefined) && (missing0 = "title")) || ((data.body === undefined) && (missing0 = "body"))) || ((data.locale === undefined) && (missing0 = "locale"))){
validate25.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((key0 === "title") || (key0 === "body")) || (key0 === "locale"))){
validate25.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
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
validate25.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data0) < 1){
validate25.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!(validate26(data.body, {instancePath:instancePath+"/body",parentData:data,parentDataProperty:"body",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate26.errors : vErrors.concat(validate26.errors);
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
validate25.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data2)){
validate25.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate25.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate25.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate25.errors = vErrors;
return errors === 0;
}
validate25.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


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
if((((((((((data.contractVersion === undefined) && (missing0 = "contractVersion")) || ((data.contentRevision === undefined) && (missing0 = "contentRevision"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.policy === undefined) && (missing0 = "policy"))) || ((data.messages === undefined) && (missing0 = "messages"))) || ((data.logo === undefined) && (missing0 = "logo"))) || ((data.whiteLogo === undefined) && (missing0 = "whiteLogo"))) || ((data.legalPage === undefined) && (missing0 = "legalPage"))) || ((data.selectedCatalogueId === undefined) && (missing0 = "selectedCatalogueId"))){
validate22.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema34.properties, key0))){
validate22.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.contractVersion !== undefined){
let data0 = data.contractVersion;
const _errs2 = errors;
if(!(((typeof data0 == "number") && (!(data0 % 1) && !isNaN(data0))) && (isFinite(data0)))){
validate22.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(1 !== data0){
validate22.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/properties/contractVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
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
if(!pattern11.test(data1)){
validate22.errors = [{instancePath:instancePath+"/contentRevision",schemaPath:"#/properties/contentRevision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/contentRevision",schemaPath:"#/properties/contentRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate22.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data2)){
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
var valid0 = _errs6 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.policy !== undefined){
const _errs8 = errors;
if(!(validate23(data.policy, {instancePath:instancePath+"/policy",parentData:data,parentDataProperty:"policy",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate23.errors : vErrors.concat(validate23.errors);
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
validate22.errors = [{instancePath:instancePath+"/messages",schemaPath:"#/properties/messages/maxProperties",keyword:"maxProperties",params:{limit: 5000},message:"must NOT have more than 5000 properties"}];
return false;
}
else {
for(const key1 in data4){
let data5 = data4[key1];
const _errs12 = errors;
if(errors === _errs12){
if(typeof data5 === "string"){
if(func2(data5) > 20000){
validate22.errors = [{instancePath:instancePath+"/messages/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/properties/messages/additionalProperties/maxLength",keyword:"maxLength",params:{limit: 20000},message:"must NOT have more than 20000 characters"}];
return false;
}
}
else {
validate22.errors = [{instancePath:instancePath+"/messages/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"),schemaPath:"#/properties/messages/additionalProperties/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate22.errors = [{instancePath:instancePath+"/messages",schemaPath:"#/properties/messages/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
const err0 = {instancePath:instancePath+"/logo",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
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
const err1 = {instancePath:instancePath+"/logo",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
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
const err2 = {instancePath:instancePath+"/logo/id",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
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
const err3 = {instancePath:instancePath+"/logo/id",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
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
const err4 = {instancePath:instancePath+"/logo/width",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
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
const err5 = {instancePath:instancePath+"/logo/width",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
const err6 = {instancePath:instancePath+"/logo/height",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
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
const err7 = {instancePath:instancePath+"/logo/height",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
const err8 = {instancePath:instancePath+"/logo/byteSize",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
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
const err9 = {instancePath:instancePath+"/logo/byteSize",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
const err10 = {instancePath:instancePath+"/logo/mimeType",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
if(!(data11 === "image/webp")){
const err11 = {instancePath:instancePath+"/logo/mimeType",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/enum",keyword:"enum",params:{allowedValues: schema37.properties.mimeType.enum},message:"must be equal to one of the allowed values"};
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
const err12 = {instancePath:instancePath+"/logo",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
validate22.errors = vErrors;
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
const err15 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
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
const err16 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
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
const err17 = {instancePath:instancePath+"/whiteLogo/id",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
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
const err18 = {instancePath:instancePath+"/whiteLogo/id",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"};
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
const err19 = {instancePath:instancePath+"/whiteLogo/width",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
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
const err20 = {instancePath:instancePath+"/whiteLogo/width",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
const err21 = {instancePath:instancePath+"/whiteLogo/height",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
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
const err22 = {instancePath:instancePath+"/whiteLogo/height",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
const err23 = {instancePath:instancePath+"/whiteLogo/byteSize",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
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
const err24 = {instancePath:instancePath+"/whiteLogo/byteSize",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
const err25 = {instancePath:instancePath+"/whiteLogo/mimeType",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
if(!(data17 === "image/webp")){
const err26 = {instancePath:instancePath+"/whiteLogo/mimeType",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/properties/mimeType/enum",keyword:"enum",params:{allowedValues: schema37.properties.mimeType.enum},message:"must be equal to one of the allowed values"};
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
const err27 = {instancePath:instancePath+"/whiteLogo",schemaPath:"#/$defs/ArtworkDocumentRuntimeContent/$defs/L1c70fdf6ece3d8c2a9b37403/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
validate22.errors = vErrors;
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
if(!(validate25(data18, {instancePath:instancePath+"/legalPage",parentData:data,parentDataProperty:"legalPage",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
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
validate22.errors = vErrors;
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
validate22.errors = [{instancePath:instancePath+"/selectedCatalogueId",schemaPath:"#/properties/selectedCatalogueId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data19) < 1){
validate22.errors = [{instancePath:instancePath+"/selectedCatalogueId",schemaPath:"#/properties/selectedCatalogueId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate22.errors = [{instancePath:instancePath+"/selectedCatalogueId",schemaPath:"#/properties/selectedCatalogueId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate22.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate22.errors = vErrors;
return errors === 0;
}
validate22.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema43 = {"type":"object","additionalProperties":false,"required":["scope","artwork","locale","description","descriptionLocale","presentationReleaseId","catalogRevision","artworkAddresses"],"properties":{"scope":{"type":"string","const":"public"},"artwork":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryArtwork"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"description":{"type":["string","null"],"maxLength":5000},"descriptionLocale":{"anyOf":[{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},{"type":"null"}]},"presentationReleaseId":{"type":["string","null"],"format":"uuid"},"catalogRevision":{"type":"integer","minimum":0},"heroFocus":{"oneOf":[{"type":"null"},{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection"}]},"importedDescription":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichText"},{"type":"null"}]},"importedDescriptionLocale":{"anyOf":[{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},{"type":"null"}]},"importedProvenance":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichText"},{"type":"null"}]},"importedProvenanceLocale":{"anyOf":[{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},{"type":"null"}]},"availableForSale":{"type":["boolean","null"],"description":"Only returned when X-Artwork-Sale-Availability: 1 is requested. True only for Artlogic stock/consignment (status 1/2) with availability 1. Null means unknown or not synchronized by a compatible worker. Missing on older APIs; hide the availability indicator unless exactly true."},"artworkAddresses":{"$ref":"#/$defs/ArtworkDocumentAddressSet"}},"$defs":{"GalleryArtwork":{"type":"object","additionalProperties":false,"required":["id","title","artist","year","medium","dimensions","media","slug"],"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":["string","null"]},"artist":{"type":["string","null"]},"year":{"type":["string","null"]},"medium":{"type":["string","null"]},"dimensions":{"type":["string","null"]},"media":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia"}},"slug":{"type":"string","minLength":34,"maxLength":113,"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}},"example":{"id":"11111111-1111-4111-8111-111111111111","title":"Étude 01","artist":"Artiste de démonstration","year":"2026","medium":"Encre sur papier","dimensions":"30 × 40 cm","media":[{"id":"22222222-2222-4222-8222-222222222222","alt":"Étude abstraite de démonstration","width":800,"height":600,"path":"/v1/public/media/22222222-2222-4222-8222-222222222222"}],"slug":"etude-01-11111111111141118111111111111111"},"description":"New gallery projection; legacy PublicArtwork remains unchanged. Slug is assigned once, independent of the UUID identity."},"PublicMedia":{"type":"object","additionalProperties":false,"required":["id","alt","width","height","path"],"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":["string","null"]},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"path":{"type":"string","pattern":"^/v1/public/media/"}}},"GalleryFocusSelection":{"type":"object","additionalProperties":false,"required":["mediaId","x","y"],"properties":{"mediaId":{"type":"string","format":"uuid"},"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}}},"EditorialRichText":{"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type","content"]},"EditorialRichNode":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]},"EditorialRichMark":{"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]}}};
const schema46 = {"type":"object","additionalProperties":false,"required":["mediaId","x","y"],"properties":{"mediaId":{"type":"string","format":"uuid"},"x":{"type":"number","minimum":0,"maximum":1},"y":{"type":"number","minimum":0,"maximum":1}}};
const schema44 = {"type":"object","additionalProperties":false,"required":["id","title","artist","year","medium","dimensions","media","slug"],"properties":{"id":{"type":"string","format":"uuid"},"title":{"type":["string","null"]},"artist":{"type":["string","null"]},"year":{"type":["string","null"]},"medium":{"type":["string","null"]},"dimensions":{"type":["string","null"]},"media":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia"}},"slug":{"type":"string","minLength":34,"maxLength":113,"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}},"example":{"id":"11111111-1111-4111-8111-111111111111","title":"Étude 01","artist":"Artiste de démonstration","year":"2026","medium":"Encre sur papier","dimensions":"30 × 40 cm","media":[{"id":"22222222-2222-4222-8222-222222222222","alt":"Étude abstraite de démonstration","width":800,"height":600,"path":"/v1/public/media/22222222-2222-4222-8222-222222222222"}],"slug":"etude-01-11111111111141118111111111111111"},"description":"New gallery projection; legacy PublicArtwork remains unchanged. Slug is assigned once, independent of the UUID identity."};
const schema45 = {"type":"object","additionalProperties":false,"required":["id","alt","width","height","path"],"properties":{"id":{"type":"string","format":"uuid"},"alt":{"type":["string","null"]},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"path":{"type":"string","pattern":"^/v1/public/media/"}}};
const pattern19 = new RegExp("^/v1/public/media/", "u");
const pattern20 = new RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$", "u");

function validate33(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate33.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((((data.id === undefined) && (missing0 = "id")) || ((data.title === undefined) && (missing0 = "title"))) || ((data.artist === undefined) && (missing0 = "artist"))) || ((data.year === undefined) && (missing0 = "year"))) || ((data.medium === undefined) && (missing0 = "medium"))) || ((data.dimensions === undefined) && (missing0 = "dimensions"))) || ((data.media === undefined) && (missing0 = "media"))) || ((data.slug === undefined) && (missing0 = "slug"))){
validate33.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs2 = errors;
for(const key0 in data){
if(!((((((((key0 === "id") || (key0 === "title")) || (key0 === "artist")) || (key0 === "year")) || (key0 === "medium")) || (key0 === "dimensions")) || (key0 === "media")) || (key0 === "slug"))){
validate33.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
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
validate33.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate33.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate33.errors = [{instancePath:instancePath+"/title",schemaPath:"#/properties/title/type",keyword:"type",params:{type: schema44.properties.title.type},message:"must be string,null"}];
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
validate33.errors = [{instancePath:instancePath+"/artist",schemaPath:"#/properties/artist/type",keyword:"type",params:{type: schema44.properties.artist.type},message:"must be string,null"}];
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
validate33.errors = [{instancePath:instancePath+"/year",schemaPath:"#/properties/year/type",keyword:"type",params:{type: schema44.properties.year.type},message:"must be string,null"}];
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
validate33.errors = [{instancePath:instancePath+"/medium",schemaPath:"#/properties/medium/type",keyword:"type",params:{type: schema44.properties.medium.type},message:"must be string,null"}];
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
validate33.errors = [{instancePath:instancePath+"/dimensions",schemaPath:"#/properties/dimensions/type",keyword:"type",params:{type: schema44.properties.dimensions.type},message:"must be string,null"}];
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
validate33.errors = [{instancePath:instancePath+"/media/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs20 = errors;
for(const key1 in data7){
if(!(((((key1 === "id") || (key1 === "alt")) || (key1 === "width")) || (key1 === "height")) || (key1 === "path"))){
validate33.errors = [{instancePath:instancePath+"/media/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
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
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/id",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/id",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/alt",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/alt/type",keyword:"type",params:{type: schema45.properties.alt.type},message:"must be string,null"}];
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
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/width",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs25){
if((typeof data10 == "number") && (isFinite(data10))){
if(data10 < 1 || isNaN(data10)){
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/width",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/height",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs27){
if((typeof data11 == "number") && (isFinite(data11))){
if(data11 < 1 || isNaN(data11)){
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/height",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
if(!pattern19.test(data12)){
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/path",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/public/media/"},message:"must match pattern \""+"^/v1/public/media/"+"\""}];
return false;
}
}
else {
validate33.errors = [{instancePath:instancePath+"/media/" + i0+"/path",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate33.errors = [{instancePath:instancePath+"/media/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/PublicMedia/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate33.errors = [{instancePath:instancePath+"/media",schemaPath:"#/properties/media/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs15 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.slug !== undefined){
let data13 = data.slug;
const _errs31 = errors;
if(errors === _errs31){
if(typeof data13 === "string"){
if(func2(data13) > 113){
validate33.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/maxLength",keyword:"maxLength",params:{limit: 113},message:"must NOT have more than 113 characters"}];
return false;
}
else {
if(func2(data13) < 34){
validate33.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/minLength",keyword:"minLength",params:{limit: 34},message:"must NOT have fewer than 34 characters"}];
return false;
}
else {
if(!pattern20.test(data13)){
validate33.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"+"\""}];
return false;
}
}
}
}
else {
validate33.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs31 === errors;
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
else {
validate33.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate33.errors = vErrors;
return errors === 0;
}
validate33.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema47 = {"type":"object","additionalProperties":false,"properties":{"type":{"const":"doc"},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type","content"]};
const schema48 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"const":"text"},"text":{"type":"string","minLength":1,"maxLength":131072},"marks":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark"},"maxItems":3}},"required":["type","text"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"heading"},"attrs":{"type":"object","additionalProperties":false,"properties":{"level":{"enum":[2,3]}},"required":["level"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type","attrs"]},{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["paragraph","bulletList","orderedList","listItem","blockquote"]},"content":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichNode"},"maxItems":10000}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"hardBreak"}},"required":["type"]}]};
const schema49 = {"oneOf":[{"type":"object","additionalProperties":false,"properties":{"type":{"enum":["bold","italic"]}},"required":["type"]},{"type":"object","additionalProperties":false,"properties":{"type":{"const":"link"},"attrs":{"type":"object","additionalProperties":false,"properties":{"href":{"type":"string","maxLength":2048,"pattern":"^(?:https://|/(?!/)|#|mailto:|tel:)"}},"required":["href"]}},"required":["type","attrs"]}]};
const wrapper2 = {validate: validate36};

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
const err7 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/0/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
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
const err8 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/0/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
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
const err9 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/0/properties/type/enum",keyword:"enum",params:{allowedValues: schema49.oneOf[0].properties.type.enum},message:"must be equal to one of the allowed values"};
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
const err10 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/0/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
const err11 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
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
const err12 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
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
const err13 = {instancePath:instancePath+"/marks/" + i0+"/type",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/properties/type/const",keyword:"const",params:{allowedValue: "link"},message:"must be equal to constant"};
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
const err14 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/properties/attrs/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"};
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
const err15 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/properties/attrs/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"};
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
const err16 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/properties/attrs/properties/href/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
else {
if(!pattern17.test(data7)){
const err17 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/properties/attrs/properties/href/pattern",keyword:"pattern",params:{pattern: "^(?:https://|/(?!/)|#|mailto:|tel:)"},message:"must match pattern \""+"^(?:https://|/(?!/)|#|mailto:|tel:)"+"\""};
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
const err18 = {instancePath:instancePath+"/marks/" + i0+"/attrs/href",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/properties/attrs/properties/href/type",keyword:"type",params:{type: "string"},message:"must be string"};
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
const err19 = {instancePath:instancePath+"/marks/" + i0+"/attrs",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/properties/attrs/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
const err20 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf/1/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
const err21 = {instancePath:instancePath+"/marks/" + i0,schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/EditorialRichMark/oneOf",keyword:"oneOf",params:{passingSchemas: passing1},message:"must match exactly one schema in oneOf"};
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
const err29 = {instancePath:instancePath+"/attrs/level",schemaPath:"#/oneOf/1/properties/attrs/properties/level/enum",keyword:"enum",params:{allowedValues: schema48.oneOf[1].properties.attrs.properties.level.enum},message:"must be equal to one of the allowed values"};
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
const err36 = {instancePath:instancePath+"/type",schemaPath:"#/oneOf/2/properties/type/enum",keyword:"enum",params:{allowedValues: schema48.oneOf[2].properties.type.enum},message:"must be equal to one of the allowed values"};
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
validate36.errors = vErrors;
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
validate36.errors = vErrors;
evaluated0.props = props1;
return errors === 0;
}
validate36.evaluated = {"dynamicProps":true,"dynamicItems":false};


function validate35(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate35.evaluated;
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
validate35.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((key0 === "type") || (key0 === "content"))){
validate35.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.type !== undefined){
const _errs2 = errors;
if("doc" !== data.type){
validate35.errors = [{instancePath:instancePath+"/type",schemaPath:"#/properties/type/const",keyword:"const",params:{allowedValue: "doc"},message:"must be equal to constant"}];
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
validate35.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/maxItems",keyword:"maxItems",params:{limit: 10000},message:"must NOT have more than 10000 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data1.length;
for(let i0=0; i0<len0; i0++){
const _errs5 = errors;
if(!(validate36(data1[i0], {instancePath:instancePath+"/content/" + i0,parentData:data1,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate36.errors : vErrors.concat(validate36.errors);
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
validate35.errors = [{instancePath:instancePath+"/content",schemaPath:"#/properties/content/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate35.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate35.errors = vErrors;
return errors === 0;
}
validate35.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema50 = {"type":"object","additionalProperties":false,"properties":{"schemaVersion":{"const":1},"mode":{"const":"active"},"addressRevision":{"type":"string","pattern":"^(0|[1-9][0-9]*)$","maxLength":30},"contextRevision":{"type":"string","pattern":"^[A-Za-z0-9_.:-]{1,160}$"},"items":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/Address"},"minItems":1,"maxItems":1}},"required":["schemaVersion","mode","addressRevision","contextRevision","items"],"description":"Extension top-level artworkAddresses négociée. Liste bornée par la réponse métier et ses limites existantes ; dédupliquée par artworkId. Allocation en lots <=100, jamais un scan global.","allOf":[{"if":{"properties":{"mode":{"const":"active"}}},"then":{"properties":{"items":{"items":{"properties":{"slug":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug"},"alternates":{"items":{"properties":{"slug":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug"}}}}}}}}}},{"if":{"properties":{"mode":{"const":"legacy"}}},"then":{"properties":{"items":{"items":{"allOf":[{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}},{"properties":{"alternates":{"items":{"properties":{"slug":{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"}}}}}}]}}}}}],"examples":[{"schemaVersion":1,"mode":"active","addressRevision":"51","contextRevision":"ctx.17","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan","canonicalPath":"/artworks/masque-dan","alternates":[{"locale":"fr","slug":"masque-dan","path":"/artworks/masque-dan"},{"locale":"en","slug":"dan-mask","path":"/en/artworks/dan-mask"}]}]},{"schemaVersion":1,"mode":"legacy","addressRevision":"50","contextRevision":"ctx.16","items":[{"artworkId":"11111111-1111-4111-8111-111111111111","locale":"fr","slug":"masque-dan-11111111111141118111111111111111","canonicalPath":"/artworks/masque-dan-11111111111141118111111111111111","alternates":[{"locale":"en","slug":"masque-dan-11111111111141118111111111111111","path":"/en/artworks/masque-dan-11111111111141118111111111111111"}]}]}]};
const schema51 = {"type":"string","minLength":1,"maxLength":80,"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","not":{"anyOf":[{"pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},{"pattern":"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"}]},"description":"Format V0 réservé, même non attribué ; UUID propre exclu aussi par validation sémantique."};
const pattern27 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
const pattern28 = new RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u");
const pattern34 = new RegExp("^(0|[1-9][0-9]*)$", "u");
const pattern35 = new RegExp("^[A-Za-z0-9_.:-]{1,160}$", "u");
const schema53 = {"type":"object","additionalProperties":false,"properties":{"artworkId":{"type":"string","format":"uuid"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"canonicalPath":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048},"alternates":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath"},"maxItems":8}},"required":["artworkId","locale","slug","canonicalPath","alternates"],"description":"Chemins serveur du même UUID, locales publiques seulement. Mode actif : slug <=80 ; forme, locale, identité et chemins vérifiés ensemble par le lecteur."};
const schema54 = {"type":"object","additionalProperties":false,"properties":{"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"slug":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$","minLength":1,"maxLength":113},"path":{"type":"string","pattern":"^/(?!/)[^?#\\\\\\s]*$","maxLength":2048}},"required":["locale","slug","path"]};
const pattern38 = new RegExp("^/(?!/)[^?#\\\\\\s]*$", "u");

function validate41(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate41.evaluated;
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
validate41.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((((key0 === "artworkId") || (key0 === "locale")) || (key0 === "slug")) || (key0 === "canonicalPath")) || (key0 === "alternates"))){
validate41.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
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
validate41.errors = [{instancePath:instancePath+"/artworkId",schemaPath:"#/properties/artworkId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate41.errors = [{instancePath:instancePath+"/artworkId",schemaPath:"#/properties/artworkId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate41.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data1)){
validate41.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate41.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate41.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/maxLength",keyword:"maxLength",params:{limit: 113},message:"must NOT have more than 113 characters"}];
return false;
}
else {
if(func2(data2) < 1){
validate41.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern28.test(data2)){
validate41.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate41.errors = [{instancePath:instancePath+"/slug",schemaPath:"#/properties/slug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate41.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
else {
if(!pattern38.test(data3)){
validate41.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/pattern",keyword:"pattern",params:{pattern: "^/(?!/)[^?#\\\\\\s]*$"},message:"must match pattern \""+"^/(?!/)[^?#\\\\\\s]*$"+"\""}];
return false;
}
}
}
else {
validate41.errors = [{instancePath:instancePath+"/canonicalPath",schemaPath:"#/properties/canonicalPath/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate41.errors = [{instancePath:instancePath+"/alternates",schemaPath:"#/properties/alternates/maxItems",keyword:"maxItems",params:{limit: 8},message:"must NOT have more than 8 items"}];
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
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0,schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs15 = errors;
for(const key1 in data5){
if(!(((key1 === "locale") || (key1 === "slug")) || (key1 === "path"))){
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0,schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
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
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/locale",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data6)){
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/locale",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/locale",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/slug/maxLength",keyword:"maxLength",params:{limit: 113},message:"must NOT have more than 113 characters"}];
return false;
}
else {
if(func2(data7) < 1){
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/slug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern28.test(data7)){
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/slug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/path",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/path/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
else {
if(!pattern38.test(data8)){
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/path",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/path/pattern",keyword:"pattern",params:{pattern: "^/(?!/)[^?#\\\\\\s]*$"},message:"must match pattern \""+"^/(?!/)[^?#\\\\\\s]*$"+"\""}];
return false;
}
}
}
else {
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0+"/path",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate41.errors = [{instancePath:instancePath+"/alternates/" + i0,schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/LocalizedPath/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate41.errors = [{instancePath:instancePath+"/alternates",schemaPath:"#/properties/alternates/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate41.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate41.errors = vErrors;
return errors === 0;
}
validate41.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate40(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate40.evaluated;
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
if(!pattern20.test(data3)){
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
if(!pattern27.test(data3)){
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
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/not",keyword:"not",params:{},message:"must NOT be valid"}];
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
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(func2(data3) < 1){
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern28.test(data3)){
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern20.test(data6)){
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
if(!pattern27.test(data6)){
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
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/not",keyword:"not",params:{},message:"must NOT be valid"}];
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
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(func2(data6) < 1){
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern28.test(data6)){
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*$"+"\""}];
return false;
}
}
}
}
else {
validate40.errors = [{instancePath:instancePath+"/items/" + i0+"/alternates/" + i1+"/slug",schemaPath:"#/$defs/ArtworkDocumentAddressSet/$defs/ShortSlug/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate40.errors = vErrors;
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
if(!pattern20.test(data10)){
validate40.errors = [{instancePath:instancePath+"/items/" + i2+"/slug",schemaPath:"#/allOf/1/then/properties/items/items/allOf/0/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"+"\""}];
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
if(!pattern20.test(data13)){
validate40.errors = [{instancePath:instancePath+"/items/" + i2+"/alternates/" + i3+"/slug",schemaPath:"#/allOf/1/then/properties/items/items/allOf/1/properties/alternates/items/properties/slug/pattern",keyword:"pattern",params:{pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"},message:"must match pattern \""+"^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{32}$"+"\""}];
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
validate40.errors = vErrors;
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
validate40.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs39 = errors;
for(const key0 in data){
if(!(((((key0 === "schemaVersion") || (key0 === "mode")) || (key0 === "addressRevision")) || (key0 === "contextRevision")) || (key0 === "items"))){
validate40.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs39 === errors){
if(data.schemaVersion !== undefined){
const _errs40 = errors;
if(1 !== data.schemaVersion){
validate40.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid23 = _errs40 === errors;
}
else {
var valid23 = true;
}
if(valid23){
if(data.mode !== undefined){
const _errs41 = errors;
if("active" !== data.mode){
validate40.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/const",keyword:"const",params:{allowedValue: "active"},message:"must be equal to constant"}];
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
validate40.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/maxLength",keyword:"maxLength",params:{limit: 30},message:"must NOT have more than 30 characters"}];
return false;
}
else {
if(!pattern34.test(data16)){
validate40.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/pattern",keyword:"pattern",params:{pattern: "^(0|[1-9][0-9]*)$"},message:"must match pattern \""+"^(0|[1-9][0-9]*)$"+"\""}];
return false;
}
}
}
else {
validate40.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern35.test(data17)){
validate40.errors = [{instancePath:instancePath+"/contextRevision",schemaPath:"#/properties/contextRevision/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9_.:-]{1,160}$"},message:"must match pattern \""+"^[A-Za-z0-9_.:-]{1,160}$"+"\""}];
return false;
}
}
else {
validate40.errors = [{instancePath:instancePath+"/contextRevision",schemaPath:"#/properties/contextRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(data18.length > 1){
validate40.errors = [{instancePath:instancePath+"/items",schemaPath:"#/properties/items/maxItems",keyword:"maxItems",params:{limit: 1},message:"must NOT have more than 1 items"}];
return false;
}
else {
if(data18.length < 1){
validate40.errors = [{instancePath:instancePath+"/items",schemaPath:"#/properties/items/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"}];
return false;
}
else {
var valid24 = true;
const len4 = data18.length;
for(let i4=0; i4<len4; i4++){
const _errs48 = errors;
if(!(validate41(data18[i4], {instancePath:instancePath+"/items/" + i4,parentData:data18,parentDataProperty:i4,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate41.errors : vErrors.concat(validate41.errors);
errors = vErrors.length;
}
var valid24 = _errs48 === errors;
if(!valid24){
break;
}
}
}
}
}
else {
validate40.errors = [{instancePath:instancePath+"/items",schemaPath:"#/properties/items/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate40.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate40.errors = vErrors;
return errors === 0;
}
validate40.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate32(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate32.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((((data.scope === undefined) && (missing0 = "scope")) || ((data.artwork === undefined) && (missing0 = "artwork"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.description === undefined) && (missing0 = "description"))) || ((data.descriptionLocale === undefined) && (missing0 = "descriptionLocale"))) || ((data.presentationReleaseId === undefined) && (missing0 = "presentationReleaseId"))) || ((data.catalogRevision === undefined) && (missing0 = "catalogRevision"))) || ((data.artworkAddresses === undefined) && (missing0 = "artworkAddresses"))){
validate32.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema43.properties, key0))){
validate32.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.scope !== undefined){
let data0 = data.scope;
const _errs2 = errors;
if(typeof data0 !== "string"){
validate32.errors = [{instancePath:instancePath+"/scope",schemaPath:"#/properties/scope/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if("public" !== data0){
validate32.errors = [{instancePath:instancePath+"/scope",schemaPath:"#/properties/scope/const",keyword:"const",params:{allowedValue: "public"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.artwork !== undefined){
const _errs4 = errors;
if(!(validate33(data.artwork, {instancePath:instancePath+"/artwork",parentData:data,parentDataProperty:"artwork",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate33.errors : vErrors.concat(validate33.errors);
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
validate32.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data2)){
validate32.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate32.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.description !== undefined){
let data3 = data.description;
const _errs7 = errors;
if((typeof data3 !== "string") && (data3 !== null)){
validate32.errors = [{instancePath:instancePath+"/description",schemaPath:"#/properties/description/type",keyword:"type",params:{type: schema43.properties.description.type},message:"must be string,null"}];
return false;
}
if(errors === _errs7){
if(typeof data3 === "string"){
if(func2(data3) > 5000){
validate32.errors = [{instancePath:instancePath+"/description",schemaPath:"#/properties/description/maxLength",keyword:"maxLength",params:{limit: 5000},message:"must NOT have more than 5000 characters"}];
return false;
}
}
}
var valid0 = _errs7 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.descriptionLocale !== undefined){
let data4 = data.descriptionLocale;
const _errs9 = errors;
const _errs10 = errors;
let valid1 = false;
const _errs11 = errors;
if(errors === _errs11){
if(typeof data4 === "string"){
if(func2(data4) > 35){
const err0 = {instancePath:instancePath+"/descriptionLocale",schemaPath:"#/properties/descriptionLocale/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
if(!pattern5.test(data4)){
const err1 = {instancePath:instancePath+"/descriptionLocale",schemaPath:"#/properties/descriptionLocale/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""};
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
else {
const err2 = {instancePath:instancePath+"/descriptionLocale",schemaPath:"#/properties/descriptionLocale/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
}
var _valid0 = _errs11 === errors;
valid1 = valid1 || _valid0;
const _errs13 = errors;
if(data4 !== null){
const err3 = {instancePath:instancePath+"/descriptionLocale",schemaPath:"#/properties/descriptionLocale/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
}
var _valid0 = _errs13 === errors;
valid1 = valid1 || _valid0;
if(!valid1){
const err4 = {instancePath:instancePath+"/descriptionLocale",schemaPath:"#/properties/descriptionLocale/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
validate32.errors = vErrors;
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
if(data.presentationReleaseId !== undefined){
let data5 = data.presentationReleaseId;
const _errs15 = errors;
if((typeof data5 !== "string") && (data5 !== null)){
validate32.errors = [{instancePath:instancePath+"/presentationReleaseId",schemaPath:"#/properties/presentationReleaseId/type",keyword:"type",params:{type: schema43.properties.presentationReleaseId.type},message:"must be string,null"}];
return false;
}
if(errors === _errs15){
if(errors === _errs15){
if(typeof data5 === "string"){
if(!(formats0.test(data5))){
validate32.errors = [{instancePath:instancePath+"/presentationReleaseId",schemaPath:"#/properties/presentationReleaseId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
}
}
var valid0 = _errs15 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.catalogRevision !== undefined){
let data6 = data.catalogRevision;
const _errs17 = errors;
if(!(((typeof data6 == "number") && (!(data6 % 1) && !isNaN(data6))) && (isFinite(data6)))){
validate32.errors = [{instancePath:instancePath+"/catalogRevision",schemaPath:"#/properties/catalogRevision/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs17){
if((typeof data6 == "number") && (isFinite(data6))){
if(data6 < 0 || isNaN(data6)){
validate32.errors = [{instancePath:instancePath+"/catalogRevision",schemaPath:"#/properties/catalogRevision/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"}];
return false;
}
}
}
var valid0 = _errs17 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.heroFocus !== undefined){
let data7 = data.heroFocus;
const _errs19 = errors;
const _errs20 = errors;
let valid2 = false;
let passing0 = null;
const _errs21 = errors;
if(data7 !== null){
const err5 = {instancePath:instancePath+"/heroFocus",schemaPath:"#/properties/heroFocus/oneOf/0/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
var _valid1 = _errs21 === errors;
if(_valid1){
valid2 = true;
passing0 = 0;
}
const _errs23 = errors;
const _errs24 = errors;
if(errors === _errs24){
if(data7 && typeof data7 == "object" && !Array.isArray(data7)){
let missing1;
if((((data7.mediaId === undefined) && (missing1 = "mediaId")) || ((data7.x === undefined) && (missing1 = "x"))) || ((data7.y === undefined) && (missing1 = "y"))){
const err6 = {instancePath:instancePath+"/heroFocus",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err6];
}
else {
vErrors.push(err6);
}
errors++;
}
else {
const _errs26 = errors;
for(const key1 in data7){
if(!(((key1 === "mediaId") || (key1 === "x")) || (key1 === "y"))){
const err7 = {instancePath:instancePath+"/heroFocus",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
break;
}
}
if(_errs26 === errors){
if(data7.mediaId !== undefined){
let data8 = data7.mediaId;
const _errs27 = errors;
if(errors === _errs27){
if(errors === _errs27){
if(typeof data8 === "string"){
if(!(formats0.test(data8))){
const err8 = {instancePath:instancePath+"/heroFocus/mediaId",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/mediaId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
}
else {
const err9 = {instancePath:instancePath+"/heroFocus/mediaId",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/mediaId/type",keyword:"type",params:{type: "string"},message:"must be string"};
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
var valid4 = _errs27 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data7.x !== undefined){
let data9 = data7.x;
const _errs29 = errors;
if(errors === _errs29){
if((typeof data9 == "number") && (isFinite(data9))){
if(data9 > 1 || isNaN(data9)){
const err10 = {instancePath:instancePath+"/heroFocus/x",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/x/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
else {
if(data9 < 0 || isNaN(data9)){
const err11 = {instancePath:instancePath+"/heroFocus/x",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/x/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
}
}
else {
const err12 = {instancePath:instancePath+"/heroFocus/x",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/x/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
}
var valid4 = _errs29 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data7.y !== undefined){
let data10 = data7.y;
const _errs31 = errors;
if(errors === _errs31){
if((typeof data10 == "number") && (isFinite(data10))){
if(data10 > 1 || isNaN(data10)){
const err13 = {instancePath:instancePath+"/heroFocus/y",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/y/maximum",keyword:"maximum",params:{comparison: "<=", limit: 1},message:"must be <= 1"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
else {
if(data10 < 0 || isNaN(data10)){
const err14 = {instancePath:instancePath+"/heroFocus/y",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/y/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0},message:"must be >= 0"};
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
else {
const err15 = {instancePath:instancePath+"/heroFocus/y",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/properties/y/type",keyword:"type",params:{type: "number"},message:"must be number"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
}
var valid4 = _errs31 === errors;
}
else {
var valid4 = true;
}
}
}
}
}
}
else {
const err16 = {instancePath:instancePath+"/heroFocus",schemaPath:"#/$defs/ArtworkDocumentGalleryExperience/$defs/GalleryFocusSelection/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
}
}
var _valid1 = _errs23 === errors;
if(_valid1 && valid2){
valid2 = false;
passing0 = [passing0, 1];
}
else {
if(_valid1){
valid2 = true;
passing0 = 1;
}
}
if(!valid2){
const err17 = {instancePath:instancePath+"/heroFocus",schemaPath:"#/properties/heroFocus/oneOf",keyword:"oneOf",params:{passingSchemas: passing0},message:"must match exactly one schema in oneOf"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
validate32.errors = vErrors;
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
if(data.importedDescription !== undefined){
let data11 = data.importedDescription;
const _errs33 = errors;
const _errs34 = errors;
let valid5 = false;
const _errs35 = errors;
if(!(validate35(data11, {instancePath:instancePath+"/importedDescription",parentData:data,parentDataProperty:"importedDescription",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate35.errors : vErrors.concat(validate35.errors);
errors = vErrors.length;
}
var _valid2 = _errs35 === errors;
valid5 = valid5 || _valid2;
const _errs36 = errors;
if(data11 !== null){
const err18 = {instancePath:instancePath+"/importedDescription",schemaPath:"#/properties/importedDescription/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err18];
}
else {
vErrors.push(err18);
}
errors++;
}
var _valid2 = _errs36 === errors;
valid5 = valid5 || _valid2;
if(!valid5){
const err19 = {instancePath:instancePath+"/importedDescription",schemaPath:"#/properties/importedDescription/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
validate32.errors = vErrors;
return false;
}
else {
errors = _errs34;
if(vErrors !== null){
if(_errs34){
vErrors.length = _errs34;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs33 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.importedDescriptionLocale !== undefined){
let data12 = data.importedDescriptionLocale;
const _errs38 = errors;
const _errs39 = errors;
let valid6 = false;
const _errs40 = errors;
if(errors === _errs40){
if(typeof data12 === "string"){
if(func2(data12) > 35){
const err20 = {instancePath:instancePath+"/importedDescriptionLocale",schemaPath:"#/properties/importedDescriptionLocale/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
else {
if(!pattern5.test(data12)){
const err21 = {instancePath:instancePath+"/importedDescriptionLocale",schemaPath:"#/properties/importedDescriptionLocale/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
}
}
else {
const err22 = {instancePath:instancePath+"/importedDescriptionLocale",schemaPath:"#/properties/importedDescriptionLocale/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
}
}
var _valid3 = _errs40 === errors;
valid6 = valid6 || _valid3;
const _errs42 = errors;
if(data12 !== null){
const err23 = {instancePath:instancePath+"/importedDescriptionLocale",schemaPath:"#/properties/importedDescriptionLocale/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err23];
}
else {
vErrors.push(err23);
}
errors++;
}
var _valid3 = _errs42 === errors;
valid6 = valid6 || _valid3;
if(!valid6){
const err24 = {instancePath:instancePath+"/importedDescriptionLocale",schemaPath:"#/properties/importedDescriptionLocale/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err24];
}
else {
vErrors.push(err24);
}
errors++;
validate32.errors = vErrors;
return false;
}
else {
errors = _errs39;
if(vErrors !== null){
if(_errs39){
vErrors.length = _errs39;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs38 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.importedProvenance !== undefined){
let data13 = data.importedProvenance;
const _errs44 = errors;
const _errs45 = errors;
let valid7 = false;
const _errs46 = errors;
if(!(validate35(data13, {instancePath:instancePath+"/importedProvenance",parentData:data,parentDataProperty:"importedProvenance",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate35.errors : vErrors.concat(validate35.errors);
errors = vErrors.length;
}
var _valid4 = _errs46 === errors;
valid7 = valid7 || _valid4;
const _errs47 = errors;
if(data13 !== null){
const err25 = {instancePath:instancePath+"/importedProvenance",schemaPath:"#/properties/importedProvenance/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err25];
}
else {
vErrors.push(err25);
}
errors++;
}
var _valid4 = _errs47 === errors;
valid7 = valid7 || _valid4;
if(!valid7){
const err26 = {instancePath:instancePath+"/importedProvenance",schemaPath:"#/properties/importedProvenance/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err26];
}
else {
vErrors.push(err26);
}
errors++;
validate32.errors = vErrors;
return false;
}
else {
errors = _errs45;
if(vErrors !== null){
if(_errs45){
vErrors.length = _errs45;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs44 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.importedProvenanceLocale !== undefined){
let data14 = data.importedProvenanceLocale;
const _errs49 = errors;
const _errs50 = errors;
let valid8 = false;
const _errs51 = errors;
if(errors === _errs51){
if(typeof data14 === "string"){
if(func2(data14) > 35){
const err27 = {instancePath:instancePath+"/importedProvenanceLocale",schemaPath:"#/properties/importedProvenanceLocale/anyOf/0/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"};
if(vErrors === null){
vErrors = [err27];
}
else {
vErrors.push(err27);
}
errors++;
}
else {
if(!pattern5.test(data14)){
const err28 = {instancePath:instancePath+"/importedProvenanceLocale",schemaPath:"#/properties/importedProvenanceLocale/anyOf/0/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""};
if(vErrors === null){
vErrors = [err28];
}
else {
vErrors.push(err28);
}
errors++;
}
}
}
else {
const err29 = {instancePath:instancePath+"/importedProvenanceLocale",schemaPath:"#/properties/importedProvenanceLocale/anyOf/0/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err29];
}
else {
vErrors.push(err29);
}
errors++;
}
}
var _valid5 = _errs51 === errors;
valid8 = valid8 || _valid5;
const _errs53 = errors;
if(data14 !== null){
const err30 = {instancePath:instancePath+"/importedProvenanceLocale",schemaPath:"#/properties/importedProvenanceLocale/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err30];
}
else {
vErrors.push(err30);
}
errors++;
}
var _valid5 = _errs53 === errors;
valid8 = valid8 || _valid5;
if(!valid8){
const err31 = {instancePath:instancePath+"/importedProvenanceLocale",schemaPath:"#/properties/importedProvenanceLocale/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err31];
}
else {
vErrors.push(err31);
}
errors++;
validate32.errors = vErrors;
return false;
}
else {
errors = _errs50;
if(vErrors !== null){
if(_errs50){
vErrors.length = _errs50;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs49 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.availableForSale !== undefined){
let data15 = data.availableForSale;
const _errs55 = errors;
if((typeof data15 !== "boolean") && (data15 !== null)){
validate32.errors = [{instancePath:instancePath+"/availableForSale",schemaPath:"#/properties/availableForSale/type",keyword:"type",params:{type: schema43.properties.availableForSale.type},message:"must be boolean,null"}];
return false;
}
var valid0 = _errs55 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.artworkAddresses !== undefined){
const _errs57 = errors;
if(!(validate40(data.artworkAddresses, {instancePath:instancePath+"/artworkAddresses",parentData:data,parentDataProperty:"artworkAddresses",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate40.errors : vErrors.concat(validate40.errors);
errors = vErrors.length;
}
var valid0 = _errs57 === errors;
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
else {
validate32.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate32.errors = vErrors;
return errors === 0;
}
validate32.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema55 = {"type":"object","additionalProperties":false,"properties":{"releaseId":{"type":"string","format":"uuid"},"schemaVersion":{"const":1},"profileId":{"type":"string","maxLength":64},"manifestFingerprint":{"type":"string","pattern":"^[0-9a-f]{64}$"},"locale":{"type":"string","pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$","maxLength":35},"pageKey":{"const":"artworkDetail"},"theme":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTheme"},"fontFiles":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationPublicAsset"},"maxItems":216},"sections":{"type":"array","minItems":1,"maxItems":1,"items":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection"}},"metaDescription":{"type":"string","minLength":1,"maxLength":320},"loader":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationPublicAsset"},{"type":"null"}],"description":"Only returned when X-Presentation-Animated-Webp: 1 is requested. The historical response is preserved otherwise."},"metaTitle":{"type":"string","minLength":1,"maxLength":160}},"required":["releaseId","schemaVersion","profileId","manifestFingerprint","locale","pageKey","theme","fontFiles","sections"],"$defs":{"PresentationTheme":{"type":"object","additionalProperties":false,"properties":{"colors":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors"},"typography":{"type":"object","additionalProperties":false,"properties":{"h1":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"h2":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"h3":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"body":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"caption":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"navigation":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"button":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"}},"required":["h1","h2","h3","body","caption","navigation","button"]},"fonts":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily"},"maxItems":12},"loaderImageId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["colors","typography","fonts"]},"PresentationColors":{"type":"object","additionalProperties":false,"properties":{"background":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"surface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"text":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"disabledText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"accent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onAccent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"link":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"linkHover":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"border":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"focus":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"selection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSelection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"error":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onError":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"success":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSuccess":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"warning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onWarning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"}},"required":["background","surface","mutedSurface","inverseSurface","text","mutedText","inverseText","disabledText","accent","onAccent","link","linkHover","border","focus","selection","onSelection","error","onError","success","onSuccess","warning","onWarning"]},"PresentationTypographyRole":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","pattern":"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]},"minSizeRem":{"type":"number","minimum":0.625,"maximum":6},"maxSizeRem":{"type":"number","minimum":0.625,"maximum":6},"lineHeight":{"type":"number","minimum":1,"maximum":2.5},"letterSpacingEm":{"type":"number","minimum":-0.05,"maximum":0.3}},"required":["familyId","weight","style","minSizeRem","maxSizeRem","lineHeight","letterSpacingEm"]},"PresentationFontFamily":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"faces":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"}},"required":["assetId"]},"maxItems":18}},"required":["id","label","faces"]},"PresentationPublicAsset":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor"},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor"}},"required":["font"]}}]},"PresentationFontDescriptor":{"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]},"ResolvedPresentationArtworkDetailsSection":{"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkDetails"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard"]},"props":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["id","type","schemaVersion","variant","props"]}}};
const schema69 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"type":{"const":"artworkDetails"},"schemaVersion":{"const":1},"variant":{"type":"string","enum":["standard"]},"props":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["id","type","schemaVersion","variant","props"]};
const pattern42 = new RegExp("^[0-9a-f]{64}$", "u");
const schema56 = {"type":"object","additionalProperties":false,"properties":{"colors":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors"},"typography":{"type":"object","additionalProperties":false,"properties":{"h1":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"h2":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"h3":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"body":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"caption":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"navigation":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"},"button":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole"}},"required":["h1","h2","h3","body","caption","navigation","button"]},"fonts":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily"},"maxItems":12},"loaderImageId":{"anyOf":[{"type":"string","format":"uuid"},{"type":"null"}]}},"required":["colors","typography","fonts"]};
const schema57 = {"type":"object","additionalProperties":false,"properties":{"background":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"surface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseSurface":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"text":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"mutedText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"inverseText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"disabledText":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"accent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onAccent":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"link":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"linkHover":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"border":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"focus":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"selection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSelection":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"error":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onError":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"success":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onSuccess":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"warning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"onWarning":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"}},"required":["background","surface","mutedSurface","inverseSurface","text","mutedText","inverseText","disabledText","accent","onAccent","link","linkHover","border","focus","selection","onSelection","error","onError","success","onSuccess","warning","onWarning"]};
const schema58 = {"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","pattern":"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]},"minSizeRem":{"type":"number","minimum":0.625,"maximum":6},"maxSizeRem":{"type":"number","minimum":0.625,"maximum":6},"lineHeight":{"type":"number","minimum":1,"maximum":2.5},"letterSpacingEm":{"type":"number","minimum":-0.05,"maximum":0.3}},"required":["familyId","weight","style","minSizeRem","maxSizeRem","lineHeight","letterSpacingEm"]};
const schema65 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"label":{"type":"string","maxLength":80},"faces":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"}},"required":["assetId"]},"maxItems":18}},"required":["id","label","faces"]};
const pattern44 = new RegExp("^#[0-9a-fA-F]{6}$", "u");
const pattern66 = new RegExp("^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$", "u");

function validate46(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate46.evaluated;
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
validate46.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!((((key0 === "colors") || (key0 === "typography")) || (key0 === "fonts")) || (key0 === "loaderImageId"))){
validate46.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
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
validate46.errors = [{instancePath:instancePath+"/colors",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs5 = errors;
for(const key1 in data0){
if(!(func1.call(schema57.properties, key1))){
validate46.errors = [{instancePath:instancePath+"/colors",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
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
if(!pattern44.test(data1)){
validate46.errors = [{instancePath:instancePath+"/colors/background",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/background/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/background",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/background/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data2)){
validate46.errors = [{instancePath:instancePath+"/colors/surface",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/surface/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/surface",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/surface/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data3)){
validate46.errors = [{instancePath:instancePath+"/colors/mutedSurface",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/mutedSurface/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/mutedSurface",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/mutedSurface/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data4)){
validate46.errors = [{instancePath:instancePath+"/colors/inverseSurface",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/inverseSurface/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/inverseSurface",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/inverseSurface/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data5)){
validate46.errors = [{instancePath:instancePath+"/colors/text",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/text/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/text",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/text/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data6)){
validate46.errors = [{instancePath:instancePath+"/colors/mutedText",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/mutedText/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/mutedText",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/mutedText/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data7)){
validate46.errors = [{instancePath:instancePath+"/colors/inverseText",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/inverseText/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/inverseText",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/inverseText/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data8)){
validate46.errors = [{instancePath:instancePath+"/colors/disabledText",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/disabledText/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/disabledText",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/disabledText/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data9)){
validate46.errors = [{instancePath:instancePath+"/colors/accent",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/accent/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/accent",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/accent/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data10)){
validate46.errors = [{instancePath:instancePath+"/colors/onAccent",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onAccent/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/onAccent",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onAccent/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data11)){
validate46.errors = [{instancePath:instancePath+"/colors/link",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/link/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/link",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/link/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data12)){
validate46.errors = [{instancePath:instancePath+"/colors/linkHover",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/linkHover/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/linkHover",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/linkHover/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data13)){
validate46.errors = [{instancePath:instancePath+"/colors/border",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/border/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/border",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/border/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data14)){
validate46.errors = [{instancePath:instancePath+"/colors/focus",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/focus/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/focus",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/focus/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data15)){
validate46.errors = [{instancePath:instancePath+"/colors/selection",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/selection/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/selection",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/selection/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data16)){
validate46.errors = [{instancePath:instancePath+"/colors/onSelection",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onSelection/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/onSelection",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onSelection/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data17)){
validate46.errors = [{instancePath:instancePath+"/colors/error",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/error/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/error",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/error/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data18)){
validate46.errors = [{instancePath:instancePath+"/colors/onError",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onError/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/onError",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onError/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data19)){
validate46.errors = [{instancePath:instancePath+"/colors/success",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/success/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/success",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/success/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data20)){
validate46.errors = [{instancePath:instancePath+"/colors/onSuccess",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onSuccess/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/onSuccess",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onSuccess/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data21)){
validate46.errors = [{instancePath:instancePath+"/colors/warning",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/warning/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/warning",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/warning/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern44.test(data22)){
validate46.errors = [{instancePath:instancePath+"/colors/onWarning",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onWarning/pattern",keyword:"pattern",params:{pattern: "^#[0-9a-fA-F]{6}$"},message:"must match pattern \""+"^#[0-9a-fA-F]{6}$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/colors/onWarning",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/properties/onWarning/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/colors",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationColors/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography",schemaPath:"#/properties/typography/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs52 = errors;
for(const key2 in data23){
if(!(((((((key2 === "h1") || (key2 === "h2")) || (key2 === "h3")) || (key2 === "body")) || (key2 === "caption")) || (key2 === "navigation")) || (key2 === "button"))){
validate46.errors = [{instancePath:instancePath+"/typography",schemaPath:"#/properties/typography/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"}];
return false;
}
else {
const _errs56 = errors;
for(const key3 in data24){
if(!(((((((key3 === "familyId") || (key3 === "weight")) || (key3 === "style")) || (key3 === "minSizeRem")) || (key3 === "maxSizeRem")) || (key3 === "lineHeight")) || (key3 === "letterSpacingEm"))){
validate46.errors = [{instancePath:instancePath+"/typography/h1",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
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
if(!pattern66.test(data25)){
validate46.errors = [{instancePath:instancePath+"/typography/h1/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h1/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data26 === 100) || (data26 === 200)) || (data26 === 300)) || (data26 === 400)) || (data26 === 500)) || (data26 === 600)) || (data26 === 700)) || (data26 === 800)) || (data26 === 900))){
validate46.errors = [{instancePath:instancePath+"/typography/h1/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema58.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data27 === "normal") || (data27 === "italic"))){
validate46.errors = [{instancePath:instancePath+"/typography/h1/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema58.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data28 < 0.625 || isNaN(data28)){
validate46.errors = [{instancePath:instancePath+"/typography/h1/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h1/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data29 < 0.625 || isNaN(data29)){
validate46.errors = [{instancePath:instancePath+"/typography/h1/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h1/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data30 < 1 || isNaN(data30)){
validate46.errors = [{instancePath:instancePath+"/typography/h1/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h1/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data31 < -0.05 || isNaN(data31)){
validate46.errors = [{instancePath:instancePath+"/typography/h1/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h1/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h1",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"}];
return false;
}
else {
const _errs74 = errors;
for(const key4 in data32){
if(!(((((((key4 === "familyId") || (key4 === "weight")) || (key4 === "style")) || (key4 === "minSizeRem")) || (key4 === "maxSizeRem")) || (key4 === "lineHeight")) || (key4 === "letterSpacingEm"))){
validate46.errors = [{instancePath:instancePath+"/typography/h2",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key4},message:"must NOT have additional properties"}];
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
if(!pattern66.test(data33)){
validate46.errors = [{instancePath:instancePath+"/typography/h2/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h2/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data34 === 100) || (data34 === 200)) || (data34 === 300)) || (data34 === 400)) || (data34 === 500)) || (data34 === 600)) || (data34 === 700)) || (data34 === 800)) || (data34 === 900))){
validate46.errors = [{instancePath:instancePath+"/typography/h2/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema58.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data35 === "normal") || (data35 === "italic"))){
validate46.errors = [{instancePath:instancePath+"/typography/h2/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema58.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data36 < 0.625 || isNaN(data36)){
validate46.errors = [{instancePath:instancePath+"/typography/h2/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h2/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data37 < 0.625 || isNaN(data37)){
validate46.errors = [{instancePath:instancePath+"/typography/h2/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h2/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data38 < 1 || isNaN(data38)){
validate46.errors = [{instancePath:instancePath+"/typography/h2/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h2/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data39 < -0.05 || isNaN(data39)){
validate46.errors = [{instancePath:instancePath+"/typography/h2/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h2/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h2",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"}];
return false;
}
else {
const _errs92 = errors;
for(const key5 in data40){
if(!(((((((key5 === "familyId") || (key5 === "weight")) || (key5 === "style")) || (key5 === "minSizeRem")) || (key5 === "maxSizeRem")) || (key5 === "lineHeight")) || (key5 === "letterSpacingEm"))){
validate46.errors = [{instancePath:instancePath+"/typography/h3",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key5},message:"must NOT have additional properties"}];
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
if(!pattern66.test(data41)){
validate46.errors = [{instancePath:instancePath+"/typography/h3/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h3/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data42 === 100) || (data42 === 200)) || (data42 === 300)) || (data42 === 400)) || (data42 === 500)) || (data42 === 600)) || (data42 === 700)) || (data42 === 800)) || (data42 === 900))){
validate46.errors = [{instancePath:instancePath+"/typography/h3/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema58.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data43 === "normal") || (data43 === "italic"))){
validate46.errors = [{instancePath:instancePath+"/typography/h3/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema58.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data44 < 0.625 || isNaN(data44)){
validate46.errors = [{instancePath:instancePath+"/typography/h3/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h3/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data45 < 0.625 || isNaN(data45)){
validate46.errors = [{instancePath:instancePath+"/typography/h3/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h3/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data46 < 1 || isNaN(data46)){
validate46.errors = [{instancePath:instancePath+"/typography/h3/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h3/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data47 < -0.05 || isNaN(data47)){
validate46.errors = [{instancePath:instancePath+"/typography/h3/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/h3/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/h3",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing6},message:"must have required property '"+missing6+"'"}];
return false;
}
else {
const _errs110 = errors;
for(const key6 in data48){
if(!(((((((key6 === "familyId") || (key6 === "weight")) || (key6 === "style")) || (key6 === "minSizeRem")) || (key6 === "maxSizeRem")) || (key6 === "lineHeight")) || (key6 === "letterSpacingEm"))){
validate46.errors = [{instancePath:instancePath+"/typography/body",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key6},message:"must NOT have additional properties"}];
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
if(!pattern66.test(data49)){
validate46.errors = [{instancePath:instancePath+"/typography/body/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/body/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data50 === 100) || (data50 === 200)) || (data50 === 300)) || (data50 === 400)) || (data50 === 500)) || (data50 === 600)) || (data50 === 700)) || (data50 === 800)) || (data50 === 900))){
validate46.errors = [{instancePath:instancePath+"/typography/body/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema58.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data51 === "normal") || (data51 === "italic"))){
validate46.errors = [{instancePath:instancePath+"/typography/body/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema58.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data52 < 0.625 || isNaN(data52)){
validate46.errors = [{instancePath:instancePath+"/typography/body/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/body/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data53 < 0.625 || isNaN(data53)){
validate46.errors = [{instancePath:instancePath+"/typography/body/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/body/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data54 < 1 || isNaN(data54)){
validate46.errors = [{instancePath:instancePath+"/typography/body/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/body/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data55 < -0.05 || isNaN(data55)){
validate46.errors = [{instancePath:instancePath+"/typography/body/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/body/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/body",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing7},message:"must have required property '"+missing7+"'"}];
return false;
}
else {
const _errs128 = errors;
for(const key7 in data56){
if(!(((((((key7 === "familyId") || (key7 === "weight")) || (key7 === "style")) || (key7 === "minSizeRem")) || (key7 === "maxSizeRem")) || (key7 === "lineHeight")) || (key7 === "letterSpacingEm"))){
validate46.errors = [{instancePath:instancePath+"/typography/caption",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key7},message:"must NOT have additional properties"}];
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
if(!pattern66.test(data57)){
validate46.errors = [{instancePath:instancePath+"/typography/caption/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/caption/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data58 === 100) || (data58 === 200)) || (data58 === 300)) || (data58 === 400)) || (data58 === 500)) || (data58 === 600)) || (data58 === 700)) || (data58 === 800)) || (data58 === 900))){
validate46.errors = [{instancePath:instancePath+"/typography/caption/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema58.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data59 === "normal") || (data59 === "italic"))){
validate46.errors = [{instancePath:instancePath+"/typography/caption/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema58.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data60 < 0.625 || isNaN(data60)){
validate46.errors = [{instancePath:instancePath+"/typography/caption/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/caption/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data61 < 0.625 || isNaN(data61)){
validate46.errors = [{instancePath:instancePath+"/typography/caption/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/caption/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data62 < 1 || isNaN(data62)){
validate46.errors = [{instancePath:instancePath+"/typography/caption/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/caption/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data63 < -0.05 || isNaN(data63)){
validate46.errors = [{instancePath:instancePath+"/typography/caption/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/caption/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/caption",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing8},message:"must have required property '"+missing8+"'"}];
return false;
}
else {
const _errs146 = errors;
for(const key8 in data64){
if(!(((((((key8 === "familyId") || (key8 === "weight")) || (key8 === "style")) || (key8 === "minSizeRem")) || (key8 === "maxSizeRem")) || (key8 === "lineHeight")) || (key8 === "letterSpacingEm"))){
validate46.errors = [{instancePath:instancePath+"/typography/navigation",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key8},message:"must NOT have additional properties"}];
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
if(!pattern66.test(data65)){
validate46.errors = [{instancePath:instancePath+"/typography/navigation/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/navigation/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data66 === 100) || (data66 === 200)) || (data66 === 300)) || (data66 === 400)) || (data66 === 500)) || (data66 === 600)) || (data66 === 700)) || (data66 === 800)) || (data66 === 900))){
validate46.errors = [{instancePath:instancePath+"/typography/navigation/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema58.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data67 === "normal") || (data67 === "italic"))){
validate46.errors = [{instancePath:instancePath+"/typography/navigation/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema58.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data68 < 0.625 || isNaN(data68)){
validate46.errors = [{instancePath:instancePath+"/typography/navigation/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/navigation/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data69 < 0.625 || isNaN(data69)){
validate46.errors = [{instancePath:instancePath+"/typography/navigation/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/navigation/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data70 < 1 || isNaN(data70)){
validate46.errors = [{instancePath:instancePath+"/typography/navigation/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/navigation/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data71 < -0.05 || isNaN(data71)){
validate46.errors = [{instancePath:instancePath+"/typography/navigation/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/navigation/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/navigation",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/required",keyword:"required",params:{missingProperty: missing9},message:"must have required property '"+missing9+"'"}];
return false;
}
else {
const _errs164 = errors;
for(const key9 in data72){
if(!(((((((key9 === "familyId") || (key9 === "weight")) || (key9 === "style")) || (key9 === "minSizeRem")) || (key9 === "maxSizeRem")) || (key9 === "lineHeight")) || (key9 === "letterSpacingEm"))){
validate46.errors = [{instancePath:instancePath+"/typography/button",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key9},message:"must NOT have additional properties"}];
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
if(!pattern66.test(data73)){
validate46.errors = [{instancePath:instancePath+"/typography/button/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/pattern",keyword:"pattern",params:{pattern: "^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"},message:"must match pattern \""+"^(?:builtin:[a-z][a-z0-9-]{0,40}|[0-9a-f-]{36})$"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/button/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data74 === 100) || (data74 === 200)) || (data74 === 300)) || (data74 === 400)) || (data74 === 500)) || (data74 === 600)) || (data74 === 700)) || (data74 === 800)) || (data74 === 900))){
validate46.errors = [{instancePath:instancePath+"/typography/button/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/weight/enum",keyword:"enum",params:{allowedValues: schema58.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data75 === "normal") || (data75 === "italic"))){
validate46.errors = [{instancePath:instancePath+"/typography/button/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/style/enum",keyword:"enum",params:{allowedValues: schema58.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data76 < 0.625 || isNaN(data76)){
validate46.errors = [{instancePath:instancePath+"/typography/button/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/button/minSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/minSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/maximum",keyword:"maximum",params:{comparison: "<=", limit: 6},message:"must be <= 6"}];
return false;
}
else {
if(data77 < 0.625 || isNaN(data77)){
validate46.errors = [{instancePath:instancePath+"/typography/button/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/minimum",keyword:"minimum",params:{comparison: ">=", limit: 0.625},message:"must be >= 0.625"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/button/maxSizeRem",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/maxSizeRem/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/maximum",keyword:"maximum",params:{comparison: "<=", limit: 2.5},message:"must be <= 2.5"}];
return false;
}
else {
if(data78 < 1 || isNaN(data78)){
validate46.errors = [{instancePath:instancePath+"/typography/button/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/button/lineHeight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/lineHeight/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/maximum",keyword:"maximum",params:{comparison: "<=", limit: 0.3},message:"must be <= 0.3"}];
return false;
}
else {
if(data79 < -0.05 || isNaN(data79)){
validate46.errors = [{instancePath:instancePath+"/typography/button/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/minimum",keyword:"minimum",params:{comparison: ">=", limit: -0.05},message:"must be >= -0.05"}];
return false;
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/typography/button/letterSpacingEm",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/properties/letterSpacingEm/type",keyword:"type",params:{type: "number"},message:"must be number"}];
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
validate46.errors = [{instancePath:instancePath+"/typography/button",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationTypographyRole/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/typography",schemaPath:"#/properties/typography/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts",schemaPath:"#/properties/fonts/maxItems",keyword:"maxItems",params:{limit: 12},message:"must NOT have more than 12 items"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/required",keyword:"required",params:{missingProperty: missing10},message:"must have required property '"+missing10+"'"}];
return false;
}
else {
const _errs184 = errors;
for(const key10 in data81){
if(!(((key10 === "id") || (key10 === "label")) || (key10 === "faces"))){
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key10},message:"must NOT have additional properties"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/id",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/id",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/label",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/label/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/label",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/label/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/faces/maxItems",keyword:"maxItems",params:{limit: 18},message:"must NOT have more than 18 items"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/faces/items/required",keyword:"required",params:{missingProperty: missing11},message:"must have required property '"+missing11+"'"}];
return false;
}
else {
const _errs193 = errors;
for(const key11 in data85){
if(!(key11 === "assetId")){
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/faces/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key11},message:"must NOT have additional properties"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1+"/assetId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/faces/items/properties/assetId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1+"/assetId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/faces/items/properties/assetId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
}
}
}
}
else {
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces/" + i1,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/faces/items/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0+"/faces",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/properties/faces/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts/" + i0,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontFamily/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate46.errors = [{instancePath:instancePath+"/fonts",schemaPath:"#/properties/fonts/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate46.errors = vErrors;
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
validate46.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate46.errors = vErrors;
return errors === 0;
}
validate46.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

const schema66 = {"type":"object","additionalProperties":false,"properties":{"id":{"type":"string","format":"uuid"},"kind":{"type":"string","enum":["image","video","font"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"mimeType":{"type":"string","pattern":"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$","maxLength":80},"byteSize":{"type":"integer","minimum":1,"maximum":20971520},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},"font":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor"},"variants":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"variant":{"type":"string","enum":["w640","w1280","w1920"]},"path":{"type":"string","pattern":"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$","maxLength":200},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1}},"required":["variant","path","width","height"]},"maxItems":3}},"required":["id","kind","path","mimeType","byteSize"],"allOf":[{"if":{"properties":{"kind":{"const":"font"}},"required":["kind"]},"then":{"properties":{"font":{"$ref":"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor"}},"required":["font"]}}]};
const schema67 = {"type":"object","additionalProperties":false,"properties":{"familyId":{"type":"string","format":"uuid"},"weight":{"type":"integer","enum":[100,200,300,400,500,600,700,800,900]},"style":{"type":"string","enum":["normal","italic"]}},"required":["familyId","weight","style"]};
const pattern73 = new RegExp("^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$", "u");
const pattern74 = new RegExp("^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$", "u");

function validate48(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate48.evaluated;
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
validate48.errors = [{instancePath,schemaPath:"#/allOf/0/then/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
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
validate48.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs9 = errors;
for(const key0 in data1){
if(!(((key0 === "familyId") || (key0 === "weight")) || (key0 === "style"))){
validate48.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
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
validate48.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate48.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate48.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data3 === 100) || (data3 === 200)) || (data3 === 300)) || (data3 === 400)) || (data3 === 500)) || (data3 === 600)) || (data3 === 700)) || (data3 === 800)) || (data3 === 900))){
validate48.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/weight/enum",keyword:"enum",params:{allowedValues: schema67.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate48.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data4 === "normal") || (data4 === "italic"))){
validate48.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/style/enum",keyword:"enum",params:{allowedValues: schema67.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate48.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate48.errors = vErrors;
return false;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing3;
if((((((data.id === undefined) && (missing3 = "id")) || ((data.kind === undefined) && (missing3 = "kind"))) || ((data.path === undefined) && (missing3 = "path"))) || ((data.mimeType === undefined) && (missing3 = "mimeType"))) || ((data.byteSize === undefined) && (missing3 = "byteSize"))){
validate48.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"}];
return false;
}
else {
const _errs16 = errors;
for(const key1 in data){
if(!(func1.call(schema66.properties, key1))){
validate48.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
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
validate48.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate48.errors = [{instancePath:instancePath+"/id",schemaPath:"#/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate48.errors = [{instancePath:instancePath+"/kind",schemaPath:"#/properties/kind/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data6 === "image") || (data6 === "video")) || (data6 === "font"))){
validate48.errors = [{instancePath:instancePath+"/kind",schemaPath:"#/properties/kind/enum",keyword:"enum",params:{allowedValues: schema66.properties.kind.enum},message:"must be equal to one of the allowed values"}];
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
validate48.errors = [{instancePath:instancePath+"/path",schemaPath:"#/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"}];
return false;
}
else {
if(!pattern73.test(data7)){
validate48.errors = [{instancePath:instancePath+"/path",schemaPath:"#/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""}];
return false;
}
}
}
else {
validate48.errors = [{instancePath:instancePath+"/path",schemaPath:"#/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate48.errors = [{instancePath:instancePath+"/mimeType",schemaPath:"#/properties/mimeType/maxLength",keyword:"maxLength",params:{limit: 80},message:"must NOT have more than 80 characters"}];
return false;
}
else {
if(!pattern74.test(data8)){
validate48.errors = [{instancePath:instancePath+"/mimeType",schemaPath:"#/properties/mimeType/pattern",keyword:"pattern",params:{pattern: "^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"},message:"must match pattern \""+"^(?:image/webp|font/woff2|video/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,63})$"+"\""}];
return false;
}
}
}
else {
validate48.errors = [{instancePath:instancePath+"/mimeType",schemaPath:"#/properties/mimeType/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate48.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs25){
if((typeof data9 == "number") && (isFinite(data9))){
if(data9 > 20971520 || isNaN(data9)){
validate48.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/properties/byteSize/maximum",keyword:"maximum",params:{comparison: "<=", limit: 20971520},message:"must be <= 20971520"}];
return false;
}
else {
if(data9 < 1 || isNaN(data9)){
validate48.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
validate48.errors = [{instancePath:instancePath+"/width",schemaPath:"#/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs27){
if((typeof data10 == "number") && (isFinite(data10))){
if(data10 < 1 || isNaN(data10)){
validate48.errors = [{instancePath:instancePath+"/width",schemaPath:"#/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
validate48.errors = [{instancePath:instancePath+"/height",schemaPath:"#/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs29){
if((typeof data11 == "number") && (isFinite(data11))){
if(data11 < 1 || isNaN(data11)){
validate48.errors = [{instancePath:instancePath+"/height",schemaPath:"#/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
validate48.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/required",keyword:"required",params:{missingProperty: missing4},message:"must have required property '"+missing4+"'"}];
return false;
}
else {
const _errs34 = errors;
for(const key2 in data12){
if(!(((key2 === "familyId") || (key2 === "weight")) || (key2 === "style"))){
validate48.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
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
validate48.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/familyId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate48.errors = [{instancePath:instancePath+"/font/familyId",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/familyId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate48.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/weight/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(!(((((((((data14 === 100) || (data14 === 200)) || (data14 === 300)) || (data14 === 400)) || (data14 === 500)) || (data14 === 600)) || (data14 === 700)) || (data14 === 800)) || (data14 === 900))){
validate48.errors = [{instancePath:instancePath+"/font/weight",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/weight/enum",keyword:"enum",params:{allowedValues: schema67.properties.weight.enum},message:"must be equal to one of the allowed values"}];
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
validate48.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/style/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!((data15 === "normal") || (data15 === "italic"))){
validate48.errors = [{instancePath:instancePath+"/font/style",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/properties/style/enum",keyword:"enum",params:{allowedValues: schema67.properties.style.enum},message:"must be equal to one of the allowed values"}];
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
validate48.errors = [{instancePath:instancePath+"/font",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/PresentationFontDescriptor/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate48.errors = [{instancePath:instancePath+"/variants",schemaPath:"#/properties/variants/maxItems",keyword:"maxItems",params:{limit: 3},message:"must NOT have more than 3 items"}];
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
validate48.errors = [{instancePath:instancePath+"/variants/" + i0,schemaPath:"#/properties/variants/items/required",keyword:"required",params:{missingProperty: missing5},message:"must have required property '"+missing5+"'"}];
return false;
}
else {
const _errs45 = errors;
for(const key3 in data17){
if(!((((key3 === "variant") || (key3 === "path")) || (key3 === "width")) || (key3 === "height"))){
validate48.errors = [{instancePath:instancePath+"/variants/" + i0,schemaPath:"#/properties/variants/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs45 === errors){
if(data17.variant !== undefined){
let data18 = data17.variant;
const _errs46 = errors;
if(typeof data18 !== "string"){
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/variant",schemaPath:"#/properties/variants/items/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((data18 === "w640") || (data18 === "w1280")) || (data18 === "w1920"))){
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/variant",schemaPath:"#/properties/variants/items/properties/variant/enum",keyword:"enum",params:{allowedValues: schema66.properties.variants.items.properties.variant.enum},message:"must be equal to one of the allowed values"}];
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
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/path",schemaPath:"#/properties/variants/items/properties/path/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"}];
return false;
}
else {
if(!pattern73.test(data19)){
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/path",schemaPath:"#/properties/variants/items/properties/path/pattern",keyword:"pattern",params:{pattern: "^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"},message:"must match pattern \""+"^/v1/(public/presentation-assets|preview/assets)/[0-9a-f-]{36}(?:\\?variant=[a-z0-9-]+)?$"+"\""}];
return false;
}
}
}
else {
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/path",schemaPath:"#/properties/variants/items/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/width",schemaPath:"#/properties/variants/items/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs50){
if((typeof data20 == "number") && (isFinite(data20))){
if(data20 < 1 || isNaN(data20)){
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/width",schemaPath:"#/properties/variants/items/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/height",schemaPath:"#/properties/variants/items/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs52){
if((typeof data21 == "number") && (isFinite(data21))){
if(data21 < 1 || isNaN(data21)){
validate48.errors = [{instancePath:instancePath+"/variants/" + i0+"/height",schemaPath:"#/properties/variants/items/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
validate48.errors = [{instancePath:instancePath+"/variants/" + i0,schemaPath:"#/properties/variants/items/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate48.errors = [{instancePath:instancePath+"/variants",schemaPath:"#/properties/variants/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
validate48.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate48.errors = vErrors;
return errors === 0;
}
validate48.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate45(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate45.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((((((((((data.releaseId === undefined) && (missing0 = "releaseId")) || ((data.schemaVersion === undefined) && (missing0 = "schemaVersion"))) || ((data.profileId === undefined) && (missing0 = "profileId"))) || ((data.manifestFingerprint === undefined) && (missing0 = "manifestFingerprint"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.pageKey === undefined) && (missing0 = "pageKey"))) || ((data.theme === undefined) && (missing0 = "theme"))) || ((data.fontFiles === undefined) && (missing0 = "fontFiles"))) || ((data.sections === undefined) && (missing0 = "sections"))){
validate45.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(func1.call(schema55.properties, key0))){
validate45.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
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
validate45.errors = [{instancePath:instancePath+"/releaseId",schemaPath:"#/properties/releaseId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate45.errors = [{instancePath:instancePath+"/releaseId",schemaPath:"#/properties/releaseId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate45.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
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
validate45.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
}
else {
validate45.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(!pattern42.test(data3)){
validate45.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/pattern",keyword:"pattern",params:{pattern: "^[0-9a-f]{64}$"},message:"must match pattern \""+"^[0-9a-f]{64}$"+"\""}];
return false;
}
}
else {
validate45.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate45.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(!pattern5.test(data4)){
validate45.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
else {
validate45.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
const _errs11 = errors;
if("artworkDetail" !== data.pageKey){
validate45.errors = [{instancePath:instancePath+"/pageKey",schemaPath:"#/properties/pageKey/const",keyword:"const",params:{allowedValue: "artworkDetail"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs11 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.theme !== undefined){
const _errs12 = errors;
if(!(validate46(data.theme, {instancePath:instancePath+"/theme",parentData:data,parentDataProperty:"theme",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
errors = vErrors.length;
}
var valid0 = _errs12 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.fontFiles !== undefined){
let data7 = data.fontFiles;
const _errs13 = errors;
if(errors === _errs13){
if(Array.isArray(data7)){
if(data7.length > 216){
validate45.errors = [{instancePath:instancePath+"/fontFiles",schemaPath:"#/properties/fontFiles/maxItems",keyword:"maxItems",params:{limit: 216},message:"must NOT have more than 216 items"}];
return false;
}
else {
var valid1 = true;
const len0 = data7.length;
for(let i0=0; i0<len0; i0++){
const _errs15 = errors;
if(!(validate48(data7[i0], {instancePath:instancePath+"/fontFiles/" + i0,parentData:data7,parentDataProperty:i0,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate48.errors : vErrors.concat(validate48.errors);
errors = vErrors.length;
}
var valid1 = _errs15 === errors;
if(!valid1){
break;
}
}
}
}
else {
validate45.errors = [{instancePath:instancePath+"/fontFiles",schemaPath:"#/properties/fontFiles/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs13 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.sections !== undefined){
let data9 = data.sections;
const _errs16 = errors;
if(errors === _errs16){
if(Array.isArray(data9)){
if(data9.length > 1){
validate45.errors = [{instancePath:instancePath+"/sections",schemaPath:"#/properties/sections/maxItems",keyword:"maxItems",params:{limit: 1},message:"must NOT have more than 1 items"}];
return false;
}
else {
if(data9.length < 1){
validate45.errors = [{instancePath:instancePath+"/sections",schemaPath:"#/properties/sections/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"}];
return false;
}
else {
var valid2 = true;
const len1 = data9.length;
for(let i1=0; i1<len1; i1++){
let data10 = data9[i1];
const _errs18 = errors;
const _errs19 = errors;
if(errors === _errs19){
if(data10 && typeof data10 == "object" && !Array.isArray(data10)){
let missing1;
if((((((data10.id === undefined) && (missing1 = "id")) || ((data10.type === undefined) && (missing1 = "type"))) || ((data10.schemaVersion === undefined) && (missing1 = "schemaVersion"))) || ((data10.variant === undefined) && (missing1 = "variant"))) || ((data10.props === undefined) && (missing1 = "props"))){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs21 = errors;
for(const key1 in data10){
if(!(((((key1 === "id") || (key1 === "type")) || (key1 === "schemaVersion")) || (key1 === "variant")) || (key1 === "props"))){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs21 === errors){
if(data10.id !== undefined){
let data11 = data10.id;
const _errs22 = errors;
if(errors === _errs22){
if(errors === _errs22){
if(typeof data11 === "string"){
if(!(formats0.test(data11))){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/id",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/id",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid4 = _errs22 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data10.type !== undefined){
const _errs24 = errors;
if("artworkDetails" !== data10.type){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/type",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/type/const",keyword:"const",params:{allowedValue: "artworkDetails"},message:"must be equal to constant"}];
return false;
}
var valid4 = _errs24 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data10.schemaVersion !== undefined){
const _errs25 = errors;
if(1 !== data10.schemaVersion){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/schemaVersion",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/schemaVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid4 = _errs25 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data10.variant !== undefined){
let data14 = data10.variant;
const _errs26 = errors;
if(typeof data14 !== "string"){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/variant",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/variant/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(data14 === "standard")){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/variant",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/variant/enum",keyword:"enum",params:{allowedValues: schema69.properties.variant.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid4 = _errs26 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data10.props !== undefined){
let data15 = data10.props;
const _errs28 = errors;
if(errors === _errs28){
if(data15 && typeof data15 == "object" && !Array.isArray(data15)){
for(const key2 in data15){
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/props",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/props/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
else {
validate45.errors = [{instancePath:instancePath+"/sections/" + i1+"/props",schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/properties/props/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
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
validate45.errors = [{instancePath:instancePath+"/sections/" + i1,schemaPath:"#/$defs/ArtworkDocumentEssentialPresentation/$defs/ResolvedPresentationArtworkDetailsSection/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid2 = _errs18 === errors;
if(!valid2){
break;
}
}
}
}
}
else {
validate45.errors = [{instancePath:instancePath+"/sections",schemaPath:"#/properties/sections/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid0 = _errs16 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.metaDescription !== undefined){
let data16 = data.metaDescription;
const _errs31 = errors;
if(errors === _errs31){
if(typeof data16 === "string"){
if(func2(data16) > 320){
validate45.errors = [{instancePath:instancePath+"/metaDescription",schemaPath:"#/properties/metaDescription/maxLength",keyword:"maxLength",params:{limit: 320},message:"must NOT have more than 320 characters"}];
return false;
}
else {
if(func2(data16) < 1){
validate45.errors = [{instancePath:instancePath+"/metaDescription",schemaPath:"#/properties/metaDescription/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate45.errors = [{instancePath:instancePath+"/metaDescription",schemaPath:"#/properties/metaDescription/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs31 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.loader !== undefined){
let data17 = data.loader;
const _errs33 = errors;
const _errs34 = errors;
let valid5 = false;
const _errs35 = errors;
if(!(validate48(data17, {instancePath:instancePath+"/loader",parentData:data,parentDataProperty:"loader",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate48.errors : vErrors.concat(validate48.errors);
errors = vErrors.length;
}
var _valid0 = _errs35 === errors;
valid5 = valid5 || _valid0;
const _errs36 = errors;
if(data17 !== null){
const err0 = {instancePath:instancePath+"/loader",schemaPath:"#/properties/loader/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
var _valid0 = _errs36 === errors;
valid5 = valid5 || _valid0;
if(!valid5){
const err1 = {instancePath:instancePath+"/loader",schemaPath:"#/properties/loader/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate45.errors = vErrors;
return false;
}
else {
errors = _errs34;
if(vErrors !== null){
if(_errs34){
vErrors.length = _errs34;
}
else {
vErrors = null;
}
}
}
var valid0 = _errs33 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.metaTitle !== undefined){
let data18 = data.metaTitle;
const _errs38 = errors;
if(errors === _errs38){
if(typeof data18 === "string"){
if(func2(data18) > 160){
validate45.errors = [{instancePath:instancePath+"/metaTitle",schemaPath:"#/properties/metaTitle/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data18) < 1){
validate45.errors = [{instancePath:instancePath+"/metaTitle",schemaPath:"#/properties/metaTitle/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate45.errors = [{instancePath:instancePath+"/metaTitle",schemaPath:"#/properties/metaTitle/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs38 === errors;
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
else {
validate45.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate45.errors = vErrors;
return errors === 0;
}
validate45.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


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
if((((((((((((((((((((data.schemaVersion === undefined) && (missing0 = "schemaVersion")) || ((data.scope === undefined) && (missing0 = "scope"))) || ((data.siteId === undefined) && (missing0 = "siteId"))) || ((data.dataNamespace === undefined) && (missing0 = "dataNamespace"))) || ((data.locale === undefined) && (missing0 = "locale"))) || ((data.catalogueId === undefined) && (missing0 = "catalogueId"))) || ((data.profileId === undefined) && (missing0 = "profileId"))) || ((data.manifestFingerprint === undefined) && (missing0 = "manifestFingerprint"))) || ((data.releaseId === undefined) && (missing0 = "releaseId"))) || ((data.catalogRevision === undefined) && (missing0 = "catalogRevision"))) || ((data.addressRevision === undefined) && (missing0 = "addressRevision"))) || ((data.mode === undefined) && (missing0 = "mode"))) || ((data.contextProof === undefined) && (missing0 = "contextProof"))) || ((data.artworkProof === undefined) && (missing0 = "artworkProof"))) || ((data.siteContent === undefined) && (missing0 = "siteContent"))) || ((data.experience === undefined) && (missing0 = "experience"))) || ((data.essentialPresentation === undefined) && (missing0 = "essentialPresentation"))) || ((data.loaderPreview === undefined) && (missing0 = "loaderPreview"))) || ((data.supplemental === undefined) && (missing0 = "supplemental"))){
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
let data0 = data.schemaVersion;
const _errs2 = errors;
if(!(((typeof data0 == "number") && (!(data0 % 1) && !isNaN(data0))) && (isFinite(data0)))){
validate21.errors = [{instancePath:instancePath+"/schemaVersion",schemaPath:"#/properties/schemaVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(1 !== data0){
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
const _errs4 = errors;
if("public" !== data.scope){
validate21.errors = [{instancePath:instancePath+"/scope",schemaPath:"#/properties/scope/const",keyword:"const",params:{allowedValue: "public"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs4 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.siteId !== undefined){
let data2 = data.siteId;
const _errs5 = errors;
if(errors === _errs5){
if(errors === _errs5){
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
var valid0 = _errs5 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.dataNamespace !== undefined){
let data3 = data.dataNamespace;
const _errs7 = errors;
if(errors === _errs7){
if(typeof data3 === "string"){
if(func2(data3) > 64){
validate21.errors = [{instancePath:instancePath+"/dataNamespace",schemaPath:"#/properties/dataNamespace/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
else {
if(func2(data3) < 64){
validate21.errors = [{instancePath:instancePath+"/dataNamespace",schemaPath:"#/properties/dataNamespace/minLength",keyword:"minLength",params:{limit: 64},message:"must NOT have fewer than 64 characters"}];
return false;
}
else {
if(!pattern4.test(data3)){
validate21.errors = [{instancePath:instancePath+"/dataNamespace",schemaPath:"#/properties/dataNamespace/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""}];
return false;
}
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/dataNamespace",schemaPath:"#/properties/dataNamespace/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
validate21.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(func2(data4) < 2){
validate21.errors = [{instancePath:instancePath+"/locale",schemaPath:"#/properties/locale/minLength",keyword:"minLength",params:{limit: 2},message:"must NOT have fewer than 2 characters"}];
return false;
}
else {
if(!pattern5.test(data4)){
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
var valid0 = _errs9 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.catalogueId !== undefined){
let data5 = data.catalogueId;
const _errs11 = errors;
const _errs12 = errors;
if(errors === _errs12){
if(typeof data5 === "string"){
if(func2(data5) > 160){
validate21.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/$defs/ArtworkDocumentCatalogue/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data5) < 1){
validate21.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/$defs/ArtworkDocumentCatalogue/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/catalogueId",schemaPath:"#/$defs/ArtworkDocumentCatalogue/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs11 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.profileId !== undefined){
let data6 = data.profileId;
const _errs14 = errors;
if(errors === _errs14){
if(typeof data6 === "string"){
if(func2(data6) > 64){
validate21.errors = [{instancePath:instancePath+"/profileId",schemaPath:"#/properties/profileId/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
else {
if(func2(data6) < 1){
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
var valid0 = _errs14 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.manifestFingerprint !== undefined){
let data7 = data.manifestFingerprint;
const _errs16 = errors;
if(errors === _errs16){
if(typeof data7 === "string"){
if(func2(data7) > 64){
validate21.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
else {
if(func2(data7) < 64){
validate21.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/minLength",keyword:"minLength",params:{limit: 64},message:"must NOT have fewer than 64 characters"}];
return false;
}
else {
if(!pattern4.test(data7)){
validate21.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""}];
return false;
}
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/manifestFingerprint",schemaPath:"#/properties/manifestFingerprint/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs16 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.releaseId !== undefined){
let data8 = data.releaseId;
const _errs18 = errors;
if(errors === _errs18){
if(errors === _errs18){
if(typeof data8 === "string"){
if(!(formats0.test(data8))){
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
var valid0 = _errs18 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.catalogRevision !== undefined){
let data9 = data.catalogRevision;
const _errs20 = errors;
if(errors === _errs20){
if(typeof data9 === "string"){
if(func2(data9) > 30){
validate21.errors = [{instancePath:instancePath+"/catalogRevision",schemaPath:"#/properties/catalogRevision/maxLength",keyword:"maxLength",params:{limit: 30},message:"must NOT have more than 30 characters"}];
return false;
}
else {
if(!pattern7.test(data9)){
validate21.errors = [{instancePath:instancePath+"/catalogRevision",schemaPath:"#/properties/catalogRevision/pattern",keyword:"pattern",params:{pattern: "^(0|[1-9][0-9]{0,29})$"},message:"must match pattern \""+"^(0|[1-9][0-9]{0,29})$"+"\""}];
return false;
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/catalogRevision",schemaPath:"#/properties/catalogRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs20 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.addressRevision !== undefined){
let data10 = data.addressRevision;
const _errs22 = errors;
if(errors === _errs22){
if(typeof data10 === "string"){
if(func2(data10) > 30){
validate21.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/maxLength",keyword:"maxLength",params:{limit: 30},message:"must NOT have more than 30 characters"}];
return false;
}
else {
if(!pattern7.test(data10)){
validate21.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/pattern",keyword:"pattern",params:{pattern: "^(0|[1-9][0-9]{0,29})$"},message:"must match pattern \""+"^(0|[1-9][0-9]{0,29})$"+"\""}];
return false;
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/addressRevision",schemaPath:"#/properties/addressRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs22 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.mode !== undefined){
let data11 = data.mode;
const _errs24 = errors;
if(!(((data11 === "prepared") || (data11 === "fresh")) || (data11 === "mixed"))){
validate21.errors = [{instancePath:instancePath+"/mode",schemaPath:"#/properties/mode/enum",keyword:"enum",params:{allowedValues: schema32.properties.mode.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid0 = _errs24 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.contextProof !== undefined){
let data12 = data.contextProof;
const _errs25 = errors;
if(errors === _errs25){
if(typeof data12 === "string"){
if(func2(data12) > 64){
validate21.errors = [{instancePath:instancePath+"/contextProof",schemaPath:"#/properties/contextProof/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
else {
if(func2(data12) < 64){
validate21.errors = [{instancePath:instancePath+"/contextProof",schemaPath:"#/properties/contextProof/minLength",keyword:"minLength",params:{limit: 64},message:"must NOT have fewer than 64 characters"}];
return false;
}
else {
if(!pattern4.test(data12)){
validate21.errors = [{instancePath:instancePath+"/contextProof",schemaPath:"#/properties/contextProof/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""}];
return false;
}
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/contextProof",schemaPath:"#/properties/contextProof/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs25 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.artworkProof !== undefined){
let data13 = data.artworkProof;
const _errs27 = errors;
if(errors === _errs27){
if(typeof data13 === "string"){
if(func2(data13) > 64){
validate21.errors = [{instancePath:instancePath+"/artworkProof",schemaPath:"#/properties/artworkProof/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
else {
if(func2(data13) < 64){
validate21.errors = [{instancePath:instancePath+"/artworkProof",schemaPath:"#/properties/artworkProof/minLength",keyword:"minLength",params:{limit: 64},message:"must NOT have fewer than 64 characters"}];
return false;
}
else {
if(!pattern4.test(data13)){
validate21.errors = [{instancePath:instancePath+"/artworkProof",schemaPath:"#/properties/artworkProof/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""}];
return false;
}
}
}
}
else {
validate21.errors = [{instancePath:instancePath+"/artworkProof",schemaPath:"#/properties/artworkProof/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid0 = _errs27 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.siteContent !== undefined){
const _errs29 = errors;
if(!(validate22(data.siteContent, {instancePath:instancePath+"/siteContent",parentData:data,parentDataProperty:"siteContent",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate22.errors : vErrors.concat(validate22.errors);
errors = vErrors.length;
}
var valid0 = _errs29 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.experience !== undefined){
const _errs30 = errors;
if(!(validate32(data.experience, {instancePath:instancePath+"/experience",parentData:data,parentDataProperty:"experience",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate32.errors : vErrors.concat(validate32.errors);
errors = vErrors.length;
}
var valid0 = _errs30 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.essentialPresentation !== undefined){
const _errs31 = errors;
if(!(validate45(data.essentialPresentation, {instancePath:instancePath+"/essentialPresentation",parentData:data,parentDataProperty:"essentialPresentation",rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate45.errors : vErrors.concat(validate45.errors);
errors = vErrors.length;
}
var valid0 = _errs31 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.loaderPreview !== undefined){
let data17 = data.loaderPreview;
const _errs32 = errors;
const _errs33 = errors;
let valid2 = false;
const _errs34 = errors;
const _errs35 = errors;
if(errors === _errs35){
if(data17 && typeof data17 == "object" && !Array.isArray(data17)){
let missing1;
if(((((((data17.assetId === undefined) && (missing1 = "assetId")) || ((data17.version === undefined) && (missing1 = "version"))) || ((data17.width === undefined) && (missing1 = "width"))) || ((data17.height === undefined) && (missing1 = "height"))) || ((data17.byteSize === undefined) && (missing1 = "byteSize"))) || ((data17.path === undefined) && (missing1 = "path"))){
const err0 = {instancePath:instancePath+"/loaderPreview",schemaPath:"#/$defs/ArtworkLoaderDescriptor/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs37 = errors;
for(const key1 in data17){
if(!((((((key1 === "assetId") || (key1 === "version")) || (key1 === "width")) || (key1 === "height")) || (key1 === "byteSize")) || (key1 === "path"))){
const err1 = {instancePath:instancePath+"/loaderPreview",schemaPath:"#/$defs/ArtworkLoaderDescriptor/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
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
if(_errs37 === errors){
if(data17.assetId !== undefined){
let data18 = data17.assetId;
const _errs38 = errors;
if(errors === _errs38){
if(errors === _errs38){
if(typeof data18 === "string"){
if(!(formats0.test(data18))){
const err2 = {instancePath:instancePath+"/loaderPreview/assetId",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/assetId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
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
const err3 = {instancePath:instancePath+"/loaderPreview/assetId",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/assetId/type",keyword:"type",params:{type: "string"},message:"must be string"};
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
var valid4 = _errs38 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data17.version !== undefined){
let data19 = data17.version;
const _errs40 = errors;
if(errors === _errs40){
if(typeof data19 === "string"){
if(func2(data19) > 64){
const err4 = {instancePath:instancePath+"/loaderPreview/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
else {
if(func2(data19) < 64){
const err5 = {instancePath:instancePath+"/loaderPreview/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/minLength",keyword:"minLength",params:{limit: 64},message:"must NOT have fewer than 64 characters"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
else {
if(!pattern4.test(data19)){
const err6 = {instancePath:instancePath+"/loaderPreview/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""};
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
else {
const err7 = {instancePath:instancePath+"/loaderPreview/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err7];
}
else {
vErrors.push(err7);
}
errors++;
}
}
var valid4 = _errs40 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data17.width !== undefined){
let data20 = data17.width;
const _errs42 = errors;
if(!(((typeof data20 == "number") && (!(data20 % 1) && !isNaN(data20))) && (isFinite(data20)))){
const err8 = {instancePath:instancePath+"/loaderPreview/width",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
if(errors === _errs42){
if((typeof data20 == "number") && (isFinite(data20))){
if(data20 > 9007199254740991 || isNaN(data20)){
const err9 = {instancePath:instancePath+"/loaderPreview/width",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err9];
}
else {
vErrors.push(err9);
}
errors++;
}
else {
if(data20 < 1 || isNaN(data20)){
const err10 = {instancePath:instancePath+"/loaderPreview/width",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
}
var valid4 = _errs42 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data17.height !== undefined){
let data21 = data17.height;
const _errs44 = errors;
if(!(((typeof data21 == "number") && (!(data21 % 1) && !isNaN(data21))) && (isFinite(data21)))){
const err11 = {instancePath:instancePath+"/loaderPreview/height",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
if(errors === _errs44){
if((typeof data21 == "number") && (isFinite(data21))){
if(data21 > 9007199254740991 || isNaN(data21)){
const err12 = {instancePath:instancePath+"/loaderPreview/height",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
else {
if(data21 < 1 || isNaN(data21)){
const err13 = {instancePath:instancePath+"/loaderPreview/height",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
}
var valid4 = _errs44 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data17.byteSize !== undefined){
let data22 = data17.byteSize;
const _errs46 = errors;
if(!(((typeof data22 == "number") && (!(data22 % 1) && !isNaN(data22))) && (isFinite(data22)))){
const err14 = {instancePath:instancePath+"/loaderPreview/byteSize",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"};
if(vErrors === null){
vErrors = [err14];
}
else {
vErrors.push(err14);
}
errors++;
}
if(errors === _errs46){
if((typeof data22 == "number") && (isFinite(data22))){
if(data22 > 81920 || isNaN(data22)){
const err15 = {instancePath:instancePath+"/loaderPreview/byteSize",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/byteSize/maximum",keyword:"maximum",params:{comparison: "<=", limit: 81920},message:"must be <= 81920"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
else {
if(data22 < 1 || isNaN(data22)){
const err16 = {instancePath:instancePath+"/loaderPreview/byteSize",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"};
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
var valid4 = _errs46 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data17.path !== undefined){
let data23 = data17.path;
const _errs48 = errors;
if(errors === _errs48){
if(typeof data23 === "string"){
if(func2(data23) > 122){
const err17 = {instancePath:instancePath+"/loaderPreview/path",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/path/maxLength",keyword:"maxLength",params:{limit: 122},message:"must NOT have more than 122 characters"};
if(vErrors === null){
vErrors = [err17];
}
else {
vErrors.push(err17);
}
errors++;
}
else {
if(!pattern77.test(data23)){
const err18 = {instancePath:instancePath+"/loaderPreview/path",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/path/pattern",keyword:"pattern",params:{pattern: "^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$"},message:"must match pattern \""+"^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$"+"\""};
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
else {
const err19 = {instancePath:instancePath+"/loaderPreview/path",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err19];
}
else {
vErrors.push(err19);
}
errors++;
}
}
var valid4 = _errs48 === errors;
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
else {
const err20 = {instancePath:instancePath+"/loaderPreview",schemaPath:"#/$defs/ArtworkLoaderDescriptor/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err20];
}
else {
vErrors.push(err20);
}
errors++;
}
}
var _valid0 = _errs34 === errors;
valid2 = valid2 || _valid0;
const _errs50 = errors;
if(data17 !== null){
const err21 = {instancePath:instancePath+"/loaderPreview",schemaPath:"#/properties/loaderPreview/anyOf/1/type",keyword:"type",params:{type: "null"},message:"must be null"};
if(vErrors === null){
vErrors = [err21];
}
else {
vErrors.push(err21);
}
errors++;
}
var _valid0 = _errs50 === errors;
valid2 = valid2 || _valid0;
if(!valid2){
const err22 = {instancePath:instancePath+"/loaderPreview",schemaPath:"#/properties/loaderPreview/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err22];
}
else {
vErrors.push(err22);
}
errors++;
validate21.errors = vErrors;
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
if(data.supplemental !== undefined){
const _errs52 = errors;
if("not_requested" !== data.supplemental){
validate21.errors = [{instancePath:instancePath+"/supplemental",schemaPath:"#/properties/supplemental/const",keyword:"const",params:{allowedValue: "not_requested"},message:"must be equal to constant"}];
return false;
}
var valid0 = _errs52 === errors;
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

export const validateArtworkDocumentCapabilityShape = validate53;
const schema71 = {"$ref":"#/$defs/ArtworkDocumentCapability","$defs":{"ArtworkDocumentCapability":{"type":"object","additionalProperties":false,"properties":{"contractVersion":{"const":1,"type":"integer"},"reader":{"enum":["available","disabled","schema_not_admitted"]},"preparedSupported":{"type":"boolean"},"supportedDocumentContracts":{"type":"array","items":{"type":"integer","const":1},"maxItems":1},"loaderSupported":{"type":"boolean"}},"required":["contractVersion","reader","preparedSupported","supportedDocumentContracts"],"allOf":[{"if":{"properties":{"reader":{"const":"available"}}},"then":{"properties":{"supportedDocumentContracts":{"minItems":1}}},"else":{"properties":{"supportedDocumentContracts":{"maxItems":0}}}}]}}};
const schema72 = {"type":"object","additionalProperties":false,"properties":{"contractVersion":{"const":1,"type":"integer"},"reader":{"enum":["available","disabled","schema_not_admitted"]},"preparedSupported":{"type":"boolean"},"supportedDocumentContracts":{"type":"array","items":{"type":"integer","const":1},"maxItems":1},"loaderSupported":{"type":"boolean"}},"required":["contractVersion","reader","preparedSupported","supportedDocumentContracts"],"allOf":[{"if":{"properties":{"reader":{"const":"available"}}},"then":{"properties":{"supportedDocumentContracts":{"minItems":1}}},"else":{"properties":{"supportedDocumentContracts":{"maxItems":0}}}}]};

function validate53(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate53.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
const _errs3 = errors;
let valid2 = true;
const _errs4 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.reader !== undefined){
if("available" !== data.reader){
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
var _valid0 = _errs4 === errors;
errors = _errs3;
if(vErrors !== null){
if(_errs3){
vErrors.length = _errs3;
}
else {
vErrors = null;
}
}
let ifClause0;
if(_valid0){
const _errs6 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.supportedDocumentContracts !== undefined){
let data1 = data.supportedDocumentContracts;
if(Array.isArray(data1)){
if(data1.length < 1){
validate53.errors = [{instancePath:instancePath+"/supportedDocumentContracts",schemaPath:"#/$defs/ArtworkDocumentCapability/allOf/0/then/properties/supportedDocumentContracts/minItems",keyword:"minItems",params:{limit: 1},message:"must NOT have fewer than 1 items"}];
return false;
}
}
}
}
var _valid0 = _errs6 === errors;
valid2 = _valid0;
if(valid2){
var props0 = {};
props0.supportedDocumentContracts = true;
props0.reader = true;
}
ifClause0 = "then";
}
else {
const _errs8 = errors;
if(data && typeof data == "object" && !Array.isArray(data)){
if(data.supportedDocumentContracts !== undefined){
let data2 = data.supportedDocumentContracts;
if(Array.isArray(data2)){
if(data2.length > 0){
validate53.errors = [{instancePath:instancePath+"/supportedDocumentContracts",schemaPath:"#/$defs/ArtworkDocumentCapability/allOf/0/else/properties/supportedDocumentContracts/maxItems",keyword:"maxItems",params:{limit: 0},message:"must NOT have more than 0 items"}];
return false;
}
}
}
}
var _valid0 = _errs8 === errors;
valid2 = _valid0;
if(valid2){
if(props0 !== true){
props0 = props0 || {};
props0.supportedDocumentContracts = true;
}
}
ifClause0 = "else";
}
if(!valid2){
const err1 = {instancePath,schemaPath:"#/$defs/ArtworkDocumentCapability/allOf/0/if",keyword:"if",params:{failingKeyword: ifClause0},message:"must match \""+ifClause0+"\" schema"};
if(vErrors === null){
vErrors = [err1];
}
else {
vErrors.push(err1);
}
errors++;
validate53.errors = vErrors;
return false;
}
if(errors === _errs0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((data.contractVersion === undefined) && (missing0 = "contractVersion")) || ((data.reader === undefined) && (missing0 = "reader"))) || ((data.preparedSupported === undefined) && (missing0 = "preparedSupported"))) || ((data.supportedDocumentContracts === undefined) && (missing0 = "supportedDocumentContracts"))){
validate53.errors = [{instancePath,schemaPath:"#/$defs/ArtworkDocumentCapability/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs10 = errors;
for(const key0 in data){
if(!(((((key0 === "contractVersion") || (key0 === "reader")) || (key0 === "preparedSupported")) || (key0 === "supportedDocumentContracts")) || (key0 === "loaderSupported"))){
validate53.errors = [{instancePath,schemaPath:"#/$defs/ArtworkDocumentCapability/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data.contractVersion !== undefined){
let data3 = data.contractVersion;
const _errs11 = errors;
if(!(((typeof data3 == "number") && (!(data3 % 1) && !isNaN(data3))) && (isFinite(data3)))){
validate53.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/$defs/ArtworkDocumentCapability/properties/contractVersion/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(1 !== data3){
validate53.errors = [{instancePath:instancePath+"/contractVersion",schemaPath:"#/$defs/ArtworkDocumentCapability/properties/contractVersion/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid6 = _errs11 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.reader !== undefined){
let data4 = data.reader;
const _errs13 = errors;
if(!(((data4 === "available") || (data4 === "disabled")) || (data4 === "schema_not_admitted"))){
validate53.errors = [{instancePath:instancePath+"/reader",schemaPath:"#/$defs/ArtworkDocumentCapability/properties/reader/enum",keyword:"enum",params:{allowedValues: schema72.properties.reader.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid6 = _errs13 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.preparedSupported !== undefined){
const _errs14 = errors;
if(typeof data.preparedSupported !== "boolean"){
validate53.errors = [{instancePath:instancePath+"/preparedSupported",schemaPath:"#/$defs/ArtworkDocumentCapability/properties/preparedSupported/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
}
var valid6 = _errs14 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.supportedDocumentContracts !== undefined){
let data6 = data.supportedDocumentContracts;
const _errs16 = errors;
if(errors === _errs16){
if(Array.isArray(data6)){
if(data6.length > 1){
validate53.errors = [{instancePath:instancePath+"/supportedDocumentContracts",schemaPath:"#/$defs/ArtworkDocumentCapability/properties/supportedDocumentContracts/maxItems",keyword:"maxItems",params:{limit: 1},message:"must NOT have more than 1 items"}];
return false;
}
else {
var valid7 = true;
const len0 = data6.length;
for(let i0=0; i0<len0; i0++){
let data7 = data6[i0];
const _errs18 = errors;
if(!(((typeof data7 == "number") && (!(data7 % 1) && !isNaN(data7))) && (isFinite(data7)))){
validate53.errors = [{instancePath:instancePath+"/supportedDocumentContracts/" + i0,schemaPath:"#/$defs/ArtworkDocumentCapability/properties/supportedDocumentContracts/items/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(1 !== data7){
validate53.errors = [{instancePath:instancePath+"/supportedDocumentContracts/" + i0,schemaPath:"#/$defs/ArtworkDocumentCapability/properties/supportedDocumentContracts/items/const",keyword:"const",params:{allowedValue: 1},message:"must be equal to constant"}];
return false;
}
var valid7 = _errs18 === errors;
if(!valid7){
break;
}
}
}
}
else {
validate53.errors = [{instancePath:instancePath+"/supportedDocumentContracts",schemaPath:"#/$defs/ArtworkDocumentCapability/properties/supportedDocumentContracts/type",keyword:"type",params:{type: "array"},message:"must be array"}];
return false;
}
}
var valid6 = _errs16 === errors;
}
else {
var valid6 = true;
}
if(valid6){
if(data.loaderSupported !== undefined){
const _errs20 = errors;
if(typeof data.loaderSupported !== "boolean"){
validate53.errors = [{instancePath:instancePath+"/loaderSupported",schemaPath:"#/$defs/ArtworkDocumentCapability/properties/loaderSupported/type",keyword:"type",params:{type: "boolean"},message:"must be boolean"}];
return false;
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
}
}
}
else {
validate53.errors = [{instancePath,schemaPath:"#/$defs/ArtworkDocumentCapability/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate53.errors = vErrors;
return errors === 0;
}
validate53.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

export const validateArtworkDocumentErrorShape = validate54;
const schema73 = {"$ref":"#/$defs/ArtworkDocumentError","$defs":{"ArtworkDocumentHttpError":{"type":"object","additionalProperties":false,"required":["error"],"properties":{"error":{"type":"object","additionalProperties":false,"required":["code","message","requestId"],"properties":{"code":{"type":"string"},"message":{"type":"string"},"requestId":{"type":"string","format":"uuid"},"details":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["field","reason"],"properties":{"field":{"type":"string"},"reason":{"type":"string"}}}}}}},"example":{"error":{"code":"not_found","message":"Ressource introuvable.","requestId":"33333333-3333-4333-8333-333333333333"}}},"ArtworkDocumentLanguageError":{"type":"object","additionalProperties":false,"properties":{"error":{"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","maxLength":100},"message":{"type":"string","maxLength":500},"requestId":{"type":"string","format":"uuid"},"operationId":{"type":"string","format":"uuid"},"details":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7"},"maxItems":64}},"required":["code","message","requestId"]}},"required":["error"],"$defs":{"Le44cfbfb4e636a3945edfed7":{"type":"object","additionalProperties":false,"properties":{"field":{"type":"string","maxLength":200},"reason":{"type":"string","maxLength":100},"languageId":{"type":"string","format":"uuid"},"family":{"type":"string","enum":["interface","legal_site","presentation","artwork","team","editorial","taxonomy","form","commerce_product","delivery","commerce_legal","link_in_bio","notification"]},"ownerId":{"type":"string","minLength":1,"maxLength":160},"sourceVersionId":{"type":"string","minLength":1,"maxLength":160},"correctionPath":{"type":"string","pattern":"^/(?!/)[^\\r\\n]*$","maxLength":2048}},"required":["field","reason"]}}},"ArtworkDocumentError":{"anyOf":[{"$ref":"#/$defs/ArtworkDocumentHttpError"},{"$ref":"#/$defs/ArtworkDocumentLanguageError"}]}}};
const schema74 = {"anyOf":[{"$ref":"#/$defs/ArtworkDocumentHttpError"},{"$ref":"#/$defs/ArtworkDocumentLanguageError"}]};
const schema75 = {"type":"object","additionalProperties":false,"required":["error"],"properties":{"error":{"type":"object","additionalProperties":false,"required":["code","message","requestId"],"properties":{"code":{"type":"string"},"message":{"type":"string"},"requestId":{"type":"string","format":"uuid"},"details":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["field","reason"],"properties":{"field":{"type":"string"},"reason":{"type":"string"}}}}}}},"example":{"error":{"code":"not_found","message":"Ressource introuvable.","requestId":"33333333-3333-4333-8333-333333333333"}}};
const schema76 = {"type":"object","additionalProperties":false,"properties":{"error":{"type":"object","additionalProperties":false,"properties":{"code":{"type":"string","maxLength":100},"message":{"type":"string","maxLength":500},"requestId":{"type":"string","format":"uuid"},"operationId":{"type":"string","format":"uuid"},"details":{"type":"array","items":{"$ref":"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7"},"maxItems":64}},"required":["code","message","requestId"]}},"required":["error"],"$defs":{"Le44cfbfb4e636a3945edfed7":{"type":"object","additionalProperties":false,"properties":{"field":{"type":"string","maxLength":200},"reason":{"type":"string","maxLength":100},"languageId":{"type":"string","format":"uuid"},"family":{"type":"string","enum":["interface","legal_site","presentation","artwork","team","editorial","taxonomy","form","commerce_product","delivery","commerce_legal","link_in_bio","notification"]},"ownerId":{"type":"string","minLength":1,"maxLength":160},"sourceVersionId":{"type":"string","minLength":1,"maxLength":160},"correctionPath":{"type":"string","pattern":"^/(?!/)[^\\r\\n]*$","maxLength":2048}},"required":["field","reason"]}}};
const schema77 = {"type":"object","additionalProperties":false,"properties":{"field":{"type":"string","maxLength":200},"reason":{"type":"string","maxLength":100},"languageId":{"type":"string","format":"uuid"},"family":{"type":"string","enum":["interface","legal_site","presentation","artwork","team","editorial","taxonomy","form","commerce_product","delivery","commerce_legal","link_in_bio","notification"]},"ownerId":{"type":"string","minLength":1,"maxLength":160},"sourceVersionId":{"type":"string","minLength":1,"maxLength":160},"correctionPath":{"type":"string","pattern":"^/(?!/)[^\\r\\n]*$","maxLength":2048}},"required":["field","reason"]};
const pattern78 = new RegExp("^/(?!/)[^\\r\\n]*$", "u");

function validate56(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate56.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(errors === 0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((data.error === undefined) && (missing0 = "error")){
validate56.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(key0 === "error")){
validate56.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.error !== undefined){
let data0 = data.error;
const _errs2 = errors;
if(errors === _errs2){
if(data0 && typeof data0 == "object" && !Array.isArray(data0)){
let missing1;
if((((data0.code === undefined) && (missing1 = "code")) || ((data0.message === undefined) && (missing1 = "message"))) || ((data0.requestId === undefined) && (missing1 = "requestId"))){
validate56.errors = [{instancePath:instancePath+"/error",schemaPath:"#/properties/error/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs4 = errors;
for(const key1 in data0){
if(!(((((key1 === "code") || (key1 === "message")) || (key1 === "requestId")) || (key1 === "operationId")) || (key1 === "details"))){
validate56.errors = [{instancePath:instancePath+"/error",schemaPath:"#/properties/error/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs4 === errors){
if(data0.code !== undefined){
let data1 = data0.code;
const _errs5 = errors;
if(errors === _errs5){
if(typeof data1 === "string"){
if(func2(data1) > 100){
validate56.errors = [{instancePath:instancePath+"/error/code",schemaPath:"#/properties/error/properties/code/maxLength",keyword:"maxLength",params:{limit: 100},message:"must NOT have more than 100 characters"}];
return false;
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/code",schemaPath:"#/properties/error/properties/code/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs5 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data0.message !== undefined){
let data2 = data0.message;
const _errs7 = errors;
if(errors === _errs7){
if(typeof data2 === "string"){
if(func2(data2) > 500){
validate56.errors = [{instancePath:instancePath+"/error/message",schemaPath:"#/properties/error/properties/message/maxLength",keyword:"maxLength",params:{limit: 500},message:"must NOT have more than 500 characters"}];
return false;
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/message",schemaPath:"#/properties/error/properties/message/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs7 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data0.requestId !== undefined){
let data3 = data0.requestId;
const _errs9 = errors;
if(errors === _errs9){
if(errors === _errs9){
if(typeof data3 === "string"){
if(!(formats0.test(data3))){
validate56.errors = [{instancePath:instancePath+"/error/requestId",schemaPath:"#/properties/error/properties/requestId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/requestId",schemaPath:"#/properties/error/properties/requestId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid1 = _errs9 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data0.operationId !== undefined){
let data4 = data0.operationId;
const _errs11 = errors;
if(errors === _errs11){
if(errors === _errs11){
if(typeof data4 === "string"){
if(!(formats0.test(data4))){
validate56.errors = [{instancePath:instancePath+"/error/operationId",schemaPath:"#/properties/error/properties/operationId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/operationId",schemaPath:"#/properties/error/properties/operationId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
if(data0.details !== undefined){
let data5 = data0.details;
const _errs13 = errors;
if(errors === _errs13){
if(Array.isArray(data5)){
if(data5.length > 64){
validate56.errors = [{instancePath:instancePath+"/error/details",schemaPath:"#/properties/error/properties/details/maxItems",keyword:"maxItems",params:{limit: 64},message:"must NOT have more than 64 items"}];
return false;
}
else {
var valid2 = true;
const len0 = data5.length;
for(let i0=0; i0<len0; i0++){
let data6 = data5[i0];
const _errs15 = errors;
const _errs16 = errors;
if(errors === _errs16){
if(data6 && typeof data6 == "object" && !Array.isArray(data6)){
let missing2;
if(((data6.field === undefined) && (missing2 = "field")) || ((data6.reason === undefined) && (missing2 = "reason"))){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0,schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs18 = errors;
for(const key2 in data6){
if(!(((((((key2 === "field") || (key2 === "reason")) || (key2 === "languageId")) || (key2 === "family")) || (key2 === "ownerId")) || (key2 === "sourceVersionId")) || (key2 === "correctionPath"))){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0,schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs18 === errors){
if(data6.field !== undefined){
let data7 = data6.field;
const _errs19 = errors;
if(errors === _errs19){
if(typeof data7 === "string"){
if(func2(data7) > 200){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/field",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/field/maxLength",keyword:"maxLength",params:{limit: 200},message:"must NOT have more than 200 characters"}];
return false;
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/field",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/field/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs19 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.reason !== undefined){
let data8 = data6.reason;
const _errs21 = errors;
if(errors === _errs21){
if(typeof data8 === "string"){
if(func2(data8) > 100){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/reason",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/reason/maxLength",keyword:"maxLength",params:{limit: 100},message:"must NOT have more than 100 characters"}];
return false;
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/reason",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/reason/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs21 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.languageId !== undefined){
let data9 = data6.languageId;
const _errs23 = errors;
if(errors === _errs23){
if(errors === _errs23){
if(typeof data9 === "string"){
if(!(formats0.test(data9))){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/languageId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/languageId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/languageId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/languageId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid4 = _errs23 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.family !== undefined){
let data10 = data6.family;
const _errs25 = errors;
if(typeof data10 !== "string"){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/family",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/family/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if(!(((((((((((((data10 === "interface") || (data10 === "legal_site")) || (data10 === "presentation")) || (data10 === "artwork")) || (data10 === "team")) || (data10 === "editorial")) || (data10 === "taxonomy")) || (data10 === "form")) || (data10 === "commerce_product")) || (data10 === "delivery")) || (data10 === "commerce_legal")) || (data10 === "link_in_bio")) || (data10 === "notification"))){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/family",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/family/enum",keyword:"enum",params:{allowedValues: schema77.properties.family.enum},message:"must be equal to one of the allowed values"}];
return false;
}
var valid4 = _errs25 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.ownerId !== undefined){
let data11 = data6.ownerId;
const _errs27 = errors;
if(errors === _errs27){
if(typeof data11 === "string"){
if(func2(data11) > 160){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/ownerId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/ownerId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data11) < 1){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/ownerId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/ownerId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/ownerId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/ownerId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs27 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.sourceVersionId !== undefined){
let data12 = data6.sourceVersionId;
const _errs29 = errors;
if(errors === _errs29){
if(typeof data12 === "string"){
if(func2(data12) > 160){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/sourceVersionId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/sourceVersionId/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data12) < 1){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/sourceVersionId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/sourceVersionId/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/sourceVersionId",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/sourceVersionId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs29 === errors;
}
else {
var valid4 = true;
}
if(valid4){
if(data6.correctionPath !== undefined){
let data13 = data6.correctionPath;
const _errs31 = errors;
if(errors === _errs31){
if(typeof data13 === "string"){
if(func2(data13) > 2048){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/correctionPath",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/correctionPath/maxLength",keyword:"maxLength",params:{limit: 2048},message:"must NOT have more than 2048 characters"}];
return false;
}
else {
if(!pattern78.test(data13)){
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/correctionPath",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/correctionPath/pattern",keyword:"pattern",params:{pattern: "^/(?!/)[^\\r\\n]*$"},message:"must match pattern \""+"^/(?!/)[^\\r\\n]*$"+"\""}];
return false;
}
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0+"/correctionPath",schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/properties/correctionPath/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid4 = _errs31 === errors;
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
else {
validate56.errors = [{instancePath:instancePath+"/error/details/" + i0,schemaPath:"#/$defs/ArtworkDocumentLanguageError/$defs/Le44cfbfb4e636a3945edfed7/type",keyword:"type",params:{type: "object"},message:"must be object"}];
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
validate56.errors = [{instancePath:instancePath+"/error/details",schemaPath:"#/properties/error/properties/details/type",keyword:"type",params:{type: "array"},message:"must be array"}];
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
}
}
}
}
else {
validate56.errors = [{instancePath:instancePath+"/error",schemaPath:"#/properties/error/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
}
}
}
}
else {
validate56.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate56.errors = vErrors;
return errors === 0;
}
validate56.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate55(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate55.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
let valid0 = false;
const _errs1 = errors;
const _errs2 = errors;
if(errors === _errs2){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if((data.error === undefined) && (missing0 = "error")){
const err0 = {instancePath,schemaPath:"#/$defs/ArtworkDocumentHttpError/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"};
if(vErrors === null){
vErrors = [err0];
}
else {
vErrors.push(err0);
}
errors++;
}
else {
const _errs5 = errors;
for(const key0 in data){
if(!(key0 === "error")){
const err1 = {instancePath,schemaPath:"#/$defs/ArtworkDocumentHttpError/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"};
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
if(_errs5 === errors){
if(data.error !== undefined){
let data0 = data.error;
const _errs6 = errors;
if(errors === _errs6){
if(data0 && typeof data0 == "object" && !Array.isArray(data0)){
let missing1;
if((((data0.code === undefined) && (missing1 = "code")) || ((data0.message === undefined) && (missing1 = "message"))) || ((data0.requestId === undefined) && (missing1 = "requestId"))){
const err2 = {instancePath:instancePath+"/error",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"};
if(vErrors === null){
vErrors = [err2];
}
else {
vErrors.push(err2);
}
errors++;
}
else {
const _errs8 = errors;
for(const key1 in data0){
if(!((((key1 === "code") || (key1 === "message")) || (key1 === "requestId")) || (key1 === "details"))){
const err3 = {instancePath:instancePath+"/error",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"};
if(vErrors === null){
vErrors = [err3];
}
else {
vErrors.push(err3);
}
errors++;
break;
}
}
if(_errs8 === errors){
if(data0.code !== undefined){
const _errs9 = errors;
if(typeof data0.code !== "string"){
const err4 = {instancePath:instancePath+"/error/code",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/code/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err4];
}
else {
vErrors.push(err4);
}
errors++;
}
var valid3 = _errs9 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data0.message !== undefined){
const _errs11 = errors;
if(typeof data0.message !== "string"){
const err5 = {instancePath:instancePath+"/error/message",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/message/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err5];
}
else {
vErrors.push(err5);
}
errors++;
}
var valid3 = _errs11 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data0.requestId !== undefined){
let data3 = data0.requestId;
const _errs13 = errors;
if(errors === _errs13){
if(errors === _errs13){
if(typeof data3 === "string"){
if(!(formats0.test(data3))){
const err6 = {instancePath:instancePath+"/error/requestId",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/requestId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""};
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
const err7 = {instancePath:instancePath+"/error/requestId",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/requestId/type",keyword:"type",params:{type: "string"},message:"must be string"};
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
var valid3 = _errs13 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data0.details !== undefined){
let data4 = data0.details;
const _errs15 = errors;
if(errors === _errs15){
if(Array.isArray(data4)){
var valid4 = true;
const len0 = data4.length;
for(let i0=0; i0<len0; i0++){
let data5 = data4[i0];
const _errs17 = errors;
if(errors === _errs17){
if(data5 && typeof data5 == "object" && !Array.isArray(data5)){
let missing2;
if(((data5.field === undefined) && (missing2 = "field")) || ((data5.reason === undefined) && (missing2 = "reason"))){
const err8 = {instancePath:instancePath+"/error/details/" + i0,schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/details/items/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"};
if(vErrors === null){
vErrors = [err8];
}
else {
vErrors.push(err8);
}
errors++;
}
else {
const _errs19 = errors;
for(const key2 in data5){
if(!((key2 === "field") || (key2 === "reason"))){
const err9 = {instancePath:instancePath+"/error/details/" + i0,schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/details/items/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"};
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
if(_errs19 === errors){
if(data5.field !== undefined){
const _errs20 = errors;
if(typeof data5.field !== "string"){
const err10 = {instancePath:instancePath+"/error/details/" + i0+"/field",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/details/items/properties/field/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err10];
}
else {
vErrors.push(err10);
}
errors++;
}
var valid5 = _errs20 === errors;
}
else {
var valid5 = true;
}
if(valid5){
if(data5.reason !== undefined){
const _errs22 = errors;
if(typeof data5.reason !== "string"){
const err11 = {instancePath:instancePath+"/error/details/" + i0+"/reason",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/details/items/properties/reason/type",keyword:"type",params:{type: "string"},message:"must be string"};
if(vErrors === null){
vErrors = [err11];
}
else {
vErrors.push(err11);
}
errors++;
}
var valid5 = _errs22 === errors;
}
else {
var valid5 = true;
}
}
}
}
}
else {
const err12 = {instancePath:instancePath+"/error/details/" + i0,schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/details/items/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err12];
}
else {
vErrors.push(err12);
}
errors++;
}
}
var valid4 = _errs17 === errors;
if(!valid4){
break;
}
}
}
else {
const err13 = {instancePath:instancePath+"/error/details",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/properties/details/type",keyword:"type",params:{type: "array"},message:"must be array"};
if(vErrors === null){
vErrors = [err13];
}
else {
vErrors.push(err13);
}
errors++;
}
}
var valid3 = _errs15 === errors;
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
const err14 = {instancePath:instancePath+"/error",schemaPath:"#/$defs/ArtworkDocumentHttpError/properties/error/type",keyword:"type",params:{type: "object"},message:"must be object"};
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
}
}
}
else {
const err15 = {instancePath,schemaPath:"#/$defs/ArtworkDocumentHttpError/type",keyword:"type",params:{type: "object"},message:"must be object"};
if(vErrors === null){
vErrors = [err15];
}
else {
vErrors.push(err15);
}
errors++;
}
}
var _valid0 = _errs1 === errors;
valid0 = valid0 || _valid0;
if(_valid0){
var props0 = true;
}
const _errs24 = errors;
if(!(validate56(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate56.errors : vErrors.concat(validate56.errors);
errors = vErrors.length;
}
var _valid0 = _errs24 === errors;
valid0 = valid0 || _valid0;
if(_valid0){
if(props0 !== true){
props0 = true;
}
}
if(!valid0){
const err16 = {instancePath,schemaPath:"#/anyOf",keyword:"anyOf",params:{},message:"must match a schema in anyOf"};
if(vErrors === null){
vErrors = [err16];
}
else {
vErrors.push(err16);
}
errors++;
validate55.errors = vErrors;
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
validate55.errors = vErrors;
evaluated0.props = props0;
return errors === 0;
}
validate55.evaluated = {"dynamicProps":true,"dynamicItems":false};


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
if(!(validate55(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate55.errors : vErrors.concat(validate55.errors);
errors = vErrors.length;
}
else {
var props0 = validate55.evaluated.props;
}
validate54.errors = vErrors;
evaluated0.props = props0;
return errors === 0;
}
validate54.evaluated = {"dynamicProps":true,"dynamicItems":false};

export const validateArtworkDocumentRequestShape = validate59;
const schema78 = {"$ref":"#/$defs/ArtworkDocumentRequest","$defs":{"ArtworkDocumentReference":{"type":"string","minLength":1,"maxLength":113,"pattern":"^[A-Za-z0-9-]{1,113}$"},"ArtworkDocumentLocale":{"type":"string","minLength":2,"maxLength":35,"pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},"ArtworkDocumentRevision":{"type":"string","pattern":"^[1-9][0-9]{0,18}$","maxLength":19},"ArtworkDocumentCatalogue":{"type":"string","minLength":1,"maxLength":160},"ArtworkDocumentRequest":{"type":"object","additionalProperties":false,"properties":{"params":{"type":"object","additionalProperties":false,"properties":{"reference":{"$ref":"#/$defs/ArtworkDocumentReference"}},"required":["reference"]},"query":{"type":"object","additionalProperties":false,"properties":{"locale":{"$ref":"#/$defs/ArtworkDocumentLocale"},"revision":{"$ref":"#/$defs/ArtworkDocumentRevision"},"catalogue":{"$ref":"#/$defs/ArtworkDocumentCatalogue"}},"required":["locale","revision","catalogue"]},"headers":{"type":"object","additionalProperties":false,"properties":{"x-artwork-document-contract":{"const":"1","type":"string"},"x-site-language-contract":{"const":"1","type":"string"},"x-artwork-address-contract":{"const":"1","type":"string"},"x-page-seo-contract":{"const":"1","type":"string"},"x-presentation-animated-webp":{"const":"1","type":"string"},"x-artwork-sale-availability":{"const":"1","type":"string"},"x-site-language-revision":{"$ref":"#/$defs/ArtworkDocumentRevision"},"x-artwork-document-budget-ms":{"type":"string","pattern":"^[0-9]{1,8}$"},"x-artwork-document-trace-id":{"type":"string","format":"uuid"}},"required":["x-artwork-document-contract","x-site-language-contract","x-artwork-address-contract","x-page-seo-contract","x-presentation-animated-webp","x-artwork-sale-availability","x-site-language-revision"]}},"required":["params","query","headers"]}}};
const schema79 = {"type":"object","additionalProperties":false,"properties":{"params":{"type":"object","additionalProperties":false,"properties":{"reference":{"$ref":"#/$defs/ArtworkDocumentReference"}},"required":["reference"]},"query":{"type":"object","additionalProperties":false,"properties":{"locale":{"$ref":"#/$defs/ArtworkDocumentLocale"},"revision":{"$ref":"#/$defs/ArtworkDocumentRevision"},"catalogue":{"$ref":"#/$defs/ArtworkDocumentCatalogue"}},"required":["locale","revision","catalogue"]},"headers":{"type":"object","additionalProperties":false,"properties":{"x-artwork-document-contract":{"const":"1","type":"string"},"x-site-language-contract":{"const":"1","type":"string"},"x-artwork-address-contract":{"const":"1","type":"string"},"x-page-seo-contract":{"const":"1","type":"string"},"x-presentation-animated-webp":{"const":"1","type":"string"},"x-artwork-sale-availability":{"const":"1","type":"string"},"x-site-language-revision":{"$ref":"#/$defs/ArtworkDocumentRevision"},"x-artwork-document-budget-ms":{"type":"string","pattern":"^[0-9]{1,8}$"},"x-artwork-document-trace-id":{"type":"string","format":"uuid"}},"required":["x-artwork-document-contract","x-site-language-contract","x-artwork-address-contract","x-page-seo-contract","x-presentation-animated-webp","x-artwork-sale-availability","x-site-language-revision"]}},"required":["params","query","headers"]};
const schema80 = {"type":"string","minLength":1,"maxLength":113,"pattern":"^[A-Za-z0-9-]{1,113}$"};
const schema81 = {"type":"string","minLength":2,"maxLength":35,"pattern":"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"};
const schema82 = {"type":"string","pattern":"^[1-9][0-9]{0,18}$","maxLength":19};
const pattern79 = new RegExp("^[A-Za-z0-9-]{1,113}$", "u");
const pattern83 = new RegExp("^[0-9]{1,8}$", "u");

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
if((((data.params === undefined) && (missing0 = "params")) || ((data.query === undefined) && (missing0 = "query"))) || ((data.headers === undefined) && (missing0 = "headers"))){
validate60.errors = [{instancePath,schemaPath:"#/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs1 = errors;
for(const key0 in data){
if(!(((key0 === "params") || (key0 === "query")) || (key0 === "headers"))){
validate60.errors = [{instancePath,schemaPath:"#/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs1 === errors){
if(data.params !== undefined){
let data0 = data.params;
const _errs2 = errors;
if(errors === _errs2){
if(data0 && typeof data0 == "object" && !Array.isArray(data0)){
let missing1;
if((data0.reference === undefined) && (missing1 = "reference")){
validate60.errors = [{instancePath:instancePath+"/params",schemaPath:"#/properties/params/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs4 = errors;
for(const key1 in data0){
if(!(key1 === "reference")){
validate60.errors = [{instancePath:instancePath+"/params",schemaPath:"#/properties/params/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs4 === errors){
if(data0.reference !== undefined){
let data1 = data0.reference;
const _errs6 = errors;
if(errors === _errs6){
if(typeof data1 === "string"){
if(func2(data1) > 113){
validate60.errors = [{instancePath:instancePath+"/params/reference",schemaPath:"#/$defs/ArtworkDocumentReference/maxLength",keyword:"maxLength",params:{limit: 113},message:"must NOT have more than 113 characters"}];
return false;
}
else {
if(func2(data1) < 1){
validate60.errors = [{instancePath:instancePath+"/params/reference",schemaPath:"#/$defs/ArtworkDocumentReference/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
else {
if(!pattern79.test(data1)){
validate60.errors = [{instancePath:instancePath+"/params/reference",schemaPath:"#/$defs/ArtworkDocumentReference/pattern",keyword:"pattern",params:{pattern: "^[A-Za-z0-9-]{1,113}$"},message:"must match pattern \""+"^[A-Za-z0-9-]{1,113}$"+"\""}];
return false;
}
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/params/reference",schemaPath:"#/$defs/ArtworkDocumentReference/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/params",schemaPath:"#/properties/params/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs2 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.query !== undefined){
let data2 = data.query;
const _errs8 = errors;
if(errors === _errs8){
if(data2 && typeof data2 == "object" && !Array.isArray(data2)){
let missing2;
if((((data2.locale === undefined) && (missing2 = "locale")) || ((data2.revision === undefined) && (missing2 = "revision"))) || ((data2.catalogue === undefined) && (missing2 = "catalogue"))){
validate60.errors = [{instancePath:instancePath+"/query",schemaPath:"#/properties/query/required",keyword:"required",params:{missingProperty: missing2},message:"must have required property '"+missing2+"'"}];
return false;
}
else {
const _errs10 = errors;
for(const key2 in data2){
if(!(((key2 === "locale") || (key2 === "revision")) || (key2 === "catalogue"))){
validate60.errors = [{instancePath:instancePath+"/query",schemaPath:"#/properties/query/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs10 === errors){
if(data2.locale !== undefined){
let data3 = data2.locale;
const _errs11 = errors;
const _errs12 = errors;
if(errors === _errs12){
if(typeof data3 === "string"){
if(func2(data3) > 35){
validate60.errors = [{instancePath:instancePath+"/query/locale",schemaPath:"#/$defs/ArtworkDocumentLocale/maxLength",keyword:"maxLength",params:{limit: 35},message:"must NOT have more than 35 characters"}];
return false;
}
else {
if(func2(data3) < 2){
validate60.errors = [{instancePath:instancePath+"/query/locale",schemaPath:"#/$defs/ArtworkDocumentLocale/minLength",keyword:"minLength",params:{limit: 2},message:"must NOT have fewer than 2 characters"}];
return false;
}
else {
if(!pattern5.test(data3)){
validate60.errors = [{instancePath:instancePath+"/query/locale",schemaPath:"#/$defs/ArtworkDocumentLocale/pattern",keyword:"pattern",params:{pattern: "^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"},message:"must match pattern \""+"^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$"+"\""}];
return false;
}
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/query/locale",schemaPath:"#/$defs/ArtworkDocumentLocale/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs11 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data2.revision !== undefined){
let data4 = data2.revision;
const _errs14 = errors;
const _errs15 = errors;
if(errors === _errs15){
if(typeof data4 === "string"){
if(func2(data4) > 19){
validate60.errors = [{instancePath:instancePath+"/query/revision",schemaPath:"#/$defs/ArtworkDocumentRevision/maxLength",keyword:"maxLength",params:{limit: 19},message:"must NOT have more than 19 characters"}];
return false;
}
else {
if(!pattern11.test(data4)){
validate60.errors = [{instancePath:instancePath+"/query/revision",schemaPath:"#/$defs/ArtworkDocumentRevision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""}];
return false;
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/query/revision",schemaPath:"#/$defs/ArtworkDocumentRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs14 === errors;
}
else {
var valid3 = true;
}
if(valid3){
if(data2.catalogue !== undefined){
let data5 = data2.catalogue;
const _errs17 = errors;
const _errs18 = errors;
if(errors === _errs18){
if(typeof data5 === "string"){
if(func2(data5) > 160){
validate60.errors = [{instancePath:instancePath+"/query/catalogue",schemaPath:"#/$defs/ArtworkDocumentCatalogue/maxLength",keyword:"maxLength",params:{limit: 160},message:"must NOT have more than 160 characters"}];
return false;
}
else {
if(func2(data5) < 1){
validate60.errors = [{instancePath:instancePath+"/query/catalogue",schemaPath:"#/$defs/ArtworkDocumentCatalogue/minLength",keyword:"minLength",params:{limit: 1},message:"must NOT have fewer than 1 characters"}];
return false;
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/query/catalogue",schemaPath:"#/$defs/ArtworkDocumentCatalogue/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid3 = _errs17 === errors;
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
validate60.errors = [{instancePath:instancePath+"/query",schemaPath:"#/properties/query/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs8 === errors;
}
else {
var valid0 = true;
}
if(valid0){
if(data.headers !== undefined){
let data6 = data.headers;
const _errs20 = errors;
if(errors === _errs20){
if(data6 && typeof data6 == "object" && !Array.isArray(data6)){
let missing3;
if((((((((data6["x-artwork-document-contract"] === undefined) && (missing3 = "x-artwork-document-contract")) || ((data6["x-site-language-contract"] === undefined) && (missing3 = "x-site-language-contract"))) || ((data6["x-artwork-address-contract"] === undefined) && (missing3 = "x-artwork-address-contract"))) || ((data6["x-page-seo-contract"] === undefined) && (missing3 = "x-page-seo-contract"))) || ((data6["x-presentation-animated-webp"] === undefined) && (missing3 = "x-presentation-animated-webp"))) || ((data6["x-artwork-sale-availability"] === undefined) && (missing3 = "x-artwork-sale-availability"))) || ((data6["x-site-language-revision"] === undefined) && (missing3 = "x-site-language-revision"))){
validate60.errors = [{instancePath:instancePath+"/headers",schemaPath:"#/properties/headers/required",keyword:"required",params:{missingProperty: missing3},message:"must have required property '"+missing3+"'"}];
return false;
}
else {
const _errs22 = errors;
for(const key3 in data6){
if(!(func1.call(schema79.properties.headers.properties, key3))){
validate60.errors = [{instancePath:instancePath+"/headers",schemaPath:"#/properties/headers/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key3},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs22 === errors){
if(data6["x-artwork-document-contract"] !== undefined){
let data7 = data6["x-artwork-document-contract"];
const _errs23 = errors;
if(typeof data7 !== "string"){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-document-contract",schemaPath:"#/properties/headers/properties/x-artwork-document-contract/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if("1" !== data7){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-document-contract",schemaPath:"#/properties/headers/properties/x-artwork-document-contract/const",keyword:"const",params:{allowedValue: "1"},message:"must be equal to constant"}];
return false;
}
var valid7 = _errs23 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-site-language-contract"] !== undefined){
let data8 = data6["x-site-language-contract"];
const _errs25 = errors;
if(typeof data8 !== "string"){
validate60.errors = [{instancePath:instancePath+"/headers/x-site-language-contract",schemaPath:"#/properties/headers/properties/x-site-language-contract/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if("1" !== data8){
validate60.errors = [{instancePath:instancePath+"/headers/x-site-language-contract",schemaPath:"#/properties/headers/properties/x-site-language-contract/const",keyword:"const",params:{allowedValue: "1"},message:"must be equal to constant"}];
return false;
}
var valid7 = _errs25 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-artwork-address-contract"] !== undefined){
let data9 = data6["x-artwork-address-contract"];
const _errs27 = errors;
if(typeof data9 !== "string"){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-address-contract",schemaPath:"#/properties/headers/properties/x-artwork-address-contract/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if("1" !== data9){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-address-contract",schemaPath:"#/properties/headers/properties/x-artwork-address-contract/const",keyword:"const",params:{allowedValue: "1"},message:"must be equal to constant"}];
return false;
}
var valid7 = _errs27 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-page-seo-contract"] !== undefined){
let data10 = data6["x-page-seo-contract"];
const _errs29 = errors;
if(typeof data10 !== "string"){
validate60.errors = [{instancePath:instancePath+"/headers/x-page-seo-contract",schemaPath:"#/properties/headers/properties/x-page-seo-contract/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if("1" !== data10){
validate60.errors = [{instancePath:instancePath+"/headers/x-page-seo-contract",schemaPath:"#/properties/headers/properties/x-page-seo-contract/const",keyword:"const",params:{allowedValue: "1"},message:"must be equal to constant"}];
return false;
}
var valid7 = _errs29 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-presentation-animated-webp"] !== undefined){
let data11 = data6["x-presentation-animated-webp"];
const _errs31 = errors;
if(typeof data11 !== "string"){
validate60.errors = [{instancePath:instancePath+"/headers/x-presentation-animated-webp",schemaPath:"#/properties/headers/properties/x-presentation-animated-webp/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if("1" !== data11){
validate60.errors = [{instancePath:instancePath+"/headers/x-presentation-animated-webp",schemaPath:"#/properties/headers/properties/x-presentation-animated-webp/const",keyword:"const",params:{allowedValue: "1"},message:"must be equal to constant"}];
return false;
}
var valid7 = _errs31 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-artwork-sale-availability"] !== undefined){
let data12 = data6["x-artwork-sale-availability"];
const _errs33 = errors;
if(typeof data12 !== "string"){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-sale-availability",schemaPath:"#/properties/headers/properties/x-artwork-sale-availability/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
if("1" !== data12){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-sale-availability",schemaPath:"#/properties/headers/properties/x-artwork-sale-availability/const",keyword:"const",params:{allowedValue: "1"},message:"must be equal to constant"}];
return false;
}
var valid7 = _errs33 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-site-language-revision"] !== undefined){
let data13 = data6["x-site-language-revision"];
const _errs35 = errors;
const _errs36 = errors;
if(errors === _errs36){
if(typeof data13 === "string"){
if(func2(data13) > 19){
validate60.errors = [{instancePath:instancePath+"/headers/x-site-language-revision",schemaPath:"#/$defs/ArtworkDocumentRevision/maxLength",keyword:"maxLength",params:{limit: 19},message:"must NOT have more than 19 characters"}];
return false;
}
else {
if(!pattern11.test(data13)){
validate60.errors = [{instancePath:instancePath+"/headers/x-site-language-revision",schemaPath:"#/$defs/ArtworkDocumentRevision/pattern",keyword:"pattern",params:{pattern: "^[1-9][0-9]{0,18}$"},message:"must match pattern \""+"^[1-9][0-9]{0,18}$"+"\""}];
return false;
}
}
}
else {
validate60.errors = [{instancePath:instancePath+"/headers/x-site-language-revision",schemaPath:"#/$defs/ArtworkDocumentRevision/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid7 = _errs35 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-artwork-document-budget-ms"] !== undefined){
let data14 = data6["x-artwork-document-budget-ms"];
const _errs38 = errors;
if(errors === _errs38){
if(typeof data14 === "string"){
if(!pattern83.test(data14)){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-document-budget-ms",schemaPath:"#/properties/headers/properties/x-artwork-document-budget-ms/pattern",keyword:"pattern",params:{pattern: "^[0-9]{1,8}$"},message:"must match pattern \""+"^[0-9]{1,8}$"+"\""}];
return false;
}
}
else {
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-document-budget-ms",schemaPath:"#/properties/headers/properties/x-artwork-document-budget-ms/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid7 = _errs38 === errors;
}
else {
var valid7 = true;
}
if(valid7){
if(data6["x-artwork-document-trace-id"] !== undefined){
let data15 = data6["x-artwork-document-trace-id"];
const _errs40 = errors;
if(errors === _errs40){
if(errors === _errs40){
if(typeof data15 === "string"){
if(!(formats0.test(data15))){
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-document-trace-id",schemaPath:"#/properties/headers/properties/x-artwork-document-trace-id/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate60.errors = [{instancePath:instancePath+"/headers/x-artwork-document-trace-id",schemaPath:"#/properties/headers/properties/x-artwork-document-trace-id/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid7 = _errs40 === errors;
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
}
}
else {
validate60.errors = [{instancePath:instancePath+"/headers",schemaPath:"#/properties/headers/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid0 = _errs20 === errors;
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
validate60.errors = [{instancePath,schemaPath:"#/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate60.errors = vErrors;
return errors === 0;
}
validate60.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


function validate59(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate59.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
if(!(validate60(data, {instancePath,parentData,parentDataProperty,rootData,dynamicAnchors}))){
vErrors = vErrors === null ? validate60.errors : vErrors.concat(validate60.errors);
errors = vErrors.length;
}
validate59.errors = vErrors;
return errors === 0;
}
validate59.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

export const validateArtworkLoaderDescriptorShape = validate62;
const schema85 = {"$ref":"#/$defs/ArtworkLoaderDescriptor","$defs":{"ArtworkLoaderDescriptor":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"},"version":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64},"width":{"type":"integer","minimum":1,"maximum":9007199254740991},"height":{"type":"integer","minimum":1,"maximum":9007199254740991},"byteSize":{"type":"integer","minimum":1,"maximum":81920},"path":{"type":"string","pattern":"^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$","maxLength":122}},"required":["assetId","version","width","height","byteSize","path"]}}};

function validate62(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate62.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
if(errors === _errs0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((((((data.assetId === undefined) && (missing0 = "assetId")) || ((data.version === undefined) && (missing0 = "version"))) || ((data.width === undefined) && (missing0 = "width"))) || ((data.height === undefined) && (missing0 = "height"))) || ((data.byteSize === undefined) && (missing0 = "byteSize"))) || ((data.path === undefined) && (missing0 = "path"))){
validate62.errors = [{instancePath,schemaPath:"#/$defs/ArtworkLoaderDescriptor/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs2 = errors;
for(const key0 in data){
if(!((((((key0 === "assetId") || (key0 === "version")) || (key0 === "width")) || (key0 === "height")) || (key0 === "byteSize")) || (key0 === "path"))){
validate62.errors = [{instancePath,schemaPath:"#/$defs/ArtworkLoaderDescriptor/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs2 === errors){
if(data.assetId !== undefined){
let data0 = data.assetId;
const _errs3 = errors;
if(errors === _errs3){
if(errors === _errs3){
if(typeof data0 === "string"){
if(!(formats0.test(data0))){
validate62.errors = [{instancePath:instancePath+"/assetId",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/assetId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate62.errors = [{instancePath:instancePath+"/assetId",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/assetId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid1 = _errs3 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.version !== undefined){
let data1 = data.version;
const _errs5 = errors;
if(errors === _errs5){
if(typeof data1 === "string"){
if(func2(data1) > 64){
validate62.errors = [{instancePath:instancePath+"/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
else {
if(func2(data1) < 64){
validate62.errors = [{instancePath:instancePath+"/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/minLength",keyword:"minLength",params:{limit: 64},message:"must NOT have fewer than 64 characters"}];
return false;
}
else {
if(!pattern4.test(data1)){
validate62.errors = [{instancePath:instancePath+"/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""}];
return false;
}
}
}
}
else {
validate62.errors = [{instancePath:instancePath+"/version",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid1 = _errs5 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.width !== undefined){
let data2 = data.width;
const _errs7 = errors;
if(!(((typeof data2 == "number") && (!(data2 % 1) && !isNaN(data2))) && (isFinite(data2)))){
validate62.errors = [{instancePath:instancePath+"/width",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/width/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs7){
if((typeof data2 == "number") && (isFinite(data2))){
if(data2 > 9007199254740991 || isNaN(data2)){
validate62.errors = [{instancePath:instancePath+"/width",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/width/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"}];
return false;
}
else {
if(data2 < 1 || isNaN(data2)){
validate62.errors = [{instancePath:instancePath+"/width",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/width/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
}
var valid1 = _errs7 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.height !== undefined){
let data3 = data.height;
const _errs9 = errors;
if(!(((typeof data3 == "number") && (!(data3 % 1) && !isNaN(data3))) && (isFinite(data3)))){
validate62.errors = [{instancePath:instancePath+"/height",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/height/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs9){
if((typeof data3 == "number") && (isFinite(data3))){
if(data3 > 9007199254740991 || isNaN(data3)){
validate62.errors = [{instancePath:instancePath+"/height",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/height/maximum",keyword:"maximum",params:{comparison: "<=", limit: 9007199254740991},message:"must be <= 9007199254740991"}];
return false;
}
else {
if(data3 < 1 || isNaN(data3)){
validate62.errors = [{instancePath:instancePath+"/height",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/height/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
return false;
}
}
}
}
var valid1 = _errs9 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.byteSize !== undefined){
let data4 = data.byteSize;
const _errs11 = errors;
if(!(((typeof data4 == "number") && (!(data4 % 1) && !isNaN(data4))) && (isFinite(data4)))){
validate62.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/byteSize/type",keyword:"type",params:{type: "integer"},message:"must be integer"}];
return false;
}
if(errors === _errs11){
if((typeof data4 == "number") && (isFinite(data4))){
if(data4 > 81920 || isNaN(data4)){
validate62.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/byteSize/maximum",keyword:"maximum",params:{comparison: "<=", limit: 81920},message:"must be <= 81920"}];
return false;
}
else {
if(data4 < 1 || isNaN(data4)){
validate62.errors = [{instancePath:instancePath+"/byteSize",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/byteSize/minimum",keyword:"minimum",params:{comparison: ">=", limit: 1},message:"must be >= 1"}];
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
if(data.path !== undefined){
let data5 = data.path;
const _errs13 = errors;
if(errors === _errs13){
if(typeof data5 === "string"){
if(func2(data5) > 122){
validate62.errors = [{instancePath:instancePath+"/path",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/path/maxLength",keyword:"maxLength",params:{limit: 122},message:"must NOT have more than 122 characters"}];
return false;
}
else {
if(!pattern77.test(data5)){
validate62.errors = [{instancePath:instancePath+"/path",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/path/pattern",keyword:"pattern",params:{pattern: "^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$"},message:"must match pattern \""+"^/api/artwork-loader/[0-9a-fA-F-]{36}/[0-9a-f]{64}$"+"\""}];
return false;
}
}
}
else {
validate62.errors = [{instancePath:instancePath+"/path",schemaPath:"#/$defs/ArtworkLoaderDescriptor/properties/path/type",keyword:"type",params:{type: "string"},message:"must be string"}];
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
}
}
}
}
}
else {
validate62.errors = [{instancePath,schemaPath:"#/$defs/ArtworkLoaderDescriptor/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate62.errors = vErrors;
return errors === 0;
}
validate62.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};

export const validateArtworkLoaderRequestShape = validate63;
const schema87 = {"$ref":"#/$defs/ArtworkLoaderRequest","$defs":{"ArtworkLoaderRequest":{"type":"object","additionalProperties":false,"properties":{"params":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"},"version":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64}},"required":["assetId","version"]},"query":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["params","query"]}}};
const schema88 = {"type":"object","additionalProperties":false,"properties":{"params":{"type":"object","additionalProperties":false,"properties":{"assetId":{"type":"string","format":"uuid"},"version":{"type":"string","pattern":"^[a-f0-9]{64}$","minLength":64,"maxLength":64}},"required":["assetId","version"]},"query":{"type":"object","additionalProperties":false,"properties":{},"required":[]}},"required":["params","query"]};

function validate63(data, {instancePath="", parentData, parentDataProperty, rootData=data, dynamicAnchors={}}={}){
let vErrors = null;
let errors = 0;
const evaluated0 = validate63.evaluated;
if(evaluated0.dynamicProps){
evaluated0.props = undefined;
}
if(evaluated0.dynamicItems){
evaluated0.items = undefined;
}
const _errs0 = errors;
if(errors === _errs0){
if(data && typeof data == "object" && !Array.isArray(data)){
let missing0;
if(((data.params === undefined) && (missing0 = "params")) || ((data.query === undefined) && (missing0 = "query"))){
validate63.errors = [{instancePath,schemaPath:"#/$defs/ArtworkLoaderRequest/required",keyword:"required",params:{missingProperty: missing0},message:"must have required property '"+missing0+"'"}];
return false;
}
else {
const _errs2 = errors;
for(const key0 in data){
if(!((key0 === "params") || (key0 === "query"))){
validate63.errors = [{instancePath,schemaPath:"#/$defs/ArtworkLoaderRequest/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key0},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs2 === errors){
if(data.params !== undefined){
let data0 = data.params;
const _errs3 = errors;
if(errors === _errs3){
if(data0 && typeof data0 == "object" && !Array.isArray(data0)){
let missing1;
if(((data0.assetId === undefined) && (missing1 = "assetId")) || ((data0.version === undefined) && (missing1 = "version"))){
validate63.errors = [{instancePath:instancePath+"/params",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/required",keyword:"required",params:{missingProperty: missing1},message:"must have required property '"+missing1+"'"}];
return false;
}
else {
const _errs5 = errors;
for(const key1 in data0){
if(!((key1 === "assetId") || (key1 === "version"))){
validate63.errors = [{instancePath:instancePath+"/params",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key1},message:"must NOT have additional properties"}];
return false;
break;
}
}
if(_errs5 === errors){
if(data0.assetId !== undefined){
let data1 = data0.assetId;
const _errs6 = errors;
if(errors === _errs6){
if(errors === _errs6){
if(typeof data1 === "string"){
if(!(formats0.test(data1))){
validate63.errors = [{instancePath:instancePath+"/params/assetId",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/properties/assetId/format",keyword:"format",params:{format: "uuid"},message:"must match format \""+"uuid"+"\""}];
return false;
}
}
else {
validate63.errors = [{instancePath:instancePath+"/params/assetId",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/properties/assetId/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
}
var valid2 = _errs6 === errors;
}
else {
var valid2 = true;
}
if(valid2){
if(data0.version !== undefined){
let data2 = data0.version;
const _errs8 = errors;
if(errors === _errs8){
if(typeof data2 === "string"){
if(func2(data2) > 64){
validate63.errors = [{instancePath:instancePath+"/params/version",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/properties/version/maxLength",keyword:"maxLength",params:{limit: 64},message:"must NOT have more than 64 characters"}];
return false;
}
else {
if(func2(data2) < 64){
validate63.errors = [{instancePath:instancePath+"/params/version",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/properties/version/minLength",keyword:"minLength",params:{limit: 64},message:"must NOT have fewer than 64 characters"}];
return false;
}
else {
if(!pattern4.test(data2)){
validate63.errors = [{instancePath:instancePath+"/params/version",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/properties/version/pattern",keyword:"pattern",params:{pattern: "^[a-f0-9]{64}$"},message:"must match pattern \""+"^[a-f0-9]{64}$"+"\""}];
return false;
}
}
}
}
else {
validate63.errors = [{instancePath:instancePath+"/params/version",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/properties/version/type",keyword:"type",params:{type: "string"},message:"must be string"}];
return false;
}
}
var valid2 = _errs8 === errors;
}
else {
var valid2 = true;
}
}
}
}
}
else {
validate63.errors = [{instancePath:instancePath+"/params",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/params/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
var valid1 = _errs3 === errors;
}
else {
var valid1 = true;
}
if(valid1){
if(data.query !== undefined){
let data3 = data.query;
const _errs10 = errors;
if(errors === _errs10){
if(data3 && typeof data3 == "object" && !Array.isArray(data3)){
for(const key2 in data3){
validate63.errors = [{instancePath:instancePath+"/query",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/query/additionalProperties",keyword:"additionalProperties",params:{additionalProperty: key2},message:"must NOT have additional properties"}];
return false;
break;
}
}
else {
validate63.errors = [{instancePath:instancePath+"/query",schemaPath:"#/$defs/ArtworkLoaderRequest/properties/query/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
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
else {
validate63.errors = [{instancePath,schemaPath:"#/$defs/ArtworkLoaderRequest/type",keyword:"type",params:{type: "object"},message:"must be object"}];
return false;
}
}
validate63.errors = vErrors;
return errors === 0;
}
validate63.evaluated = {"props":true,"dynamicProps":false,"dynamicItems":false};


/** Shape and cross-subdocument consistency only. Authority/freshness is established
 * by the primary admission and existing language/address policy checks. */
function safeValidation(test,value){
 try{return test(value)===true;}catch{return false;}
}
function byteSize(value){try{return new TextEncoder().encode(JSON.stringify(value)).byteLength;}catch{return Infinity;}}
export function validateArtworkLoaderDescriptor(value){
 return safeValidation(validateArtworkLoaderDescriptorShape,value)&&value.path==='/api/artwork-loader/'+value.assetId+'/'+value.version;
}
export function validateArtworkDocumentRequest(value){
 if(!safeValidation(validateArtworkDocumentRequestShape,value))return false;
 return value.query.revision===value.headers['x-site-language-revision']&&BigInt(value.query.revision)<=9223372036854775807n;
}
export function validateArtworkLoaderRequest(value){return safeValidation(validateArtworkLoaderRequestShape,value);}
export function validateArtworkDocumentCapabilities(value){return safeValidation(validateArtworkDocumentCapabilityShape,value);}
export function validateArtworkDocumentError(value){
 if(!safeValidation(validateArtworkDocumentErrorShape,value))return false;
 if(value.error.code==='capability_unavailable')return Array.isArray(value.error.details)&&value.error.details.length===1&&value.error.details.every(detail=>['reader_disabled','schema_not_admitted'].includes(detail.reason));
 return true;
}
function artworkPath(slug,locale,defaultLocale){return (locale===defaultLocale?'':'/'+locale)+'/artworks/'+slug;}
function safePresentationAsset(asset,kind){
 if(asset.kind!==kind)return false;
 const base='/v1/public/presentation-assets/'+asset.id;
 if(kind==='font')return asset.path===base&&!asset.variants;
 return [base+'?variant=original',base+'?variant=w640',base+'?variant=w1280',base+'?variant=w1920'].includes(asset.path)
  &&(asset.variants??[]).every(variant=>variant.path===base+'?variant='+variant.variant);
}
export function validateArtworkDocument(value){
 try{
  if(byteSize(value)>ARTWORK_DOCUMENT_RESPONSE_MAX||!safeValidation(validateArtworkDocumentShape,value))return false;
  const v=value,{siteContent:site,experience:exp,essentialPresentation:pres,loaderPreview:preview}=v;
  if(byteSize(exp)>ARTWORK_DOCUMENT_EXPERIENCE_MAX)return false;
  if(site.locale!==v.locale||site.policy.siteId!==v.siteId||site.selectedCatalogueId!==v.catalogueId)return false;
  const locales=site.policy.locales.map(l=>l.code),retired=new Set(site.policy.retiredCodes);
  if(new Set(locales).size!==locales.length||locales.some(code=>retired.has(code))||!locales.includes(v.locale)||!locales.includes(site.policy.defaultLocale))return false;
  if(exp.locale!==v.locale||exp.presentationReleaseId!==v.releaseId||!Number.isSafeInteger(exp.catalogRevision)||String(exp.catalogRevision)!==v.catalogRevision)return false;
  if(pres.releaseId!==v.releaseId||pres.locale!==v.locale||pres.profileId!==v.profileId||pres.manifestFingerprint!==v.manifestFingerprint)return false;
  // Preserve 039's legacy artwork.slug field; the active addressed envelope controls routing.
  const set=exp.artworkAddresses,address=set.items[0];
  if(set.addressRevision!==v.addressRevision||address.artworkId!==exp.artwork.id||address.locale!==v.locale||address.canonicalPath!==artworkPath(address.slug,address.locale,site.policy.defaultLocale))return false;
  if(address.alternates.length!==locales.length||new Set(address.alternates.map(a=>a.locale)).size!==address.alternates.length||address.alternates.some(a=>!locales.includes(a.locale)||a.path!==artworkPath(a.slug,a.locale,site.policy.defaultLocale)))return false;
  const current=address.alternates.find(a=>a.locale===v.locale);
  if(!current||current.slug!==address.slug||current.path!==address.canonicalPath)return false;
  const media=exp.artwork.media;
  if(new Set(media.map(m=>m.id)).size!==media.length||media.some(m=>m.path!=='/v1/public/media/'+m.id))return false;
  if(!pres.fontFiles.every(file=>safePresentationAsset(file,'font'))||pres.loader&&!safePresentationAsset(pres.loader,'image'))return false;
  if(preview!==null&&(!validateArtworkLoaderDescriptor(preview)||pres.loader?.id!==preview.assetId))return false;
  return true;
 }catch{return false;}
}
export default validateArtworkDocument;
