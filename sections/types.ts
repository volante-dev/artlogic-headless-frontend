import type {PresentationSection,PublicPresentation} from "../lib/presentation/types";
import type {Artwork,ArtworkPage} from "../lib/api/artworks";
import type {GalleryCatalog} from "../lib/artworks/types";
export type CatalogData=
  |{kind:"numbered";page:GalleryCatalog}
  |{kind:"legacy";typeFilters?:import("../lib/artworks/types").ArtworkTypeFilters;page:ArtworkPage&{restarted:boolean}}
  |{kind:"error";types?:number[];code:"invalid_request"|"page_out_of_range"|"catalog_changed"|"rate_limited"|"service_unavailable"|"type_filters_unavailable";q:string;pageSize:number};
export interface PageData {catalog?:CatalogData;artwork?:Artwork;artworkContent?:import("../components/artworks/ArtworkInformation").ArtworkContent;contactArtwork?:import("../lib/contact/types").PublicContactArtwork}
export interface SectionContext {pageKey?:PublicPresentation["pageKey"];prioritizeHeroPoster?:boolean;contactMode?:import("../lib/contact/types").ContactExecutionMode;headingLevel?:"h1"|"h2";siteName?:string;demonstration?:boolean;exploreTarget?:string;data?:PageData}
export type SectionProps<T extends PresentationSection["type"]>={section:Extract<PresentationSection,{type:T}>}&SectionContext;
