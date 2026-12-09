import {relayDelivery} from '@/lib/media/progressive-video/http';
type Context={params:Promise<{kind:string;resourceId:string;representation:string[]}>};
async function route(request:Request,{params}:Context){const p=await params;return relayDelivery(request,p.kind,p.resourceId,p.representation);}
export const GET=route;export const HEAD=route;
