import {categories,difficulties,Recipe,Ingredient} from '@/types';
const obj=(v:unknown):v is Record<string,unknown>=>typeof v==='object'&&v!==null;
const positive=(v:unknown):v is number=>typeof v==='number'&&Number.isFinite(v)&&v>0;
const ingredient=(v:unknown):v is Ingredient=>obj(v)&&typeof v.name==='string'&&v.name.trim().length>0&&positive(v.quantity)&&typeof v.unit==='string';
export function isRecipe(v:unknown):v is Recipe {return obj(v)&&typeof v.id==='string'&&typeof v.title==='string'&&v.title.trim().length>0&&categories.some(c=>c===v.category)&&difficulties.some(d=>d===v.difficulty)&&positive(v.durationMin)&&positive(v.servings)&&typeof v.image==='string'&&Array.isArray(v.ingredients)&&v.ingredients.length>0&&v.ingredients.every(ingredient)&&Array.isArray(v.steps)&&v.steps.length>0&&v.steps.every((s:unknown)=>typeof s==='string'&&s.trim().length>0);}
