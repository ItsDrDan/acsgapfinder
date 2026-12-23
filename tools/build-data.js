/* Builds data/3A.js, data/1A.js and qstyle.css from:
     ../finalexam/data/bank-<course>.json   questions, answers, explanations, pictures (read only; c[0] is always the right answer)
     ../finalexam/index.html                the drawing code, question styles, periodic table and data sheet
     ../questionbank/bank/final-exam-*.json the link between a bank question and its id in the sorted list
     ../worksheets/tools/exam-topics*.json  every question sorted by skill
     ../games/data/hub.js                   videos, textbook sections, game links, games on hold
     tools/map.js                           the approved topic maps
   Run: node tools/build-data.js     Never edit the files in data/ by hand. Run it again whenever a Final Boss question changes. */
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..','..'),OUT=path.join(__dirname,'..');
const J=f=>JSON.parse(fs.readFileSync(path.join(R,f),'utf8')),MAP=require('./map.js'),bad=[];
global.window={};require(path.join(R,'games/data/hub.js'));const HUB=global.window.HUB_DATA;
const HOLD=new Set([].concat(HUB.hide||[])),EXTRA={periodictrends:{title:'Periodic Trends',url:'https://itsdrdan.github.io/periodictrends/'}};
/* ---- Final Boss drawing code: taken from its page, so there is one copy ---- */
const page=fs.readFileSync(R+'/finalexam/index.html','utf8'),src=page.split('\n');
const grab=n=>{const a=src.findIndex(l=>l.startsWith('function '+n+'(')||l.startsWith('const '+n+'=')||l.startsWith('let '+n+'='));if(a<0)throw Error('no '+n+' in Final Boss');let s=src[a],i=a;for(;;){try{new vm.Script(s);return s}catch(e){s+='\n'+src[++i];if(i-a>400)throw Error('cannot read '+n)}}};
const box=vm.createContext({});vm.runInContext("var esc=function(s){return String(s).replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]})};",box);
const load=n=>dig(()=>vm.runInContext(grab(n).replace(/^(const|let) /gm,'var '),box));
const dig=f=>{for(let i=0;i<300;i++)try{return f()}catch(e){const m=/^(\w+) is not defined/.exec(e.message);if(!m)throw e;load(m[1])}throw Error('too many missing pieces')};
['qHTML','optHTML','optAria','FIG'].forEach(load);
vm.runInContext('var figBlock=function(fs){return fs?\'<span class="figs">\'+fs.map(function(f){return \'<span class="fig">\'+FIG[f.type](f)+\'</span>\'}).join("")+\'</span>\':""}',box); /* same as Final Boss, but an error stops the build instead of hiding the picture */
const call=(n,...a)=>dig(()=>box[n](...a));
const hash=q=>{let h=2166136261>>>0;for(const ch of String(q.q)+'|'+q.c.join('|')){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)}; /* the same fingerprint Final Boss sends as "ver" */
const clean=h=>String(h).replace(/&(minus|times|rarr|rlarr|middot|ndash|mdash|deg|micro|mu|Delta|delta|oslash|ldquo|rdquo|divide|plusmn|frac12);/g,(m,n)=>({minus:'−',times:'×',rarr:'→',rlarr:'⇌',middot:'·',ndash:'–',mdash:'—',deg:'°',micro:'µ',mu:'μ',Delta:'Δ',delta:'δ',oslash:'ø',ldquo:'“',rdquo:'”',divide:'÷',plusmn:'±',frac12:'½'})[n]);
fs.mkdirSync(OUT+'/data',{recursive:true});
for(const c of ['3A','1A']){
 const bank=J('finalexam/data/bank-'+c+'.json'),qb=J('questionbank/bank/final-exam-'+c.toLowerCase()+'.json'),sort=J('worksheets/tools/exam-topics'+(c==='1A'?'-1a':'')+'.json');
 const keyOf={};for(const x of qb)keyOf[x.from.index]=sort[x.id.split('-')[1]];
 const sec={},vid={};for(const k of HUB.courses)if(k.id===c)for(const h of k.chapters)for(const s of ((h.read||{}).sections||[]))sec[s[0]]=[s[1],s[2]];for(const v of HUB.videos)vid[v.id]=v;
 const gameOf=(id,query)=>{const g=HUB.games.find(x=>x.id===id)||EXTRA[id];if(!g){bad.push(c+' no game '+id);return}if(HOLD.has(id))bad.push(c+' game on hold '+id);const u=new URL(g.url);u.searchParams.set('course',c);if(query)for(const [k,v] of new URLSearchParams(query))u.searchParams.set(k,v);return{t:g.title.split(' (')[0],u:u.href}};
 const where={},topics=MAP[c].map(([id,name,nudge,skills])=>({id,name,nudge,skills:skills.map(([sid,sn,keys,r])=>{keys.split(' ').forEach(k=>{if(where[k])bad.push(c+' key twice '+k);where[k]=id+'.'+sid});const o={id:sid,name:sn};
  if(r.g){const g=gameOf(r.g[0],r.g[1]);if(g)o.g=[g.t,g.u,r.g[2],r.g[3]]}
  o.v=(r.v||[]).map(([v,at])=>{const x=vid[v];if(!x){bad.push(c+' no video '+v);return}if(at>=x.duration)bad.push('start past the end '+v);return[v,at,clean(x.title),Math.max(1,Math.round((x.duration-at)/60))]});
  o.s=(r.s||[]).map(s=>{if(!sec[s]){bad.push(c+' no section '+s);return}return[s,sec[s][0].replace(/^[\d.]+\s+/,''),sec[s][1]]});return o})}));

 const mv=MAP.move[c],qs=[],set={},n={};let drawn=0;
 bank.forEach((q,i)=>{const k=keyOf[i];if(!k){bad.push(c+'-'+i+' is not sorted');return}
  if(q.off||MAP.skip[c].includes(k)||MAP.drop[c].includes(q.t+':'+k)||MAP.drop[c].includes(i))return;const w=mv[q.t+':'+k]||where[k];if(!w){bad.push(c+'-'+i+' has no place: '+q.t+':'+k);return}
  (set[w]=set[w]||[]).push(i);if(q.lo||q.d>2)return; /* Final Boss sets may use hard questions; the check and the retests use easy and medium ones */
  if(q.c.length!==4||q.c.some(x=>x==null||x===''))bad.push(c+'-'+i+' needs four choices');
  const o={i,s:w,q:clean(call('qHTML',q)),c:q.c.map((x,j)=>clean(call('optHTML',q,j))),w:clean(q.w),x:(q.x||[]).map(clean),d:q.d,v:hash(q)};if(q.g)o.g=q.g;if(q.k)o.k=1;
  if(q.cs||q.f||q.s)drawn++;if(q.cs&&q.c.some(x=>String(x).startsWith('§')))o.a=q.c.map((x,j)=>(/aria-label="([^"]*)"/.exec(call('optAria',q,j,'')||'')||[])[1]||'').map(t=>t.replace(/^Choice : /,''));
  if(/undefined|NaN(?!O|<sub>)|\[object/.test(o.q+o.c.join('')))bad.push(c+'-'+i+' has a drawing problem');if(q.f&&!/<svg|<table|class="feq/.test(o.q))bad.push(c+'-'+i+' lost its picture');
  qs.push(o);(n[w]=n[w]||[0,0,0])[q.d]++});
 topics.forEach(t=>t.skills.forEach(s=>{const w=t.id+'.'+s.id;s.set=set[w]||[];const a=n[w]||[0,0,0];s.n=a[1]+a[2];if(s.n<3)bad.push(c+' only '+s.n+' questions for '+w)}));
 const pt=vm.runInContext('('+grab('PT').replace(/^const PT=/,'').replace(/;\s*$/,'')+')',vm.createContext({})),con=vm.runInContext('('+grab('CONSTANTS').replace(/^const CONSTANTS=/,'').replace(/;\s*$/,'')+')',vm.createContext({})),giv=(vm.runInContext('('+grab('GIVEN').replace(/^const GIVEN=/,'').replace(/;\s*$/,'')+')',vm.createContext({})))[c]||[];
 const extra=(MAP.extra[c]||[]).map(([t,g,q,s])=>{const x=gameOf(g,q);if(!sec[s])bad.push(c+' no section '+s);return[t,x&&x.t,x&&x.u,s,(sec[s]||[])[1]]});
 const D={course:c,topics,q:qs,pt,con,giv,extra};
 fs.writeFileSync(OUT+'/data/'+c+'.js','/* built by tools/build-data.js: do not edit */\n(window.GAP_DATA=window.GAP_DATA||{})['+JSON.stringify(c)+']='+JSON.stringify(D).replace(/<\/script/gi,'<\\/script')+';\n');
 console.log(c,qs.length,'questions for the check and retests,',drawn,'with pictures,',(fs.statSync(OUT+'/data/'+c+'.js').size/1024|0)+' KB');topics.forEach(t=>console.log('  '+t.name.padEnd(28),String(t.nudge).padStart(5),t.skills.map(s=>s.id+' '+(n[t.id+'.'+s.id]||[]).slice(1).join('+')+' /'+s.set.length).join(', ')))}
/* ---- question styles, so pictures, tables and fractions look the same as in Final Boss ---- */
const css=page.slice(0,page.indexOf('</style>')).split('\n').filter(l=>/^\s*(\.figs\{|@media\(max-width:480px\)\{\.ftab|\.fpart\{|\.optmol\{|\.mols\{|\.frac\{|\.qeq\{|\.rxar\{|@media\(max-width:700px\)\{\.mrx|\.steps\{|\.qdata:has|@media\(max-width:560px\)\{\.qdata|@media\(max-width:480px\)\{\.qdata|@media\(max-width:360px\)\{\.ftab)/.test(l)).map(l=>l.replace(/body\.calc-open.*$/,''));
if(css.length<11)bad.push('question styles: found '+css.length+' lines');fs.writeFileSync(OUT+'/qstyle.css','/* built by tools/build-data.js from the Final Boss page: do not edit */\n'+css.join('\n')+'\n@media(max-width:480px){.qv,.qv *{white-space:normal!important}.qv .nw{white-space:nowrap!important}}\n');
if(bad.length){console.log('PROBLEMS\n'+bad.join('\n'));process.exitCode=1}else console.log('OK');
