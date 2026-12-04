'use client';
import type {RefObject} from 'react';
import {createEditorialAppearance} from './immersive/motion';
import type {AnimationId} from '../../lib/editorial/immersive/motion-catalog';
import {useClassicEditorialEntrance} from './useClassicEditorialEntrance';

export function useTextMediaAppearance(host:RefObject<HTMLElement|null>,id:string,animation:AnimationId,classic:boolean){
 useClassicEditorialEntrance(host,id,classic,animation,'split',element=>createEditorialAppearance(animation,{
  surface:element,text:element.querySelector<HTMLElement>('[data-editorial-motion-text]'),media:element.querySelector<HTMLElement>('[data-editorial-motion-media]')
 },1));
}
