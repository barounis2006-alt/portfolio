(()=>{"use strict";
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,$=s=>[...document.querySelectorAll(s)];
const add=c=>{const d=document.createElement("div");d.className=c;d.setAttribute("aria-hidden","true");document.body.appendChild(d);return d};
add("cine-vig");if(!reduce)add("cine-grain");
const bar=add("cine-bar"),hero=$(".hero .w")[0];let tick=false;
function upd(){tick=false;const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(m>0?Math.min(1,scrollY/m):0)+")";
 if(hero&&!reduce){const p=Math.min(1,scrollY/(innerHeight*.8));hero.style.transform="translateY("+(p*50).toFixed(1)+"px)";hero.style.opacity=(1-p*.75).toFixed(3)}}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();

/* Mise au point progressive des titres et rideau sur les aperçus */
if(!reduce&&"IntersectionObserver" in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");const s=e.target.querySelector(".cine-s");if(s)s.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -8% 0px"});
 $("section:not(.hero) h2").forEach(e=>{e.classList.add("cine-h");io.observe(e)});
 $(".shot").forEach(e=>{e.classList.add("cine-s");io.observe(e.parentElement)}); /* on observe la carte : un élément entièrement rogné n'est jamais « visible » */
}

/* Séquence d'ouverture : jouée à chaque chargement */
if(reduce||!window.gsap)return;
const els=".hero h1,.hero .tag,.hero p,.hero .cta,.portrait,.pv";
gsap.killTweensOf(els);gsap.set(els,{opacity:0,y:30});
const o=document.createElement("div");o.className="cine-intro";o.setAttribute("aria-hidden","true");
o.innerHTML='<div class="cine-half cine-top"></div><div class="cine-half cine-bot"></div><div class="cine-line"></div><div class="cine-title"><b>Ahmed <span>Barouni</span></b><i>Créateur de sites web</i></div>';
document.body.appendChild(o);document.documentElement.classList.add("cine-lock");scrollTo(0,0);
const blockScroll=e=>{e.preventDefault();e.stopImmediatePropagation()};
addEventListener("wheel",blockScroll,{capture:true,passive:false});addEventListener("touchmove",blockScroll,{capture:true,passive:false});
let shown=false;const show=()=>{if(shown)return;shown=true;gsap.to(els,{opacity:1,y:0,duration:1.2,stagger:.1,ease:"power3.out",overwrite:true})};
const end=()=>{show();removeEventListener("wheel",blockScroll,{capture:true});removeEventListener("touchmove",blockScroll,{capture:true});o.remove();document.documentElement.classList.remove("cine-lock")};
const tl=gsap.timeline({onComplete:end});
tl.to(".cine-line",{scaleX:1,duration:.9,ease:"power3.inOut"})
 .from(".cine-title b",{opacity:0,y:20,filter:"blur(14px)",duration:.9,ease:"power3.out"},.25)
 .from(".cine-title i",{opacity:0,letterSpacing:".7em",duration:1,ease:"power3.out"},.5)
 .to(".cine-title",{opacity:0,duration:.4},"+=.5")
 .to(".cine-line",{opacity:0,duration:.25},"<")
 .to(".cine-top",{yPercent:-100,duration:1.1,ease:"power4.inOut"})
 .to(".cine-bot",{yPercent:100,duration:1.1,ease:"power4.inOut"},"<")
 .add(show,"<+=.35");
o.addEventListener("click",()=>tl.progress(1));
setTimeout(end,9000);
})();
