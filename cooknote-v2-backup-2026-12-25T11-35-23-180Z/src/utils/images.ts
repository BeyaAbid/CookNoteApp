import {Recipe} from '@/types';import {ImageSourcePropType} from 'react-native';
const defaults={plat:require('../../assets/images/plat.png'),entrée:require('../../assets/images/entree.png'),dessert:require('../../assets/images/dessert.png'),soupe:require('../../assets/images/soupe.png'),snack:require('../../assets/images/snack.png')};
export function recipeImage(r:Recipe):ImageSourcePropType{return r.image?{uri:r.image}:defaults[r.category];}
