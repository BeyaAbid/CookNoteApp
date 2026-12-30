import raw from '../../assets/data/recipes.json';
import {Category,Recipe} from '@/types';import {isRecipe} from '@/utils/guards';
export class RecipeNotFoundError extends Error {constructor(id:string){super(`Recette introuvable : ${id}`);this.name='RecipeNotFoundError';}}
let simulate=false,count=0;
export function setSimulateErrors(value:boolean){simulate=value;count=0;}
async function data():Promise<Recipe[]>{await new Promise<void>(resolve=>setTimeout(resolve,300+Math.floor(Math.random()*501)));if(simulate&&++count%3===0)throw new Error('Erreur simulée');const values:unknown=raw;if(!Array.isArray(values)||!values.every(isRecipe))throw new Error('Catalogue invalide');return values as Recipe[];}
export const recipeRepository={getAll:data,async getById(id:string){const r=(await data()).find(x=>x.id===id);if(!r)throw new RecipeNotFoundError(id);return r;},async getByCategory(cat:Category){return (await data()).filter(r=>r.category===cat);},async search(text:string){const q=text.trim().toLowerCase();return (await data()).filter(r=>r.title.toLowerCase().includes(q)||r.ingredients.some(i=>i.name.toLowerCase().includes(q)));},async getRandom(){const all=await data();const r=all[Math.floor(Math.random()*all.length)];if(!r)throw new Error('Catalogue vide');return r;}};
