import type {Meta,StoryObj} from '@storybook/nextjs-vite';
import {ArticleReader,type ArticleReaderProps} from './ArticleReader';
import {EditorialInteractionProvider} from './immersive/EditorialInteractionProvider';
import {imageGroupBlock} from '../../.storybook/image-group-fixtures';
import {eid,editorialBlocks} from '../../.storybook/editorial-fixtures';
const article:ArticleReaderProps['article']={id:eid(9800),kind:'publication',canonicalPath:'/publications/group-review',title:'Regards croisés',summary:null,editorialDate:'2026-11-02',cover:null,authors:[],terms:[],alternatePaths:{},blocks:[{...imageGroupBlock('triptych'),immersiveAnimation:'group-reveal'}],relatedArticles:[],publicRevision:'1',commonRevision:'1',readingMode:'immersive'};
const meta={title:'Editorial/Image groups/Reader',component:ArticleReader,args:{article},decorators:[Story=><EditorialInteractionProvider><Story/></EditorialInteractionProvider>]} satisfies Meta<typeof ArticleReader>;
export default meta;type Story=StoryObj<typeof meta>;
export const Immersive:Story={};
const failure:NonNullable<ArticleReaderProps['appearanceFactory']>=()=>{throw Error('Controlled group animation failure');};
export const EngineFailure:Story={args:{appearanceFactory:failure}};
const long=structuredClone(article);if(long.blocks[0]?.type==='imageGroup')long.blocks[0].items[0]!.media.subtext={type:'doc',content:Array.from({length:30},(_,i)=>({type:'paragraph',content:[{type:'text',text:'Paragraphe '+(i+1)+' — lecture complète du sous-texte, sans réduction du visuel.'}]}))};
export const LongCaption:Story={args:{article:long}};

const classic=structuredClone(article);classic.readingMode='classic';classic.blocks=[...editorialBlocks(),imageGroupBlock('diptych'),imageGroupBlock('triptych')];
for(const block of classic.blocks){const medias=block.type==='media'||block.type==='textMedia'?[block.media]:block.type==='carousel'?block.slides.map(s=>s.media):block.type==='imageGroup'?block.items.map(s=>s.media):[];for(const media of medias){media.render.desktop.aspect='natural';media.render.mobile.aspect='natural';if(media.source?.kind==='image'){media.source.srcPath='/demo/gallery/glass-full.png';media.source.width=400;media.source.height=2000;}}}
export const ClassicPortraits:Story={args:{article:classic}};

// Classic photographs configured like the contain-mode images of an exhibition.
const contained=structuredClone(classic);
contained.blocks.forEach((block,index)=>{block.id=eid(9850+index);});
for(const block of contained.blocks){const medias=block.type==='media'||block.type==='textMedia'?[block.media]:block.type==='carousel'?block.slides.map(s=>s.media):block.type==='imageGroup'?block.items.map(s=>s.media):[];for(const media of medias){media.render.desktop.fit='contain';media.render.mobile.fit='contain';}}
export const ClassicContain:Story={args:{article:contained}};

const entranceGroup=imageGroupBlock('triptych');
entranceGroup.immersiveAnimation='group-reveal';
for(const item of entranceGroup.items)if(item.media.source?.kind==='image')item.media.source.srcPath+='?entrance=group';
const entranceText=editorialBlocks().find(block=>block.type==='textMedia')!;
if(entranceText.type==='textMedia'){
 entranceText.immersiveAnimation='split-stagger';
 entranceText.media=structuredClone(entranceGroup.items[0]!.media);
 if(entranceText.media.source?.kind==='image')entranceText.media.source.srcPath='/demo/gallery/glass-full.png?entrance=split';
}
export const ClassicScrollEntrance:Story={args:{article:{...contained,blocks:[editorialBlocks()[0]!,entranceGroup,entranceText]}}};

const zoomGroup=imageGroupBlock('diptych');
zoomGroup.immersiveAnimation='group-fade';
for(const [index,item] of zoomGroup.items.entries()){
 if(item.media.source?.kind==='image')item.media.source={...item.media.source,srcPath:index===0?'/demo/gallery/glass-reading.png':'/demo/gallery/glass-full.png',width:index===0?1086:1586,height:index===0?1448:992};
 for(const render of Object.values(item.media.render)){render.fit='contain';render.aspect='natural';render.focalPoint={x:.25,y:.75};}
}
export const ClassicZoomAnchors:Story={args:{article:{...contained,blocks:[zoomGroup]}}};
