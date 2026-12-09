import {it,expect} from 'vitest';
import {isTechnicalPath} from '../../lib/i18n/routes';
const id='00000000-0000-4000-8000-000000000046';
it('delivers exact media and observation routes without locale rewrites or reserving generic editorial slugs',()=>{
 for(const path of ['/api/public-media-delivery/capabilities','/api/public-media-delivery/descriptors/query','/api/public-media-delivery/observations','/public-media/v1/presentation/'+id+'/image','/public-media/v1/editorial/'+id+'/current/poster-w640','/public-media/v1/presentation/'+id+'/'+id])expect(isTechnicalPath(path),path).toBe(true);
 for(const path of ['/public-media','/public-media/v1/presentation/'+id+'/arbitrary','/api/public-media-delivery/unknown'])expect(isTechnicalPath(path),path).toBe(false);
});
