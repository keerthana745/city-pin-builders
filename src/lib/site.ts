import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import type { Database } from '@/integrations/supabase/types';
import { getSite } from './site.functions';
export type Project = Database['public']['Tables']['projects']['Row'];
export type Location = Database['public']['Tables']['locations']['Row'];
export type Company = Database['public']['Tables']['company_info']['Row'];
export const siteQuery = queryOptions({queryKey:['site'], queryFn:()=>getSite(), staleTime:60_000});
export function useSite(){ return useSuspenseQuery(siteQuery).data; }
export const towns = ['Dharmapuri','Hosur','Krishnagiri','Pennagaram'];
export const propertyTypes = ['Residential plots','Residential land','Agricultural land','Houses','Plots and budget housing'];
export function whatsappUrl(phone:string, message='Hello City Pin Builders, I would like to enquire about a property.'){return `https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;}
export function safeHttpsUrl(value:string){try {const url=new URL(value); return url.protocol==='https:'?value:'';}catch{return '';}}
export function filterProjects(projects:Project[],locations:Location[],town:string,locality:string){return projects.filter(p=>{const l=locations.find(l=>l.id===p.location_id);return p.published&&(!town||l?.town===town)&&(!locality||l?.locality===locality);});}
export function pageHead(title:string,description:string){return {meta:[{title:`${title} | City Pin Builders`},{name:'description',content:description},{property:'og:title',content:`${title} | City Pin Builders`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
