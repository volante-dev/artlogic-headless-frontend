'use client';
import type {RefObject} from 'react';
import {createImageGroupAppearance,type GroupAppearance} from './immersive/image-group-motion';
import {useClassicEditorialEntrance} from './useClassicEditorialEntrance';

/** Classic entrance only. Immersive ownership belongs exclusively to the article orchestrator. */
export function useImageGroupAppearance(host:RefObject<HTMLElement|null>,blockId:string,appearance:GroupAppearance,mobile:boolean,classic:boolean){
 useClassicEditorialEntrance(host,blockId,classic,appearance,mobile?'mobile':'desktop',element=>createImageGroupAppearance(appearance,element));
}
