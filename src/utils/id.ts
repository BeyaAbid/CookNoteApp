import QuickCrypto from 'react-native-quick-crypto';const {randomBytes}=QuickCrypto;
export const newId=()=>randomBytes(16).toString('hex');

