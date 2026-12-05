const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),json=n=>JSON.parse(read(n+'.json'));
const ctx=vm.createContext({window:{}});for(const f of ['characters.js','synergy.js','supports.js','gears.js','validation.js'])vm.runInContext(read(f),ctx,{filename:f});const w=ctx.window;
for(const [name,a,b] of [['characters',w.CharacterEngine.cards,json('characters').characters],['synergy',w.SynergyEngine.data,json('synergy')],['supports',w.SupportEngine.data,json('supports')],['gears',w.GearEngine.data,json('gears')]])assert.deepEqual(JSON.parse(JSON.stringify(a)),b,`${name} JSON/runtime mismatch`);
const result=w.DataValidation.audit(w.CharacterEngine.cards,w.SynergyEngine.data,w.GearEngine.data,w.SupportEngine.data);console.log(JSON.stringify({counts:result.counts,errors:result.errors},null,2));if(result.errors.length)process.exitCode=1;
