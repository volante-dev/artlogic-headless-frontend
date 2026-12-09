import {deliveryBridge} from '@/lib/media/progressive-video/http';
export const POST=(request:Request)=>deliveryBridge(request,'descriptors');
