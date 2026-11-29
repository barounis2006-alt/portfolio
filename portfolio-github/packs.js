(()=>{"use strict";
const $=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
$(".yr").forEach(e=>e.textContent=new Date().getFullYear());
const mb=$(".menu-btn")[0],nl=$(".nav-links")[0];
if(mb&&nl){mb.addEventListener("click",()=>mb.setAttribute("aria-expanded",nl.classList.toggle("open")));
nl.addEventListener("click",e=>{if(e.target.closest("a")){nl.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
addEventListener("keydown",e=>{if(e.key==="Escape"&&nl.classList.contains("open")){nl.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.focus()}})}
const LG=["fr","en"],lb=$(".lang-btn")[0];
if(lb){let s=null;try{s=localStorage.getItem("lg")}catch(e){}
const set=l=>{if(!LG.includes(l))return;root.lang=l;lb.setAttribute("aria-pressed",l==="en");try{localStorage.setItem("lg",l)}catch(e){}};
if(LG.includes(s))set(s);lb.addEventListener("click",()=>set(root.lang==="fr"?"en":"fr"))}
$("form[data-demo]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const m=$(".msg",f)[0];m.hidden=false;
m.textContent=root.lang==="en"?"Demo only: nothing was sent. On a real site this form delivers to your e-mail.":"Démonstration : aucun message n’a été envoyé. Sur un vrai site, ce formulaire arrive dans votre boîte e-mail.";f.reset()}));
$(".card").forEach(c=>c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}));
if(calm||!window.gsap)return;
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){const L=new Lenis({lerp:.1});L.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>L.raf(t*1e3));gsap.ticker.lagSmoothing(0)}
$("[data-blur]").forEach(h=>{ const parts=h.querySelectorAll(".fr,.en").length?[...h.querySelectorAll(".fr,.en")]:[h];
 parts.forEach(p=>{const label=p.textContent.trim(),kids=[...p.childNodes];p.setAttribute("aria-label",label);p.textContent="";
 kids.forEach(n=>{if(n.nodeType===3)n.textContent.trim().split(/\s+/).filter(Boolean).forEach(w=>{const s=document.createElement("span");s.textContent=w;s.style.display="inline-block";s.style.marginRight=".26em";s.setAttribute("aria-hidden","true");p.append(s)});else p.append(n.cloneNode(true))});
 gsap.from(p.querySelectorAll("span"),{opacity:0,filter:"blur(14px)",y:24,duration:1,stagger:.07,ease:"power3.out",delay:.15})})});
gsap.from(".hero p,.hero .btn,.hero .tag",{opacity:0,y:18,duration:.9,stagger:.12,delay:.6,ease:"power2.out"});
ScrollTrigger.batch("[data-rv]",{start:"top 88%",once:true,onEnter:b=>gsap.from(b,{opacity:0,y:30,duration:.8,stagger:.12,ease:"power2.out"})});
$("[data-count]").forEach(n=>{const to=+n.dataset.count,o={v:0};ScrollTrigger.create({trigger:n,start:"top 90%",once:true,onEnter:()=>gsap.to(o,{v:to,duration:1.6,ease:"power2.out",onUpdate:()=>n.textContent=Math.round(o.v)})})});
if(matchMedia("(pointer:fine)").matches)$("[data-magnet]").forEach(b=>{const x=gsap.quickTo(b,"x",{duration:.4}),y=gsap.quickTo(b,"y",{duration:.4});
b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.25);y((e.clientY-r.top-r.height/2)*.25)});b.addEventListener("pointerleave",()=>{x(0);y(0)})});
})();
