import type {ShoppingItem} from '@/types';

const normalize = (value: string) =>
  value.trim().replace(/\s+/g, ' ').toLowerCase();

/** Merge only outstanding items with the same name and unit. */
export function mergeShoppingItems(items: ShoppingItem[]): ShoppingItem[] {
  const result: ShoppingItem[] = [];
  const positions = new Map<string, number>();
  for (const item of items) {
    if (item.checked) { result.push(item); continue; }
    const key = JSON.stringify([normalize(item.name), normalize(item.unit)]);
    const position = positions.get(key);
    if (position === undefined) {
      positions.set(key, result.length);
      result.push({...item});
      continue;
    }
    const previous = result[position];
    const sameRecipe = previous.recipeId === item.recipeId;
    result[position] = {
      ...previous,
      quantity: Math.round((previous.quantity + item.quantity) * 100) / 100,
      recipeId: sameRecipe ? previous.recipeId : 'merged-ingredients',
      recipeTitle: sameRecipe ? previous.recipeTitle : 'Ingrédients fusionnés',
    };
  }
  return result;
}
