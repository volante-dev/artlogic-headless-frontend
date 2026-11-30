import type {ArtworkAddress} from '../../lib/artworks/addresses';
export function publishedArtworkAddress(id:string,slug='objet-'+id.slice(-8)):ArtworkAddress{
 return {artworkId:id,locale:'fr',slug,canonicalPath:'/artworks/'+slug,alternates:[{locale:'en',slug,path:'/en/artworks/'+slug}]};
}
