export const save = (key,val)=> localStorage.setItem(key,JSON.stringify(val))
export const load = (key)=> JSON.parse(localStorage.getItem(key))
