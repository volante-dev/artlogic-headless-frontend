import type {components} from '../api/generated';
import type {components as Modules} from './modules.generated';
type PublicV1=components['schemas']['NavigationPublicProjection'];
type PreviewV1=components['schemas']['NavigationPreviewProjection'];
export type NavigationPublicProjection=(Omit<PublicV1,'items'>&{items:PublicV1['items'][number][]})|Modules['schemas']['NavigationModulesPublicProjection'];
export type NavigationPreviewProjection=Omit<PreviewV1,'items'>&{items:PreviewV1['items'][number][]};
export type NavigationProjection=NavigationPublicProjection|NavigationPreviewProjection;
