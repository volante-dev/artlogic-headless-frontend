import {deliveryBridge} from '@/lib/media/progressive-video/http';
export const GET=(request:Request)=>deliveryBridge(request,'capabilities');
