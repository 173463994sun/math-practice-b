(function(global){
'use strict';
const QA=typeof location!=='undefined'&&new URLSearchParams(location.search).get('qa')==='ray-20261115';
const KEY=QA?'math-practice-b-three-chain-qa-20261115':'worksheet-b-v111-route-v1',LEGACY=QA?'math-practice-b-three-chain-qa-20261115':'worksheet-b-v110-route-v1';
const FRONT={"35": "01", "12": "02", "H03": "03", "H04": "04", "06": "05", "V36": "06", "V12": "07", "V103": "08", "V104": "09", "V06": "10", "H12": "11", "H103": "12", "19": "13"};
const probes=['L01','L02','L03','L04'];
const statusShort={"11":"待核先测：先核旧作品，已完整独立完成的分类或作图小问免做；只测缺证部分。","12":"待核先测：有完整独立原作就免做；射线已有真实未接通，先给动态示范并接步。","L01":"待核先测：口答、指认或摆物；已有同目标独立成功免测。","L02":"待核先测：看图指认即可，不另写。已有完整同目标成功免测。","L03":"待核先测：指认或短说8点、11点各发生什么，不列式。","L04":"待核先测：指认符合要求的时间卡，不另写。","01":"旧题只补缺步：沿用原图，只核尚未完成的三类角作图；完整作品免做。","02":"旧题只补缺步：沿用原剪法，只补留下纸片的顶点标记与计数；不预定必须答4或5。","07":"旧题只补缺步：沿用旧作，只核按指定起点、方向完成圆规构造的缺步，不重算两倍。","08":"旧题只补缺步：保留已有判断，只核不用刻度比较整条折线路线的过程。","09":"旧题只补缺步：先沿原作接未完成的情境选择和理由；有完整独立成功则免做。","03":"旧题只补缺步：先核原作，只补按本题顺序写完整号码与读回；不从头教所有编码。","04":"旧题只补缺步：沿用已有设计，只补尚缺的规则、指定两例与区分检验；完整独立方案免做。","05":"待核先测：先核原作，已有完整独立编码和判断免做；否则先无提示完成。","06":"旧题只补缺步：直接沿用24和8，只接题目所问的剩余及完整回答。"};
const normal=["35", "12", "H03", "H04", "06"];
const known=['02','06','07','08','09'],later=["09", "07", "08", "13", "26", "14", "15", "10", "27", "28", "29", "30", "L01", "L02", "L04", "11", "01", "02", "31", "32", "33", "34", "L03", "03", "04", "05"],holds=["H06", "H07", "H26", "H27", "H28", "H30", "H29", "H14", "H27B", "H29B", "H32"];
const direct=['06','09','12','31','32','34','35'],roots=normal.concat(later,holds);
const extra=Object.fromEntries(Array.from({length:10},(_,i)=>[String(i+1).padStart(2,'0'),String(i+16)]));
const inverse=Object.fromEntries(Object.entries(extra).map(([k,v])=>[v,k]));
const firstExit=k=>k==='35'?'V36':k==='29'?'V29B':k.startsWith('L')?'LV'+k.slice(1):k.startsWith('H')?'V1'+k.slice(1):'V'+k;
const keyOf=id=>id==='V36'?'35':id==='V29B'?'29':id.startsWith('LV')?'L'+id.slice(2):inverse[id]||(['V103','V104','V106','V107'].includes(id)?'H'+id.slice(2):id.startsWith('V')?id.slice(1):id);
const noFurtherExit=['H26','H27','H28','H30','H29','H14','H27B','H29B','H32'];
const ids=roots.concat(roots.filter(k=>!noFurtherExit.includes(k)).map(firstExit),Object.values(extra),['V29','V35','V36']),valid=id=>ids.includes(id);
const phaseOf=id=>holds.includes(keyOf(id))?'retention':later.includes(keyOf(id))?'later':'today';
function fresh(){return {version:10,compositeReviewed:{},probeObserved:0,child:'worksheet-b',cursor:'35',cursors:{today:'35',later:'14',retention:'H06'},forward35Ready:false,help:{},activated:{},secondary:{},ready:{},supportStamp:{},readyStamp:{},reused:{},pending:{},enabledLater:{},ready10:false,gate10:{ready:false,at:0},visited:[],events:[]};}
function clean(x){const s=fresh();if(!x||x.child!==s.child||![1,2,3,4,5,6,7,8,9,10].includes(x.version))return s;
 for(const name of ['help','activated','secondary','ready','reused','pending','enabledLater','compositeReviewed'])for(const id of (['help','ready'].includes(name)?ids:roots))if(x[name]&&x[name][id]===true)s[name][id]=true;
 for(const name of ['supportStamp','readyStamp'])for(const id of ids)if(x[name]&&Number.isFinite(x[name][id])&&x[name][id]>0)s[name][id]=x[name][id];
 for(const id of ids)if(s.supportStamp[id]||s.readyStamp[id])s.ready[id]=(s.readyStamp[id]||0)>=(s.supportStamp[id]||0);
 if(valid(x.cursor||'')){s.cursor=x.cursor;s.cursors[phaseOf(x.cursor)]=x.cursor;}
 for(const p of ['today','later','retention'])if(x.cursors&&valid(x.cursors[p]||'')&&phaseOf(x.cursors[p])===p)s.cursors[p]=x.cursors[p];
 s.gate10=x.gate10&&Number.isFinite(x.gate10.at)&&x.gate10.at>0?{ready:x.gate10.ready===true,at:x.gate10.at}:{ready:x.ready10===true,at:0};s.ready10=s.gate10.ready;
 s.probeObserved=Number.isFinite(x.probeObserved)?x.probeObserved:0;
 s.visited=Array.isArray(x.visited)?[...new Set(x.visited.filter(valid))]:[];s.events=Array.isArray(x.events)?x.events.slice(-100).filter(v=>v&&typeof v.type==='string'):[];
 s.forward35Ready=x.version>=9&&x.forward35Ready===true;
 s.priorPhaseCursors=x.priorPhaseCursors||x.cursors||null;s.retiredPuzzleState=x.retiredPuzzleState||null;
 if(x.version<5){
  s.retiredPuzzleState={source:'retired-self-authored-V14-before-originals',prior:s.retiredPuzzleState,values:Object.fromEntries(['help','activated','secondary','ready','reused','pending','enabledLater','supportStamp','readyStamp'].map(n=>[n,{root:x[n]?.['14'],exit:x[n]?.['V14']} ])),visited:(x.visited||[]).filter(v=>v==='14'||v==='V14'),laterCursor:x.cursors?.later};
  for(const n of ['help','activated','secondary','ready','reused','pending','enabledLater','supportStamp','readyStamp'])for(const k of ['14','V14'])delete s[n][k];
  s.visited=s.visited.filter(k=>k!=='14'&&k!=='V14');if(s.cursors.later==='14'||s.cursors.later==='V14')s.cursors.later='13';if(s.cursor==='14'||s.cursor==='V14')s.cursor=s.cursors.today;
 }
 if(x.version<6)for(const k of ['02','07','08'])if(!s.help[k]&&!s.supportStamp[k]&&!s.ready[k]&&!s.readyStamp[k]&&!s.pending[k])delete s.activated[k];
 return s;}
function merge(a,b){const s=clean(a),t=clean(b);for(const name of ['help','activated','secondary','ready','reused','pending','enabledLater','compositeReviewed'])for(const id of (['help','ready'].includes(name)?ids:roots))if(s[name][id]||t[name][id])s[name][id]=true;else delete s[name][id];
 for(const name of ['supportStamp','readyStamp'])for(const id of ids)if(Math.max(s[name][id]||0,t[name][id]||0)>0)s[name][id]=Math.max(s[name][id]||0,t[name][id]||0);else delete s[name][id];
 for(const id of ids)if(s.supportStamp[id]||s.readyStamp[id])s.ready[id]=(s.readyStamp[id]||0)>=(s.supportStamp[id]||0);
 s.gate10=s.gate10.at===t.gate10.at?{ready:s.ready10||t.ready10,at:s.gate10.at}:s.gate10.at>t.gate10.at?s.gate10:t.gate10;s.ready10=s.gate10.ready;
 s.probeObserved=Math.max(s.probeObserved,t.probeObserved);
 s.forward35Ready=s.forward35Ready||t.forward35Ready;s.visited=[...new Set(s.visited.concat(t.visited))];s.events=[...new Map(s.events.concat(t.events).map(e=>[[e.type,e.question,e.date].join('|'),e])).values()].slice(-100);
 if(b&&b.cursors)for(const p of ['today','later','retention'])if(!(b.version<5&&['14','V14'].includes(b.cursors[p]))&&valid(b.cursors[p]||'')&&phaseOf(b.cursors[p])===p)s.cursors[p]=b.cursors[p];
 if(b&&!(b.version<5&&['14','V14'].includes(b.cursor))&&valid(b.cursor||'')){s.cursor=b.cursor;s.cursors[phaseOf(b.cursor)]=b.cursor;}return s;}
function route(x,phase='today'){const s=clean(x),r=[];
 for(const k of (phase==='today'?normal:phase==='later'?later:holds)){
  if(s.reused[k]&&(!['H03','H04'].includes(k)||s.compositeReviewed[k])&&s.pending[k]&&s.help[k]){r.push(firstExit(k));continue;}
  if((s.reused[k]&&(!['H03','H04'].includes(k)||s.compositeReviewed[k]))||(k==='10'&&!s.ready10)||(phase!=='today'&&!s.enabledLater[k]))continue;
  r.push(k);if(!noFurtherExit.includes(k)&&(s.activated[k]||s.help[k]))r.push(firstExit(k));if(s.secondary[k]&&extra[k]&&s.ready[firstExit(k)])r.push(extra[k]);
 }return r;}
function nextAfterSupport(id,x){const s=clean(x),k=keyOf(id);if(!valid(id)||noFurtherExit.includes(k))return null;
 if((id==='35'&&!s.forward35Ready)||!s.ready[id])return '接续.html?from='+encodeURIComponent(id);
 return id.startsWith('V')?extra[k]||null:firstExit(k);}
const API={fresh,clean,merge,route,phaseOf,keyOf,nextAfterSupport,extra};global.CKL110Route=API;if(typeof module!=='undefined')module.exports=API;if(typeof document==='undefined')return;
const param=new URLSearchParams(location.search);let stored=null,passed=null;
try{stored=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem(LEGACY)||'null');}catch(_){}try{passed=JSON.parse(param.get('route')||'null');}catch(_){}
try{if(stored&&stored.version<9&&!localStorage.getItem(KEY+'-before-v9'))localStorage.setItem(KEY+'-before-v9',JSON.stringify(stored));}catch(_){}
let state=passed?merge(stored,passed):clean(stored);const nested=/\/(题目|教学|孩子页)\//.test(decodeURI(location.pathname)),root=nested?'../':'';
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch(_){const e=document.getElementById('save-warning');if(e)e.hidden=false;return false;}}
function dest(path){const hit=path.match(/(?:题目|教学)\/([^/?#]+)\.html/);if(hit&&FRONT[hit[1]])path=root+'孩子页/'+FRONT[hit[1]]+'.html'+((/教学\//.test(path)&&['H03','H04'].includes(hit[1]))?'?teach=1':'');const u=new URL(path,location.href);u.searchParams.set('rev','mirror-20261115g');if(QA)u.searchParams.set('qa','ray-20261115');if(persist())u.searchParams.delete('route');else u.searchParams.set('route',JSON.stringify(state));return u.href;}
function pageFor(id){if(FRONT[id])return root+'孩子页/'+FRONT[id]+'.html';const teaching=state.help[id]||direct.includes(id);return root+(teaching?'教学/':'题目/')+id+'.html';}
function go(path){location.href=dest(path);}
function event(type,id){state.events.push({type,question:id,date:new Date().toISOString(),not_mastery:true});}
function noteSupport(q){state.supportStamp[q]=Math.max(Date.now(),(state.readyStamp[q]||0)+1,(state.supportStamp[q]||0)+1);state.ready[q]=false;state.help[q]=true;}
const id=document.body.dataset.qid;
const probeAdult=/探针陪学\.html$/.test(decodeURI(location.pathname));
if(probeAdult){
 const panel=document.getElementById('probe-adult-content'),intake=document.getElementById('probe-intake');
 if(state.probeObserved){panel.hidden=false;intake.hidden=true;}
 if((param.get('from')||'').startsWith('LV')){const failed='L'+param.get('from').slice(2);for(const b of panel.querySelectorAll('[data-ready]'))if(b.dataset.ready===failed)b.disabled=true;const n=document.createElement('p');n.className='probe-pending';n.textContent='这道验证若也需要帮助，只记受助和待验，不把同题重做签独立。先保存实际表现、改变教法。';panel.prepend(n);}
}
for(const btn of document.querySelectorAll('[data-probe-observed]'))btn.addEventListener('click',()=>{state.probeObserved=Date.now();event('adult_saved_probe_observations_not_mastery','L04');persist();go('探针陪学.html');});

if(id&&valid(id)){
 if(FRONT[id]&&!decodeURI(location.pathname).includes('/孩子页/')){location.replace(dest(root+'孩子页/'+FRONT[id]+'.html'));return;}
 const k=keyOf(id),phase=phaseOf(id),teaching=document.body.dataset.teaching==='true';
 if(probes.includes(k)&&((teaching&&!state.probeObserved)||(id.startsWith('LV')&&(!state.probeObserved||!state.ready[k])))){location.replace(dest(root+'观察接续.html'));return;}
 if(id==='H14'&&!state.enabledLater.H14){location.replace(dest(root+'后续.html#chain-H14'));return;}
 if(id==='10'&&!state.ready10){location.replace(dest(root+'陪学.html#10'));return;}
 const needsReady=inverse[id]?firstExit(k):(['V31','V32','V33','V34','V35','V36','V29B'].includes(id)||id.startsWith('V')&&state.help[k])?k:null;
 if(!teaching&&((inverse[id]&&(!state.secondary[k]||!state.ready[firstExit(k)]))||(needsReady&&!state.ready[needsReady])||(id==='V36'&&!state.forward35Ready))){
  event('unready_exit_navigation_kept_pending',id);persist();location.replace(dest(root+'接续.html?from='+encodeURIComponent(needsReady||firstExit(k))));return;
 }

 if(teaching){if(['31','32','33','34'].includes(id))state.enabledLater[id]=true;if(!state.help[id])noteSupport(id);state.help[id]=true;state.pending[k]=true;if(roots.includes(id))state.activated[k]=true;event('support_displayed',id);}
 state.cursors[phase]=id;if(phase==='today')state.cursor=id;if(!state.visited.includes(id))state.visited.push(id);persist();
 if((state.help[id]||direct.includes(id))&&!teaching){location.replace(dest(root+'教学/'+id+'.html'));return;}
 const r=route(state,phase),at=r.indexOf(id),landing=phase==='today'?root+'index.html#review':root+'后续.html';
 const prev=document.getElementById('prev'),next=document.getElementById('next');if(prev)prev.href=dest(at>0?pageFor(r[at-1]):landing);
 let n=at>=0&&at<r.length-1?pageFor(r[at+1]):phase==='today'?root+'完成.html':landing;
 if(id==='V35')n=root+'教学/35.html';
 if(probes.includes(id)&&!state.probeObserved&&id==='L03')n=root+'观察接续.html';
 if(teaching&&!state.ready[id])n=root+'接续.html?from='+encodeURIComponent(id);if(next)next.href=dest(n);
 const pos=FRONT[id]||'';
 const box=document.getElementById('position');if(box)box.textContent=pos;for(const e of document.querySelectorAll('.live-order'))e.textContent=pos;
}
const cont=document.getElementById('continue');if(cont){const r=route(state);let cur=r.includes(state.cursors.today)?state.cursors.today:r[0];
// A pending supported task moved to the later section stays recoverable, never silently erased.
const old=state.cursor;if(valid(old)&&!r.includes(old)&&state.pending[keyOf(old)]&&state.help[keyOf(old)])cur=old;
cont.href=dest(cur?pageFor(cur):'完成.html');
const list=document.getElementById('today-list');if(list){list.innerHTML='';for(const q of normal){const li=document.createElement('li');li.dataset.statusId=q;const a=document.createElement('a');a.href=dest(pageFor(q));a.textContent=FRONT[q]||q;li.append(a);if(state.reused[q]&&(!['H03','H04'].includes(q)||state.compositeReviewed[q]))li.append(' 已沿用完整作品，免做');list.append(li);}}
for(const e of document.querySelectorAll('[data-today-open]')){const q=e.dataset.todayOpen;e.href=dest(pageFor(q));}
}
const from=param.get('from');if(valid(from||'')){const rt=document.getElementById('return-task'),ac=document.getElementById('adult-continue');if(rt)rt.href=dest(pageFor(from));if(ac)ac.href=dest((probes.includes(keyOf(from))?'探针陪学.html':(['11','12','13','14','15','H03','26','27','28','H26','H27','H28','29','30','H30','H29','31','32','33','34'].includes(keyOf(from))?'补链陪学.html':'陪学.html'))+'?from='+encodeURIComponent(from)+'#'+keyOf(from));}
if(inverse[from]){const note=document.createElement('p');note.className='waiting';note.textContent='当前回看的是'+from+'。这道出口若也需要数学帮助，只记受助和待验证；本页不会把同一道出口再派一次。先保存原答、调整教法，再安排下一次不同完整验证。';document.querySelector('header').appendChild(note);for(const b of document.querySelectorAll('[data-ready]'))b.disabled=true;}
for(const a of document.querySelectorAll('a[href]')){const raw=a.getAttribute('href');if(!raw||raw.startsWith('http')||raw.endsWith('.pdf')||raw.startsWith('mailto:'))continue;a.href=dest(raw);}
for(const a of document.querySelectorAll('[data-teach]'))a.addEventListener('click',function(e){e.preventDefault();const q=this.dataset.teach,k=keyOf(q);if(!valid(q))return;noteSupport(q);if(['14','31','32','33','34'].includes(q))state.enabledLater[q]=true;state.pending[k]=true;if(roots.includes(q))state.activated[k]=true;event('teaching_assigned',q);persist();go(root+'教学/'+q+'.html');});
for(const b of document.querySelectorAll('[data-ready]')){const q=b.dataset.ready;if((probes.includes(q)&&(!state.probeObserved||!state.help[q]))||(['11','12','13','14','15','H03','26','27','28','H26','H27','H28','29','30','H30','H29'].includes(q)&&!state.help[q]))b.disabled=true;}
for(const b of document.querySelectorAll('[data-ready]'))b.addEventListener('click',function(){const q=this.dataset.ready,k=keyOf(q);if(!valid(q)||noFurtherExit.includes(k))return;const dst=q.startsWith('V')?extra[k]:firstExit(k);if(!dst)return;if(q==='35')state.forward35Ready=true;state.readyStamp[q]=Math.max(Date.now(),(state.supportStamp[q]||0)+1);state.ready[q]=true;if(q.startsWith('V'))state.secondary[k]=true;else state.activated[k]=true;event('adult_confirmed_key_step_not_mastery',q);persist();go(root+'题目/'+dst+'.html');});
for(const b of document.querySelectorAll('[data-use-work]'))b.addEventListener('click',function(){const k=this.dataset.useWork;state.reused[k]=true;if(['H03','H04'].includes(k))state.compositeReviewed[k]=true;event('parent_reused_existing_complete_work',k);persist();this.disabled=true;this.textContent='沿用原作品，本组免派';});
for(const b of document.querySelectorAll('[data-prerequisite]'))b.addEventListener('click',function(){state.ready10=true;state.enabledLater['10']=true;state.gate10={ready:true,at:Date.now()};event('parent_confirmed_prerequisite_for_10','10');persist();go('题目/10.html');});
for(const b of document.querySelectorAll('[data-defer]'))b.addEventListener('click',function(){state.ready10=false;state.gate10={ready:false,at:Date.now()};event('parent_deferred_10_prerequisite_pending','10');persist();this.disabled=true;this.textContent='10已留后续';});
for(const b of document.querySelectorAll('[data-rule-start]'))b.addEventListener('click',()=>{state.enabledLater.H03=true;event('adult_assigned_rule_change_not_mastery','H03');persist();go(pageFor('H03'));});
for(const b of document.querySelectorAll('[data-enable-retention]'))b.addEventListener('click',function(){const k=this.dataset.enableRetention;state.enabledLater[k]=true;event('adult_scheduled_later_retention_not_mastery',k);persist();go(pageFor(k));});
for(const b of document.querySelectorAll('[data-enable-later]'))b.addEventListener('click',function(){const k=this.dataset.enableLater;state.enabledLater[k]=true;event('adult_assigned_later_task',''+k);persist();go(pageFor(k));});
if(document.getElementById('supplement-content')&&(param.get('from')||'').startsWith('V')){const k=keyOf(param.get('from'));for(const b of document.querySelectorAll('[data-ready]'))if(b.dataset.ready===k)b.disabled=true;for(const a of document.querySelectorAll('[data-teach]'))if(a.dataset.teach===k){a.removeAttribute('data-teach');a.removeAttribute('href');a.textContent='此出口若仍受助，先保留原答、改变教法，另题验证待安排；不重派同出口。';}}
if(state.visited.includes('V14'))for(const b of document.querySelectorAll('[data-ready="14"]')){b.disabled=true;b.textContent='V14已有使用记录；保留原停点，若受助则另配新出口，不重派签独立。';}
if(param.get('from')==='H14'){for(const b of document.querySelectorAll('[data-enable-retention="H14"]'))b.disabled=true;const n=document.createElement('p');n.textContent='若H14用了数学帮助，只记受助与保持待证；保留原答，回14改教，不重做H14或V14签独立。';document.querySelector('main')?.prepend(n);}

const mixedRoots=['26','27','28','29','30'];
for(const b of document.querySelectorAll('[data-open-mixed]'))b.addEventListener('click',()=>{for(const k of mixedRoots)if(!state.reused[k])state.enabledLater[k]=true;event('adult_scheduled_mixed_not_mastery','u5');persist();go('混合检验.html');});
if(document.body.dataset.stage==='mixed'){
 let count=0,waiting=[];
 for(const k of mixedRoots){
  let selected=state.reused[k]?null:state.help[k]?(state.ready[k]&&!state.help[firstExit(k)]?firstExit(k):null):k;
  if(!selected&&!state.reused[k])waiting.push(k);
  for(const el of document.querySelectorAll('[data-mixed-item]'))if(keyOf(el.dataset.mixedItem)===k){el.hidden=el.dataset.mixedItem!==selected;if(!el.hidden)count++;}
 }
 const n=document.getElementById('mixed-count');if(n)n.textContent='本次最多'+count+'道，已会同题免做；不是今天加派。'+(waiting.length?'另有'+waiting.join('、')+'组尚待接步或验证，先续原补教，不裸测。':'');
}
persist();
})(typeof window==='undefined'?globalThis:window);
