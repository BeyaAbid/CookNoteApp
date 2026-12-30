import {MMKV} from 'react-native-mmkv';import {createJSONStorage,StateStorage} from 'zustand/middleware';
const mmkv=new MMKV({id:'cooknote'});const adapter:StateStorage={getItem:name=>mmkv.getString(name)??null,setItem:(name,value)=>mmkv.set(name,value),removeItem:name=>mmkv.delete(name)};
export const storage=<T>()=>createJSONStorage<T>(()=>adapter);
export const themeStorage={get:(uid:string)=>mmkv.getString('theme:'+uid),set:(uid:string,value:string)=>mmkv.set('theme:'+uid,value)};
