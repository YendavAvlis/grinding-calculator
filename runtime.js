'use strict';
// V13.6: coalesce hidden output work; data writes and form state remain synchronous.
window.DashboardRuntime=(()=>{
 const pending=new Map(), counts={deferred:0,rendered:0,unchangedWrites:0,actions:0}, times=new Map();let scheduled=false, flushing=false;
 const visible=id=>{const n=document.getElementById(id);return !!n&&!n.closest('.dash-view[hidden], section.panel[hidden], .ux-off');};
 function record(name,ms){const x=times.get(name)||{count:0,last:0,max:0};x.count++;x.last=ms;x.max=Math.max(x.max,ms);times.set(name,x);}
 function defer(key,ids,fn){const active=ids.some(visible);if(active){pending.delete(key);counts.rendered++;return false;}pending.set(key,{ids,fn});counts.deferred++;return true;}
 function flush(){if(flushing)return;flushing=true;try{for(const [key,job] of [...pending]){if(pending.get(key)!==job||!job.ids.some(visible))continue;pending.delete(key);const t=performance.now();job.fn();record(key,performance.now()-t);}}finally{flushing=false;}}
 function schedule(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;flush();});}
 function debounce(fn,delay=120){let token;return function(...args){clearTimeout(token);const self=this;token=setTimeout(()=>fn.apply(self,args),delay);};}
 function busy(id){const b=document.getElementById(id),fn=b?.onclick;if(!fn)return;let working=false;b.onclick=function(e){if(working)return;working=true;const original=[...b.childNodes];b.textContent='Calculating…';b.setAttribute('aria-busy','true');const was=b.disabled;b.disabled=true;const t=performance.now();setTimeout(()=>{try{b.disabled=was;fn.call(b,e);}finally{working=false;if(b.textContent==='Calculating…')b.replaceChildren(...original);b.removeAttribute('aria-busy');counts.actions++;record(id,performance.now()-t);}},40);};}
 function report(){return {...counts,pending:pending.size,operations:[...times].map(([name,v])=>({name,...v}))};}
 function init(){const host=document.querySelector('.ux-backup');if(!host)return;const d=document.createElement('details');d.className='runtime-diagnostics';const s=document.createElement('summary');s.textContent='Performance diagnostics';const p=document.createElement('p');p.className='helper';p.setAttribute('role','status');const b=document.createElement('button');b.type='button';b.className='action';b.textContent='Refresh diagnostics';const update=()=>{const r=report();p.textContent=`This session: ${r.deferred} deferred render requests; ${r.pending} pending workspaces/outputs; ${r.rendered} active render requests; ${r.unchangedWrites} unchanged storage writes skipped; ${r.actions} timed calculations. `+r.operations.slice(-4).map(x=>`${x.name}: ${Math.round(x.last)} ms (last)`).join(' · ');};b.onclick=update;d.addEventListener('toggle',()=>{if(d.open)update();});d.append(s,p,b);host.append(d);}
 return {defer,schedule,flush,debounce,busy,report,init,record,unchanged:()=>counts.unchangedWrites++,visible};
})();
