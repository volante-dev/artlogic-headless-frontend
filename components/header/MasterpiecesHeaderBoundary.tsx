'use client';
import {use,type ReactNode} from 'react';
export function MasterpiecesHeaderBoundary({link,render}:{link:Promise<{href:string;label:string}|null>;render:(value:{href:string;label:string})=>ReactNode}){const value=use(link);return value?render(value):null;}
