/* Tests the real engine and the real question files with made-up students whose weak topics are known. No student data.
   Run: node tools/simulate.js [students per row] [random seed]
   Knows% = the share of a topic's questions the student can really answer. "Weak" = under 50%.
   Two kinds of student: "guesses" (25% right on what they don't know) and "says so" (uses Not sure yet; 10% right by luck).
   Each skill in a topic is a little easier or harder for each student, and so is each question. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');global.window={};for(const c of ['3A','1A'])require(R+'/data/'+c+'.js');const E=require(R+'/engine.js');
const n=+process.argv[2]||1000,U=(s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(+process.argv[3]||7);
const N=()=>Math.sqrt(-2*Math.log(1-U()))*Math.cos(2*Math.PI*U()),sig=x=>1/(1+Math.exp(-x)),lg=p=>Math.log(p/(1-p)),pc=(a,b)=>b?Math.round(100*a/b)+'%':'-';
function student(X,kind){const T=X.T,th={};if(kind==='planted'){const w=new Set(X.shuffle(T.map(t=>t.id),U).slice(0,3));T.forEach(t=>th[t.id]=lg(w.has(t.id)?.3:.75));return{th,w}}
 const g=N()*.8;T.forEach(t=>th[t.id]=g+.6*t.nudge+N()*.8);return{th}}
function check(X,th,c,len,seed){const ans=[],sk={},twin={};while(ans.length<len){const a=X.next(ans,{},seed);if(!a)throw Error('ran out at '+ans.length);const k=a.t+a.s,q=X.Q[a.i];sk[k]=sk[k]===undefined?N()*.5:sk[k];
  if(ans.some(b=>b.i===a.i)||q.g&&twin[q.g])throw Error('repeat or twin');if(q.g)twin[q.g]=1;const p=sig(th[a.t]+sk[k]+N()*.5);ans.push({...a,ok:U()<p+(1-p)*c?1:0})}
 const per={};ans.slice(0,22).forEach(a=>(per[a.t]=per[a.t]||[]).push(a.s));for(const t in per)if(per[t].length!==2||per[t][0]===per[t][1])throw Error('round 1-2 skills '+t);return X.posts(ans)}
for(const c of ['3A','1A']){const X=E.make(window.GAP_DATA[c]);console.log('\nCHEM '+c+'  ('+n+' made-up students per row)');
 console.log('  A. Three weak topics planted (knows 30%), the other eight solid (75%)');
 for(const [who,luck] of [['guesses',.25],['says so',.10]])for(const len of [22,33]){let f=0,any=0,two=0,all=0,lab=0,good=0,low2=0;for(let k=0;k<n;k++){const s=student(X,'planted'),P=check(X,s.th,luck,len,'p'+k+U()),w=[...s.w];
   const F=w.filter(t=>P[t].label==='first').length,A=w.filter(t=>P[t].label!=='none').length;f+=F;any+=A;two+=A>=2;all+=A===3;X.T.forEach(t=>{if(P[t.id].label==='first'){lab++;if(s.w.has(t.id))good++}});
   low2+=X.T.map(t=>t.id).sort((a,b)=>P[a].mu-P[b].mu).slice(0,3).filter(t=>s.w.has(t)).length>=2}
  console.log('   ',who.padEnd(8),len+' questions: planted topics marked "Practice first" '+pc(f,3*n)+', either mark '+pc(any,3*n)+'; at least 2 of 3 marked '+pc(two,n)+', all 3 '+pc(all,n)+'; at least 2 of 3 among the lowest three '+pc(low2,n)+'; "Practice first" marks that were right '+pc(good,lab)+' ('+(lab/n).toFixed(1)+' per student)')}
 console.log('  B. Knowledge spread out, like a real class');
 for(const [who,luck] of [['guesses',.25],['says so',.10]])for(const len of [22,33]){let lab=0,ok=0,solid=0,none=0,nw=0,ag=0,agw=0,vw=0,vf=0,wk=0,wf=0;for(let k=0;k<n;k++){const s=student(X),P=check(X,s.th,luck,len,'r'+k+U());
   for(const t in P){const w=s.th[t]<0,p=sig(s.th[t]),l=P[t].label;if(l==='first'){lab++;ok+=w;solid+=p>.65}else if(l==='again'){ag++;agw+=w}else{none++;nw+=w}if(w){wk++;wf+=l!=='none'}if(p<.35){vw++;vf+=l!=='none'}}}
  console.log('   ',who.padEnd(8),len+' questions: "Practice first" right '+pc(ok,lab)+' ('+(lab/n).toFixed(1)+' per student; really solid '+pc(solid,lab)+'); "Check again" weak '+pc(agw,ag)+' ('+(ag/n).toFixed(1)+'); "No gap found yet" but weak '+pc(nw,none)+'; weak topics marked '+pc(wf,wk)+', very weak (under 35%) '+pc(vf,vw))}
 /* C. plan rules */
 let bad=0,mx=0;const ck=(b,m)=>{if(!b){bad++;if(bad<8)console.log('    PLAN PROBLEM '+m)}};
 for(let k=0;k<Math.min(n,300);k++){const s=student(X),ans=[];for(let j=0;j<22;j++){const a=X.next(ans,{},'c'+k);ans.push({...a,ok:U()<sig(s.th[a.t])?1:0})}const C={ans,P:X.posts(ans),re:{},done:{},seen:{}};ans.forEach(a=>C.seen[a.i]=1);
  for(const min of [15,30,60,120]){const L=X.today(C,min,'2027-01-01'),tot=L.reduce((a,b)=>a+b.min,0),need=X.order(C).length;ck(!need||L.length,'empty day');ck(L.length<2||tot<=min+3,'too long '+min+' '+tot);ck(new Set(L.filter(x=>x.k!=='c').map(x=>x.t)).size<=(min<45?1:min<90?2:3)+1,'too many topics '+min);ck(new Set(L.map(x=>x.id)).size===L.length,'step twice');const d=X.daysLeft(C,min);ck(d<400,'never ends');if(min===30)mx=Math.max(mx,d)}
  for(const t of X.T){const F=X.five(t.id,X.missed(t.id,ans),C.seen,'f'+k);ck(F.length===5&&new Set(F.map(a=>a.i)).size===5,'five '+t.id);ck(F.every(a=>a.t===t.id),'five topic');const b=X.bossSet(t.id,C,'b'+k);ck(b.length===5&&new Set(b).size===5,'set '+t.id)}}
 console.log('  C. Plan rules checked for 300 students at 15, 30, 60 and 120 minutes: '+(bad?bad+' problems':'no problems')+'; longest plan at 30 minutes a day: '+mx+' days');if(bad)process.exitCode=1}
