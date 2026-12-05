'use strict';
// V12.2: exact, bounded multi-resource planning. No game transactions.
((root)=>{
 const keys=['Power Credits','Nth Metal','Alliance Credits','Red shards','Blue shards','Green shards','Purple shards'];
 const packs=[{id:'nth',name:'Nth Metal Pack',price:200,source:'https://injustice-mobile.fandom.com/wiki/Nth_Metal_Pack'},{id:'pro',name:'Nth Metal Pro Pack',price:400,source:'https://injustice-mobile.fandom.com/wiki/Nth_Metal_Pro_Pack'},{id:'ultimate',name:'Nth Metal Ultimate Pack',price:800,source:'https://injustice-mobile.fandom.com/wiki/Nth_Metal_Ultimate_Pack'}];
 const MAX=16, int=(n,min=0,max=1e9)=>Number.isInteger(n)&&n>=min&&n<=max, vec=(v,nullable=true)=>Array.isArray(v)&&v.length===keys.length&&v.every(n=>nullable&&n===null||int(n)), zero=()=>keys.map(()=>0);
 const initial=()=>({balances:keys.map(()=>null),reserves:zero(),items:[],includePacks:false});
 const validItem=x=>x&&typeof x.id==='string'&&x.id.length>0&&['gear','promotion','support','pack','manual'].includes(x.kind)&&typeof x.label==='string'&&x.label.length<=300&&typeof x.group==='string'&&x.group.length>0&&x.group.length<=300&&int(x.priority,1,10)&&vec(x.cost)&&typeof x.detail==='string'&&x.detail.length<=1500&&x.meta&&typeof x.meta==='object'&&!Array.isArray(x.meta);
 function valid(p){return !!p&&vec(p.balances)&&vec(p.reserves,false)&&typeof p.includePacks==='boolean'&&Array.isArray(p.items)&&p.items.length<=MAX&&p.items.every(validItem)&&new Set(p.items.map(x=>x.id)).size===p.items.length;}
 const spendable=(b,r)=>b.map((v,i)=>v===null?null:Math.max(0,v-r[i]));
 const fits=(cost,available)=>cost.every((n,i)=>n!==null&&(n===0||available[i]!==null&&n<=available[i]));
 function solve(plan,blocked={}){if(!valid(plan))return null;const available=spendable(plan.balances,plan.reserves),excluded=[],candidates=[];for(const item of plan.items){let reason=blocked[item.id];if(!reason&&item.kind==='pack'&&!plan.includePacks)reason='Random pack spending is disabled';if(!reason&&item.cost.some(n=>n===null))reason='Incomplete cost data';if(!reason&&!fits(item.cost,available))reason=item.cost.some((n,i)=>n>0&&available[i]===null)?'Required balance unknown':'Exceeds available budget after reserves';if(reason)excluded.push({item,reason});else candidates.push(item);}
 let best={items:[],cost:zero(),score:0},tested=0;const alternatives=[];
 function better(a,b){if(a.score!==b.score)return b.score-a.score; // prefer lower consumption lexicographically only for equal user priority
 for(let i=0;i<keys.length;i++)if(a.cost[i]!==b.cost[i])return a.cost[i]-b.cost[i];return a.items.map(x=>x.id).join('|').localeCompare(b.items.map(x=>x.id).join('|'));}
 function visit(i,cost,items,groups,score){if(i===candidates.length){tested++;const row={items:items.slice(),cost:cost.slice(),score};if(better(row,best)<0)best=row;if(items.length){alternatives.push(row);alternatives.sort(better);if(alternatives.length>4)alternatives.pop();}return;}visit(i+1,cost,items,groups,score);const x=candidates[i];if(groups.has(x.group))return;const next=cost.map((n,j)=>n+x.cost[j]);if(!fits(next,available))return;groups.add(x.group);items.push(x);visit(i+1,next,items,groups,score+x.priority);items.pop();groups.delete(x.group);}
 visit(0,zero(),[],new Set(),0);return {available,best,alternatives:alternatives.filter(a=>a.items.map(x=>x.id).join('|')!==best.items.map(x=>x.id).join('|')),excluded,tested,remaining:plan.balances.map((n,i)=>n===null?null:n-best.cost[i])};}
 root.ResourceEngine={keys,packs,MAX,initial,valid,zero,spendable,fits,solve};
})(typeof window==='undefined'?globalThis:window);
