import {Children,isValidElement,type ReactElement} from 'react';
import {beforeEach,expect,it,vi} from 'vitest';
const load=vi.hoisted(()=>vi.fn());
vi.mock('server-only',()=>({}));
vi.mock('next/headers',()=>({headers:async()=>new Headers()}));
vi.mock('../../lib/config/env',()=>({loadConfig:()=>({LINK_IN_BIO_ENABLED:'true'})}));
vi.mock('../../lib/i18n/load-site-content',()=>({loadSiteContent:async()=>({locale:'fr'})}));
vi.mock('../../lib/presentation/load-public',()=>({loadPublicPresentation:vi.fn()}));
vi.mock('../../lib/presentation/load-page',()=>({PublicPage:()=>null}));
vi.mock('../../lib/seo/metadata',()=>({pageAlternates:vi.fn()}));
vi.mock('../../lib/link-in-bio/capabilities',()=>({linkInBioPublished:()=>true}));
vi.mock('../../lib/link-in-bio/load-public',()=>({loadLinkInBioCapabilities:async()=>({}),loadPublicLinkInBio:load}));
vi.mock('../../components/link-in-bio/LinkInBioRoute',()=>({LinkInBioRoute:()=>null}));
import {LinkInBioError} from '../../lib/link-in-bio/contracts';
import Page from '../../app/[locale]/link-in-bio/page';
async function render(cursor?:string|string[]){
 const content=Children.toArray((Page({searchParams:Promise.resolve({cursor})}) as ReactElement<{children:ReactElement}>).props.children)[0];
 if(!isValidElement(content))throw Error('content expected');
 return ((await (content.type as (props:unknown)=>Promise<ReactElement>)(content.props)).props) as {feed:string;cursor?:string};
}
beforeEach(()=>{load.mockReset();load.mockImplementation(async(_locale:string,cursor?:string)=>({feed:cursor?'next page':'first page'}));});
it('serves the requested page while its address is valid',async()=>{expect(await render('valid')).toEqual({feed:'next page',cursor:'valid'});});
it.each([['invalid_cursor',400],['feed_changed',409]] as const)('shows the first page when the address is refused as %s',async(code,status)=>{
 load.mockRejectedValueOnce(new LinkInBioError(status,code));expect(await render('expired')).toEqual({feed:'first page',cursor:undefined});
});
it.each([[''],[['a','b']],['x'.repeat(4097)]])('ignores a malformed address without calling the API with it',async cursor=>{
 expect(await render(cursor)).toEqual({feed:'first page',cursor:undefined});expect(load.mock.calls).toEqual([['fr',undefined]]);
});
it('keeps a real outage visible',async()=>{load.mockRejectedValue(new LinkInBioError(503,'dependency_unavailable'));await expect(render('valid')).rejects.toMatchObject({status:503});expect(load).toHaveBeenCalledTimes(1);});
