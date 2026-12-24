export function mapValues<K extends string, V, U>(obj: Record<K, V>, f: (v: V, k: K)=>U): Record<K, U>{
  return Object.fromEntries((Object.entries(obj) as [K, V][]).map(([k,v])=>[k, f(v,k)])) as Record<K, U>;
}

//returns index of, max
export function arrMaxBy<T>(arr: Array<T>, f: (t: T)=>number): [number, T]{
  return arr.reduce(([maxIndex, max], val, i)=>{
    const x = f(val);
    return x > f(max) ? [i, arr[i]] : [maxIndex, max];
  }, [0, arr[0]])
}
export function arrMinBy<T>(arr: Array<T>, f: (t: T)=>number): [number, T]{ return arrMaxBy(arr, (t: T)=>(-f(t))) }
export function arrMax(arr: Array<number>): [number, number]{ return arrMaxBy(arr, (t)=>t)}
export function arrMin(arr: Array<number>): [number, number]{ return arrMinBy(arr, (t)=>(t))}