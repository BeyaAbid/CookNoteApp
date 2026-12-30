import {Recipe,Category} from '@/types';
import {ImageSourcePropType} from 'react-native';
const local: Record<string,ImageSourcePropType> = {
  'r-001': require('../../assets/images/recipes/r-001.jpg'),
  'r-002': require('../../assets/images/recipes/r-002.jpg'),
  'r-003': require('../../assets/images/recipes/r-003.jpg'),
  'r-004': require('../../assets/images/recipes/r-004.jpg'),
  'r-005': require('../../assets/images/recipes/r-005.jpg'),
  'r-006': require('../../assets/images/recipes/r-006.jpg'),
  'r-007': require('../../assets/images/recipes/r-007.jpg'),
  'r-008': require('../../assets/images/recipes/r-008.jpg'),
  'r-009': require('../../assets/images/recipes/r-009.jpg'),
  'r-010': require('../../assets/images/recipes/r-010.jpg'),
  'r-011': require('../../assets/images/recipes/r-011.jpg'),
  'r-012': require('../../assets/images/recipes/r-012.jpg'),
  'r-013': require('../../assets/images/recipes/r-013.jpg'),
  'r-014': require('../../assets/images/recipes/r-014.jpg'),
  'r-015': require('../../assets/images/recipes/r-015.jpg'),
  'r-016': require('../../assets/images/recipes/r-016.jpg'),
  'r-017': require('../../assets/images/recipes/r-017.jpg'),
  'r-018': require('../../assets/images/recipes/r-018.jpg'),
  'r-019': require('../../assets/images/recipes/r-019.jpg'),
  'r-020': require('../../assets/images/recipes/r-020.jpg'),
};
const defaults: Record<Category,ImageSourcePropType> = {plat:local['r-003']!,entrée:local['r-005']!,dessert:local['r-009']!,soupe:local['r-015']!,snack:local['r-018']!};
export function categoryImage(c:Category):ImageSourcePropType{return defaults[c];}
export function recipeImage(r:Recipe):ImageSourcePropType{return r.image?{uri:r.image}:local[r.id]??defaults[r.category];}
