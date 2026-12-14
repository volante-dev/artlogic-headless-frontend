"use client";
import {createContext,useContext,type ReactNode} from "react";
import type {ArtworkViewMode} from "../../lib/artworks/artwork-view";
const Context=createContext<{mode:ArtworkViewMode;optimized:boolean}>({mode:"generic",optimized:false});
export const useArtworkView=()=>useContext(Context).mode;
export const useOptimizedArtworkView=()=>useContext(Context).optimized;
export function ArtworkViewProvider({mode,children,optimized=false}:{mode:ArtworkViewMode;children:ReactNode;optimized?:boolean}){return <Context value={{mode,optimized}}>{children}</Context>;}
