'use strict';
// V12.3 — bounded roster-wide search. Read-only inputs; heuristic scores, never win probabilities.
((root)=>{
const rank=(a,b)=>b.score-a.score||a.gap-b.gap||a.key.localeCompare(b.key);
const power=ms=>ms.map(m=>m.damage+m.health).sort((a,b)=>b-a).reduce((s,x,i)=>s+x*[60,30,10][i],0)/100;
const lineupKey=ms=>ms.map(m=>m.catalogueId).sort().join('|');
function discover(members,settings,assess,saved=[]){
 const {min,max,count,objective,reviewed,source}=settings;
 if(!Number.isFinite(min)||!Number.isFinite(max)||min<0||max<min||!Number.isInteger(count)||count<1||count>6)throw Error('Enter a valid power range and 1–6 teams.');
 const midpoint=(min+max)/2, span=Math.max(1,(max-min)/2), all=[],diverse=new Map(),byId=new Map(members.map(m=>[m.catalogueId,m]));let evaluated=0,qualified=0,smallPool=[];
 const top=(a,x,n)=>{if(a.length<n||rank(x,a[a.length-1])<0){a.push(x);a.sort(rank);if(a.length>n)a.pop();}};
 const known=new Map();for(const t of saved){const k=t.ids.slice().sort().join('|');if(!known.has(k))known.set(k,[]);known.get(k).push(t);}
 function add(ms){evaluated++;if(ms.length!==3||new Set(ms.map(m=>m.catalogueId)).size!==3)return;const p=power(ms);if(p<min||p>max)return;const sy=assess(ms);if(!sy||reviewed&&sy.coverage!==3)return;qualified++;const gap=Math.abs(p-midpoint),k=lineupKey(ms),s=objective==='power'?Math.max(0,100*(1-gap/span)):sy.score;const x={key:k,members:ms,power:p,gap,synergy:sy,score:s,saved:known.get(k)||[]};if(smallPool){if(smallPool.length<3000)smallPool.push(x);else smallPool=null;}top(all,x,240);for(const m of ms){if(!diverse.has(m.catalogueId))diverse.set(m.catalogueId,[]);top(diverse.get(m.catalogueId),x,6);}}
 if(source==='saved'){for(const [key,ts] of known){if(!ts.some(t=>t.eligible!==false))continue;const ms=ts[0].ids.map(id=>byId.get(id));if(ms.every(Boolean))add(ms);}}else for(let i=0;i<members.length;i++)for(let j=i+1;j<members.length;j++)for(let k=j+1;k<members.length;k++)add([members[i],members[j],members[k]]);
 const shortlist=[...new Map([...(smallPool||all),...[...diverse.values()].flat()].map(x=>[x.key,x])).values()].sort(rank);
 let beam=[{teams:[],used:new Set(),score:0,key:''}],best=beam;
 for(let d=0;d<count;d++){const next=new Map();for(const b of beam){for(const t of shortlist){if(t.members.some(m=>b.used.has(m.catalogueId)))continue;const teams=[...b.teams,t].sort(rank),key=teams.map(t=>t.key).sort().join(';');if(next.has(key))continue;const x={teams,used:new Set([...b.used,...t.members.map(m=>m.catalogueId)]),score:b.score+t.score,key};next.set(key,x);}}if(!next.size)break;beam=[...next.values()].sort((a,b)=>b.score-a.score||a.teams.reduce((s,t)=>s+t.gap,0)-b.teams.reduce((s,t)=>s+t.gap,0)||a.key.localeCompare(b.key)).slice(0,48);best=beam;}
 return {evaluated,qualified,shortlisted:shortlist.length,plans:best.filter(p=>p.teams.length).slice(0,3),top:all.slice(0,12)};
}
// Allocate each physical gear family once over the whole rotation. Search multiple member orders.
function allocate(members,pool,engine,balance=false){
 if(members.length>18||members.some(m=>!Object.hasOwn(engine.styles,m.style)||!Number.isInteger(m.slots)||m.slots<0||m.slots>3))throw Error('Invalid member combat style or gear slots.');
 const unique=[...new Map(pool.map(g=>[g.id,g])).values()];
 const options=members.map(m=>{const memo=new Map(unique.map(g=>[g.id,engine.single(g,m.style,m)]));const ranked=unique.filter(g=>memo.get(g.id).score>0).sort((a,b)=>memo.get(b.id).score-memo.get(a.id).score||a.id.localeCompare(b.id));const list=[...new Map([...ranked.slice(0,14),...ranked.filter(g=>g.g.set)].map(g=>[g.id,g])).values()];const out=[];function gen(a,start){const v=engine.evaluate(a,m.style,m,memo);out.push({items:a,score:v.score,bonuses:v.bonuses||[]});if(a.length>=m.slots)return;for(let j=start;j<list.length;j++)gen([...a,list[j]],j+1);}gen([],0);return out.sort((a,b)=>b.score-a.score||b.items.length-a.items.length);});
 const bonus=n=>balance?8*Math.min(n,3)+3*Math.min(Math.max(n-3,0),3):0;
 const sortAlloc=(a,b)=>b.rank-a.rank||b.score-a.score||b.used.size-a.used.size;
 const order=members.map((_,i)=>i),orders=[order,order.slice().sort((a,b)=>a%3-b%3||a-b),order.slice().reverse(),order.slice().sort((a,b)=>Number(['sp1','sp2','basic'].includes(members[b].style))-Number(['sp1','sp2','basic'].includes(members[a].style))||a-b),order.slice().sort((a,b)=>options[a].length-options[b].length||a-b)];let best=[];
 for(const seq of orders){let beam=[{score:0,rank:0,coverage:0,used:new Set(),loads:[]}];for(const i of seq){const next=[];for(const b of beam){let n=0;for(const o of options[i]){if(o.items.some(g=>b.used.has(g.id)))continue;const loads=b.loads.slice();loads[i]=o;const start=Math.floor(i/3)*3,prior=b.loads.slice(start,start+3).reduce((s,l)=>s+(l?.items.length||0),0),coverage=b.coverage+bonus(prior+o.items.length)-bonus(prior);next.push({score:b.score+o.score,coverage,rank:b.score+o.score+coverage,used:new Set([...b.used,...o.items.map(g=>g.id)]),loads});if(++n>=10)break;}}beam=next.sort(sortAlloc).slice(0,24);}best.push(...beam.slice(0,3));}
 const seen=new Set();return best.sort(sortAlloc).filter(x=>{const k=x.loads.map(l=>l.items.map(g=>g.id).sort().join('|')).join(';');if(seen.has(k))return false;seen.add(k);return true;}).slice(0,3);
}
root.RosterEngine={discover,allocate,power,lineupKey};
})(typeof window==='undefined'?globalThis:window);
