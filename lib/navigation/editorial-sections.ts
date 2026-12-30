import "server-only";
import {PublicApiError,publicJson} from "../api/client";
import {isEditorialSection,type EditorialSection} from "../editorial/article-kind";

export type EditorialSections=Record<EditorialSection,boolean>;
const defaultSections:EditorialSections={news:true,exhibitions:true,publications:true};

export async function getEditorialSections():Promise<EditorialSections>{
 try{
  const value=await publicJson("/v1/public/navigation/editorial-sections");
  if(!value||typeof value!=="object"||Array.isArray(value))throw new PublicApiError(503,"invalid_response");
  const entries=Object.entries(value);
  if(entries.length!==Object.keys(defaultSections).length||entries.some(([key,enabled])=>!isEditorialSection(key)||typeof enabled!=="boolean"))throw new PublicApiError(503,"invalid_response");
  return value as EditorialSections;
 }catch(error){
  if(error instanceof PublicApiError&&error.status===404)return {...defaultSections};
  throw error;
 }
}
