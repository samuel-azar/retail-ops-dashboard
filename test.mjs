import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const input=value=>({value,validity:{valid:true},get valueAsNumber(){return Number(this.value)}});
const ids={start:input(0),end:input(0),sales:{},diff:{},cash:{},status:{},reset:{}};
let lines;
const body={set innerHTML(markup){
 lines=markup.split('<tr>').slice(1).map(row=>{
   const values=[...row.matchAll(/value="(\d+)"/g)].map(m=>input(+m[1]));
   return {querySelectorAll:()=>values,lastElementChild:{}};
 });
}};
const document={
 getElementById:key=>ids[key],querySelector:()=>body,addEventListener(){},
 querySelectorAll:key=>key==='tbody tr'?lines:[ids.start,ids.end,...lines.flatMap(l=>l.querySelectorAll())]
};
const ctx={document};
vm.runInNewContext(script,ctx);
assert.equal(ids.cash.textContent,'$211.00');
assert.equal(ids.status.textContent,'Recount Pastry and cash.');
ids.end.value=211;
lines[1].querySelectorAll()[3].value=11;
ctx.update();
assert.equal(ids.status.textContent,'Stock and cash balance.');
lines[0].querySelectorAll()[1].value=99;
ctx.update();
assert.equal(ids.cash.textContent,'—');
ids.reset.onclick();
assert.equal(ids.diff.textContent,'$-1.00');
console.log('Shift logic passed');
