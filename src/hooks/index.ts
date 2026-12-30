import {useEffect,useState} from 'react';import {useAuthStore} from '@/store/useAuthStore';import {useRecipesStore} from '@/store/useRecipesStore';import {Recipe,JournalEntry,ShoppingItem} from '@/types';
export function useDebounce<T>(value:T,delay=400){const [result,setResult]=useState(value);useEffect(()=>{const id=setTimeout(()=>setResult(value),delay);return ()=>clearTimeout(id);},[value,delay]);return result;}
export const useUid=()=>useAuthStore(s=>s.session??'');export const EMPTY_RECIPES:Recipe[]=[];export const EMPTY_IDS:string[]=[];export const EMPTY_SHOPPING:ShoppingItem[]=[];export const EMPTY_JOURNAL:JournalEntry[]=[];
export function usePersonal(){const uid=useUid();return useRecipesStore(s=>s.personal[uid]??EMPTY_RECIPES);}
export function useAllRecipes(){const catalog=useRecipesStore(s=>s.catalog);const personal=usePersonal();return [...catalog,...personal];}
