let ac,muted=false;try{muted=localStorage.getItem('mute')==='1'}catch{}
function sound(t){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
({click:[600],good:[523,659,784],bad:[160,120],win:[523,659,784,1047,784,1047]})[t].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),d=t==='click'?.04:.13,s=ac.currentTime+i*d;o.type=t==='bad'?'sawtooth':'square';o.frequency.value=f;g.gain.setValueAtTime(.06,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)})}catch{}}
function beep(f){sound(f<300?'bad':'good')}
const BTN='bevel-btn bg-window-chrome text-on-window-chrome border-2 border-window-border rounded-xs px-3 py-2 cursor-pointer';
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
function popup(title,html){const d=el('dialog','p-0 w-[92vw] max-w-md bg-light-surface text-light-on-surface border-2 border-window-border os-window-shadow',`<div class="flex justify-between items-center bg-light-primary text-light-on-primary px-3 py-1"><b>${title}</b><button class="${BTN}">×</button></div><div class="p-4 flex flex-col gap-3">${html}</div>`);document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();return d}
document.addEventListener('DOMContentLoaded',()=>{
const all=[...document.querySelectorAll('button,a,span,div')],m=el('button',BTN,muted?'🔇':'🔊'),mark=all.find(e=>e.textContent.trim()==='_');
m.onclick=()=>{muted=!muted;try{localStorage.setItem('mute',muted?'1':'0')}catch{}m.innerHTML=muted?'🔇':'🔊'};
if(mark)mark.before(m);else{m.style.cssText='position:fixed;right:8px;bottom:8px;z-index:50';document.body.append(m)}
const go={'Menu':'index','Materi':'materi','Petunjuk':'petunjuk','Evaluasi':'evaluasi','Profil Pengembang':'petunjuk.html#profil','Simulasi':'simulasi','Aktivitas':'aktivitas'};
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b||b===m)return;sound('click');
const k=b.textContent.replace(/[^A-Za-z ]/g,'').trim(),h=b.getAttribute('href'),to=go[k]?(go[k].includes('.')?go[k]:go[k]+'.html'):null;
if(b.getAttribute('role')!=='tab'&&(to||(h&&h.endsWith('.html')))){e.preventDefault();setTimeout(()=>location.href=to||h,90)}},true);
window.pageInit&&window.pageInit()});
