(()=>{"use strict";
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());
const t=document.querySelector('.menu-btn'),n=document.querySelector('.nav-links');
if(t&&n)t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});
n&&n.addEventListener('click',e=>{if(e.target.tagName==='A')n.classList.remove('open')});
document.querySelectorAll('[data-toggle]').forEach(b=>b.addEventListener('click',()=>{
 const d=document.getElementById(b.dataset.toggle),o=d.hidden;d.hidden=!o;b.setAttribute('aria-expanded',o)}));
document.querySelectorAll('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{
 e.preventDefault();const m=f.querySelector('.msg');m.hidden=false;
 m.textContent='Démonstration : aucun message n’a été envoyé, ce site n’a pas de serveur. Sur un vrai site, ce formulaire serait relié à un e-mail ou à WhatsApp.';f.reset()}));
const r=document.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
 r.forEach(e=>io.observe(e))}else r.forEach(e=>e.classList.add('in'));
const lb=document.querySelector('.lang-btn');
if(lb){try{const s=localStorage.getItem('lg');if(s)document.documentElement.lang=s}catch(e){}
lb.addEventListener('click',()=>{const l=document.documentElement.lang==='fr'?'en':'fr';document.documentElement.lang=l;try{localStorage.setItem('lg',l)}catch(e){}})}
})();
