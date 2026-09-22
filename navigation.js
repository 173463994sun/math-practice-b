"use strict";
const config=JSON.parse(document.getElementById('presentation-config').textContent);
const ids=config.locators, key=config.storage_key;
// Preserve source pixels: small screens need a full-size inspection surface.
document.querySelectorAll('.question img').forEach(img=>{
  const link=document.createElement('a');link.href=img.getAttribute('src');
  link.target='_blank';link.rel='noopener';link.textContent='放大原图（看完返回本题）';
  link.className='mfc-action-button';img.insertAdjacentElement('afterend',link);
});
let state={at:0,started:false,finished:false,paused:false,blocked:[],events:[]};
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&saved.version===config.version)state={...state,...saved};}catch{}
state.at=Math.max(0,Math.min(ids.length-1,Number.isInteger(state.at)?state.at:0));
const event=(kind,loc)=>{state.events.push({kind,locator:loc,time:new Date().toISOString()});state.version=config.version;try{localStorage.setItem(key,JSON.stringify(state));}catch{document.getElementById('status').textContent='这台设备暂时不能保存位置，请保留题号。';}};
const openHelp=()=>!!document.querySelector('.support:not([hidden])');
function show(){document.getElementById('work').hidden=!state.started||state.paused||state.finished;document.getElementById('start').hidden=state.started;document.querySelector('[data-visual-section="closure"]').hidden=!state.finished;document.querySelectorAll('.question').forEach((q,i)=>q.hidden=state.paused||i!==state.at);document.getElementById('pause').hidden=!state.paused;document.getElementById('back').disabled=state.paused||openHelp()||state.at===0;document.getElementById('next').disabled=state.paused||openHelp()||state.blocked.includes(ids[state.at+1]);document.querySelectorAll('[data-go]').forEach(b=>{b.disabled=state.paused||openHelp()||state.blocked.includes(b.dataset.go);b.setAttribute('aria-current',String(b.dataset.go===ids[state.at]));});}
function go(at){if(!state.started||state.finished||state.paused||openHelp()||at<0||at>=ids.length||state.blocked.includes(ids[at]))return;state.at=at;event('navigate',ids[at]);show();window.scrollTo(0,0);}
document.getElementById('start').onclick=()=>{state.started=true;const map=document.querySelector('[data-visual-section="map"] details');if(map)map.open=false;event('begin_presentation',ids[state.at]);show();};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(ids.indexOf(b.dataset.go)));
document.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>{document.getElementById('help-'+b.dataset.help).hidden=false;event('help_opened',b.dataset.help);show();});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{const box=document.getElementById('help-'+b.dataset.close);box.hidden=true;box.querySelectorAll('details').forEach(d=>d.open=false);event('return_to_original',b.dataset.close);show();});
document.querySelectorAll('.worked').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)event('teaching_opened',d.closest('.support').id.replace('help-',''));}));
document.querySelectorAll('.postcheck').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)event('postcheck_opened_not_answer_evidence',d.dataset.check);}));
document.querySelectorAll('[data-impasse]').forEach(b=>b.onclick=()=>{state.blocked=[...new Set([...state.blocked,...JSON.parse(b.dataset.blocked)])];state.paused=true;event('unresolved',b.dataset.impasse);show();});
document.getElementById('back').onclick=()=>go(state.at-1);
document.getElementById('next').onclick=()=>{if(state.at+1<ids.length)go(state.at+1);else{state.finished=true;event('end_navigation',ids[state.at]);show();}};
document.getElementById('stop').onclick=()=>{state.paused=true;event('pause',ids[state.at]);show();};
document.getElementById('resume').onclick=()=>{state.paused=false;event('resume_same_position',ids[state.at]);show();};
document.getElementById('end-today').onclick=()=>{state.finished=true;state.paused=false;event('end_session_not_completion',ids[state.at]);show();};
document.getElementById('choose-other').onclick=()=>{state.paused=false;document.querySelectorAll('.support').forEach(b=>b.hidden=true);event('choose_other_question_not_completion',ids[state.at]);show();document.querySelector('#work nav').scrollIntoView();};
document.getElementById('review-completed').onclick=()=>{state.finished=false;state.paused=false;event('review_completed_questions_not_new_first_answer',ids[state.at]);show();};
const reopen=document.getElementById('reopen-dependencies');
reopen.onclick=()=>{if(!state.paused||!state.blocked.length)return;event('parent_confirmed_reteaching_reopen_not_mastery',ids[state.at]);state.blocked=[];state.paused=false;document.querySelectorAll('.support').forEach(b=>{b.hidden=true;b.querySelectorAll('details').forEach(d=>d.open=false);});event('resume_after_reteaching',ids[state.at]);show();};
const originalShow=show;show=()=>{originalShow();reopen.hidden=!state.paused||!state.blocked.length;};
if(state.started){const map=document.querySelector('[data-visual-section="map"] details');if(map)map.open=false;}
show();
