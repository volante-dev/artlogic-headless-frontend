"use client";
import {createContext,useContext,type RefObject} from "react";
import type {ArtworkVisitSnapshot} from "../../lib/artworks/artwork-visit-state";
import type {MobileArtworkVisualSnapshot} from "../../lib/artworks/interaction";
export interface ArtworkNavigation {
  collection?:"artworks"|"masterpieces";
  publicAddress?:import("../../lib/artworks/addresses").ArtworkAddress;
  notePublicAddress?:(address:import("../../lib/artworks/addresses").ArtworkAddress)=>void;
  leaveForHeader?:()=>void;
  close:()=>void;changeLocale:(locale:string)=>void;
  container:RefObject<HTMLDivElement|null>;
  rememberVisual?:(scrollTop:number,token?:string|null)=>void;
  readVisual?:(token?:string|null)=>number|undefined;
  rememberMobileVisual?:(snapshot:MobileArtworkVisualSnapshot,token?:string|null)=>void;
  readMobileVisual?:(token?:string|null)=>MobileArtworkVisualSnapshot|undefined;
  visitToken?:()=>string|null;
  activation?:number;
  restoring?:boolean;
  activeLocale?:string;
  activeReference?:string;
  frameReady?:()=>void;
  /** The absolute visitor attempt owns admission independently of route/frame mount. */
  visit?:ArtworkVisitSnapshot;
  acceptsVisit?:(generation:number,reference?:string,locale?:string)=>boolean;
  markVisit?:(generation:number,state:"essentialReady"|"ready"|"unavailable"|"error")=>boolean;
  restartVisit?:()=>number|null;
  /** Retry the navigation request without duplicating its visit history entry. */
  retryVisit?:()=>void;
  requiresFreshRead?:boolean;
}
export const ArtworkNavigationContext=createContext<ArtworkNavigation|null>(null);
export function useArtworkNavigation(){return useContext(ArtworkNavigationContext);}
