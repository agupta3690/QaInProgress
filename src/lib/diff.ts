export interface Difference { path: string; kind: 'added'|'removed'|'changed'; expected?: unknown; actual?: unknown }
export function compareJSON(expected: unknown, actual: unknown, path='$'): Difference[] {
  if (Object.is(expected,actual)) return [];
  if(Array.isArray(expected)&&Array.isArray(actual)){
    const result: Difference[]=[];
    for(let i=0;i<Math.max(expected.length,actual.length);i++){ const next=path+'['+i+']'; if(i>=expected.length)result.push({path:next,kind:'added',actual:actual[i]}); else if(i>=actual.length)result.push({path:next,kind:'removed',expected:expected[i]});else result.push(...compareJSON(expected[i],actual[i],next)); }
    return result;
  }
  if(expected!==null&&actual!==null&&typeof expected==='object'&&typeof actual==='object'&&!Array.isArray(expected)&&!Array.isArray(actual)){
    const a=expected as Record<string,unknown>, b=actual as Record<string,unknown>, out:Difference[]=[];
    for(const key of new Set([...Object.keys(a),...Object.keys(b)])){const next=path+'['+JSON.stringify(key)+']';if(!Object.hasOwn(a,key))out.push({path:next,kind:'added',actual:b[key]});else if(!Object.hasOwn(b,key))out.push({path:next,kind:'removed',expected:a[key]});else out.push(...compareJSON(a[key],b[key],next));}
    return out;
  }
  return [{path,kind:'changed',expected,actual}];
}
