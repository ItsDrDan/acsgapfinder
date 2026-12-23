/* ACS Gap Finder engine: picks the questions, works out the labels, and builds the study plan.
   No page code in here, so tools/simulate.js tests the same code the students use.
   An answer is {i: question number, t: topic id, s: skill id, ok: 0|1, p: choice picked (0-3 in bank order, -1 = "Not sure yet")}. */
(function(root){
'use strict';
var CM=.15,G=[],LR=[],LW=[],i;                                   /* CM = chance credit: a right answer can be a lucky guess */
for(i=0;i<41;i++){var g0=-4+i*.2,p0=1/(1+Math.exp(-g0));G.push(g0);LR.push(Math.log(p0+(1-p0)*CM));LW.push(Math.log((1-p0)*(1-CM)))}
function logit(p){return Math.log(p/(1-p))}
function rng(seed){var s=seed|0;return function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(str){var h=2166136261>>>0,j;for(j=0;j<str.length;j++){h^=str.charCodeAt(j);h=Math.imul(h,16777619)>>>0}return h}
function shuffle(a,U){a=a.slice();for(var j=a.length-1;j>0;j--){var k=Math.floor(U()*(j+1)),x=a[j];a[j]=a[k];a[k]=x}return a}
function make(D){
 var T=D.topics,Q={},pool={},byT={};T.forEach(function(t){byT[t.id]=t});
 D.q.forEach(function(q){Q[q.i]=q;(pool[q.s]=pool[q.s]||[]).push(q)});
 function skill(t,s){return byT[t].skills.filter(function(x){return x.id===s})[0]}
 /* ---------- labels ---------- */
 /* base: the student's overall level, which each topic is compared against. Kept as it was at the check, so later practice on one topic cannot move the others. */
 function base(ans){var r=0;ans.forEach(function(a){r+=a.ok});return logit(Math.min(.9,Math.max(.1,((r+2.2)/(ans.length+4)-CM)/(1-CM))))}
 function posts(ans){var m=base(ans),out={};T.forEach(function(t){
  var l=G.map(function(g){var d=g-m-.4*t.nudge;return-d*d/2}),r=0,n=0,j,mx=-1e9,z=0,mu=0,v=0,pw=0;
  ans.forEach(function(a){if(a.t!==t.id)return;n++;r+=a.ok;for(j=0;j<41;j++)l[j]+=(a.ok?LR:LW)[j]});
  for(j=0;j<41;j++)mx=Math.max(mx,l[j]);for(j=0;j<41;j++){var q=Math.exp(l[j]-mx);z+=q;mu+=q*G[j];v+=q*G[j]*G[j];if(G[j]<-1e-9)pw+=q;else if(G[j]<1e-9)pw+=q/2}
  mu/=z;v=v/z-mu*mu;pw/=z;out[t.id]={mu:mu,sd:Math.sqrt(v),pw:pw,r:r,n:n,label:pw>=.8?'first':pw>=.6?'again':'none'}});
  /* a strong student has few topics under 50%, so the lowest three topics with a missed question are always at least "Check again" */
  T.map(function(t){return out[t.id]}).sort(function(a,b){return a.mu-b.mu}).slice(0,3).forEach(function(x){if(x.label==='none'&&x.r<x.n){x.label='again';x.low=1}});return out}
 /* ---------- picking questions ---------- */
 function used(ans){var u={},g={};ans.forEach(function(a){u[a.i]=1;var q=Q[a.i];if(q&&q.g)g[q.g]=1});return{u:u,g:g}}
 /* seen: {question number: times seen before}, so a second check or a retest starts with new questions */
 function pick(sk,ans,seen,U){var x=used(ans),c=(pool[sk]||[]).filter(function(q){return!x.u[q.i]&&!(q.g&&x.g[q.g])});if(!c.length)return null;
  var lo=Math.min.apply(null,c.map(function(q){return seen[q.i]||0}));c=c.filter(function(q){return(seen[q.i]||0)===lo});return c[Math.floor(U()*c.length)]}
 /* a skill of the topic not asked yet, busier skills a little more often; then the one asked least */
 function pickSkill(t,ans,U,skip){var n={},best=1e9,c;byT[t].skills.forEach(function(s){n[s.id]=0});ans.forEach(function(a){if(a.t===t)n[a.s]++});
  c=byT[t].skills.filter(function(s){return!(skip&&skip[s.id])});c.forEach(function(s){best=Math.min(best,n[s.id])});c=c.filter(function(s){return n[s.id]===best});
  var w=c.map(function(s){return Math.sqrt(s.set.length)}),z=w.reduce(function(a,b){return a+b},0)*U(),j=0;while(j<c.length-1&&(z-=w[j])>0)j++;return c[j]&&c[j].id}
 function one(t,ans,seen,U){var skip={},s,q;while((s=pickSkill(t,ans,U,skip))){q=pick(t+'.'+s,ans,seen,U);if(q)return{i:q.i,t:t,s:s};skip[s]=1}return null}
 /* the next question of a check that already has these answers: 2 per topic, then 11 more where they help most */
 function next(ans,seen,seed){var U=rng(hash(seed+':'+ans.length)),k=ans.length;if(k<2*T.length)return one(T[k%T.length].id,ans,seen,U);
  if(k>=3*T.length)return null;var P=posts(ans),mu=T.map(function(t){return P[t.id].mu}).sort(function(a,b){return a-b}),cut=(mu[2]+mu[3])/2,b=-1e9,w=null;
  T.forEach(function(t){var q=P[t.id],z=(q.mu-cut)/q.sd,s=q.sd*Math.exp(-z*z/2)-(q.n>=5?10:0);if(s>b){b=s;w=t.id}});return one(w,ans,seen,U)}
 /* five questions on one topic: three on what was missed, two on the rest of the topic */
 function five(t,miss,seen,seed){var U=rng(hash(seed)),ans=[],all=byT[t].skills.map(function(s){return s.id}),m=miss.filter(function(s){return all.indexOf(s)>=0}),rest=shuffle(all.filter(function(s){return m.indexOf(s)<0}),U),want=[],j;
  if(!m.length)m=[rest.shift()];for(j=0;j<3;j++)want.push(m[j%m.length]);for(j=0;j<2;j++)want.push(rest.length?rest[j%rest.length]:m[(3+j)%m.length]);
  want.forEach(function(s){var q=pick(t+'.'+s,ans,seen,U);var a=q?{i:q.i,t:t,s:s}:one(t,ans,seen,U);if(a)ans.push(a)});return shuffle(ans,U)}
 /* ---------- progress on a topic after the check ---------- */
 /* re = retests, oldest first: {d: 'YYYY-MM-DD', r: right, n: questions, miss: [skill ids]} */
 function status(t,label,re){re=re||[];if(!re.length)return{st:label,pass:0};var d={},j;for(j=re.length-1;j>=0&&re[j].r>=4;j--)d[re[j].d]=1;var p=Object.keys(d).length;return{st:p>1?'strong':p?'better':'first',pass:p}}
 function missed(t,ans,re){var n={},l=(re||[])[re?re.length-1:0];if(l&&l.miss.length)return l.miss.slice();ans.forEach(function(a){if(a.t===t&&!a.ok)n[a.s]=(n[a.s]||0)+1});return byT[t].skills.map(function(s){return s.id}).filter(function(s){return n[s]}).sort(function(a,b){return n[b]-n[a]})}
 /* ---------- the plan ---------- */
 var MIN={v:12,g:15,r:10,s:10,c:10};
 /* every step still to do for a topic. id = topic:kind:detail. v video, g game, r textbook, s five-question Final Boss set, c five-question topic check */
 function steps(t,C,tight){var re=(C.re||{})[t]||[],x=status(t,C.P[t].label,re),out=[],m=missed(t,C.ans,re),f=m[0]||byT[t].skills[0].id,s=skill(t,f),n=re.length,done=C.done||{};
  if(x.st==='strong'||x.st==='none')return out;function add(k,d){var id=t+':'+k+':'+d;if(!done[id])out.push({id:id,t:t,k:k,d:d,min:k==='v'&&s.v[0]?Math.min(MIN.v,s.v[0][3]):MIN[k]})}
  if(x.st==='first'){{if(s.v.length)add('v',f);if(s.g)add('g',f);if(!tight||(!s.v.length&&!s.g))if(s.s.length)add('r',f)}add('s',n)}
  out.push({id:t+':c:'+n,t:t,k:'c',d:n,min:MIN.c});if(x.st==='first')out.push({id:t+':c:'+(n+1),t:t,k:'c',d:n+1,min:MIN.c});return out}
 /* topics in plan order: practice first (lowest first), then check again */
 function order(C){var o={first:0,better:1,again:2};return T.map(function(t){return{t:t.id,st:status(t.id,C.P[t.id].label,(C.re||{})[t.id]).st,mu:C.P[t.id].mu}}).filter(function(x){return o[x.st]!==undefined}).sort(function(a,b){return o[a.st]-o[b.st]||a.mu-b.mu})}
 /* today's list: one topic on a short day, two or three on a long one. A topic is checked at most once a day. */
 function today(C,min,day,tight){var k=min<45?1:min<90?2:3,left=min,out=[],L=order(C).map(function(x){var re=(C.re||{})[x.t]||[],c=0;return steps(x.t,C,tight).filter(function(s){if(s.k!=='c')return true;return!c++&&!re.some(function(r){return r.d===day})})}).filter(function(l){return l.length}),A=L.splice(0,k),j=0,guard=0;
  while(A.length&&guard++<60){if(j>=A.length)j=0;var l=A[j],n=0,s;while(l.length&&n<2){s=l[0];if(out.length&&s.min>left+3){A=[];break}l.shift();out.push(s);left-=s.min;n++;if(left<5){A=[];break}}if(!A.length)break;if(!l.length){A.splice(j,1);if(L.length)A.splice(j,0,L.shift())}else j++}
  return out}
 /* how many days the rest of the plan needs, by playing it forward (every topic check passed) */
 function daysLeft(C,min,tight){var S={ans:C.ans,P:C.P,done:Object.assign({},C.done),re:{}},d=0,t;for(t in C.re||{})S.re[t]=C.re[t].slice();for(;d<400;d++){var l=today(S,min,'z'+(1000+d),tight);if(!l.length)return d;l.forEach(function(s){if(s.k==='c')(S.re[s.t]=S.re[s.t]||[]).push({d:'z'+(1000+d),r:5,n:5,miss:[]});else S.done[s.id]=1})}return d}
 /* the five Final Boss question numbers for a set step: missed skills first, none from the check when there is a choice */
 function bossSet(t,C,seed){var U=rng(hash(seed)),re=(C.re||{})[t]||[],m=missed(t,C.ans,re),had={},all=[],out=[];Object.keys(C.seen||{}).forEach(function(k){had[k]=1});
  if(!m.length)m=[byT[t].skills[0].id];var L=m.map(function(s){return shuffle(skill(t,s).set,U).sort(function(a,b){return(had[a]||0)-(had[b]||0)})});byT[t].skills.forEach(function(s){if(m.indexOf(s.id)<0)all=all.concat(s.set)});
  for(var j=0;out.length<5&&j<60;j++){var l=L[j%L.length];if(l.length)out.push(l.shift())}all=shuffle(all,U);while(out.length<5&&all.length)out.push(all.shift());return out}
 return{T:T,Q:Q,topic:function(t){return byT[t]},skill:skill,posts:posts,next:next,five:five,status:status,missed:missed,steps:steps,order:order,today:today,daysLeft:daysLeft,bossSet:bossSet,shuffle:shuffle,rng:rng,hash:hash}}
var E={make:make};if(typeof module!=='undefined'&&module.exports)module.exports=E;else root.gapEngine=E;
})(typeof window!=='undefined'?window:this);
