import {beforeEach,it,expect,vi} from 'vitest';
const state=vi.hoisted(()=>({config:{MASTERPIECES_RENDER_ENABLED:'false'},json:vi.fn(),fetch:vi.fn()}));
vi.mock('server-only',()=>({}));
vi.mock('../../lib/config/env',()=>({loadConfig:()=>state.config}));
vi.mock('../../lib/api/client',()=>({publicJson:state.json,publicFetch:state.fetch,PublicApiError:class extends Error{constructor(readonly status:number,readonly code:string){super(code);}}}));
import {loadMasterpieces,loadMasterpiece,loadMasterpiecesLink} from '../../lib/masterpieces/server';
beforeEach(()=>{state.config.MASTERPIECES_RENDER_ENABLED='false';state.json.mockReset();state.fetch.mockReset();});
it('hides the published module without querying the shared API when rendering is off',async()=>{
 await expect(loadMasterpieces('fr')).rejects.toMatchObject({status:404});
 await expect(loadMasterpiece('objet-de-test','fr')).rejects.toMatchObject({status:404});
 expect(await loadMasterpiecesLink('fr','fr')).toBeNull();expect(state.json).not.toHaveBeenCalled();expect(state.fetch).not.toHaveBeenCalled();
});
it('reads the same shared data only on the enabled frontend',async()=>{
 state.config.MASTERPIECES_RENDER_ENABLED='true';state.json.mockResolvedValue({version:1,locale:'fr',configuration:{showInNavigation:true,heroId:null,translations:{fr:{title:'Masterpieces'}}},items:[]});
 expect((await loadMasterpieces('fr')).configuration.translations.fr.title).toBe('Masterpieces');expect(state.json).toHaveBeenCalledTimes(1);
});
