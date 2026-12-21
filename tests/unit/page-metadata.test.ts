import {runtimeMessageInitialValues} from '../../lib/i18n/runtime-initials.generated';
import {expect,it,vi,beforeEach} from 'vitest';
const state=vi.hoisted(()=>({site:{siteName:'Galerie',description:'',locale:'fr',siteOrigin:'https://site.example',policy:{defaultLocale:'fr',locales:[{code:'fr',label:'Français'},{code:'en',label:'English'}]},messages:{'page.publications.title':'Publications'} as Record<string,string>},presentation:null as null|{metaDescription?:string;metaTitle?:string}}));
vi.mock('../../lib/i18n/load-site-content',()=>({loadSiteContent:async()=>state.site}));
vi.mock('../../lib/home/load-public-home',()=>({loadPublicHome:async()=>null}));
vi.mock('../../lib/presentation/load-public',()=>({loadPublicPresentation:async()=>state.presentation}));
vi.mock('../../lib/presentation/load-page',()=>({PublicPage:()=>null}));
import {sectionMetadata} from '../../components/PageShell';
import {galeristTitle} from '../../lib/seo/metadata';
beforeEach(()=>{state.site.messages={...runtimeMessageInitialValues.fr};state.site.description='';state.presentation=null;});
it('provides a meaningful description, canonical and language alternates without configured copy',async()=>{expect(await sectionMetadata('publications')).toMatchObject({description:'Découvrez les livres et les publications de la Galerie.',alternates:{canonical:'https://site.example/publications',languages:{fr:'https://site.example/publications',en:'https://site.example/en/publications','x-default':'https://site.example/publications'}}});});
it('keeps the configured page description ahead of the site description',async()=>{state.site.description='Site';state.presentation={metaDescription:' Description éditoriale '};expect((await sectionMetadata('publications')).description).toBe('Description éditoriale');});
it('falls back past whitespace-only page descriptions',async()=>{state.site.description='Site';state.presentation={metaDescription:'  '};expect((await sectionMetadata('publications')).description).toBe('Site');});

it('preserves the localized home title and its Open Graph title',async()=>{const metadata=await sectionMetadata('home');expect(metadata.title).toBe('Accueil — Galerie');expect(metadata.openGraph.title).toBe('Accueil — Galerie');expect(metadata.alternates.canonical).toBe('https://site.example/');});
it('preserves the title of individual sections',async()=>{expect((await sectionMetadata('publications')).title).toContain('Publications');});
it('keeps the galerist title distinctive without repeating the brand',()=>{expect(galeristTitle('Lucas Ratton','Galerie Lucas Ratton')).toBe('Lucas Ratton');expect(galeristTitle('Histoire','Galerie Lucas Ratton')).toBe('Histoire — Galerie Lucas Ratton');expect(galeristTitle(undefined,'Galerie Lucas Ratton')).toBe('Galerie Lucas Ratton');});

it('uses the authored SEO title independently of section labels and Open Graph',async()=>{state.presentation={metaTitle:"  Une bibliothèque de galerie  "};const meta=await sectionMetadata('publications');expect(meta.title).toBe("Une bibliothèque de galerie");expect(meta.openGraph.title).toBe(meta.title);expect(meta.alternates.canonical).toBe('https://site.example/publications');});
