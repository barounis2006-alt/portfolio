(()=>{"use strict";
/* Ouverture cinématographique propre à chaque pack, jouée à chaque chargement. Un clic la passe. */
if(matchMedia("(prefers-reduced-motion:reduce)").matches||!window.gsap)return;
const cls=document.body.className,kind=cls.includes("p3")?3:cls.includes("p2")?2:1;
const els=".hero h1 span,.hero p,.hero .btn,.hero .tag";
gsap.killTweensOf(els);gsap.set(els,{opacity:0,y:24,filter:"blur(12px)"});
const letters=t=>t.split("").map(c=>c===" "?" ":'<span class="pc-l">'+c+"</span>").join("");
const o=document.createElement("div");o.className="pc k"+kind;o.setAttribute("aria-hidden","true");
if(kind===1)o.innerHTML='<div class="pc-panel"></div><div class="pc-title"><div class="pc-mark"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" pathLength="1"></circle></svg><span>NH</span></div><b>Nour Hamdi</b><i>Autrice et conférencière</i></div>';
if(kind===2)o.innerHTML='<div class="pc-half l"></div><div class="pc-half r"></div><div class="pc-frame"></div><div class="pc-vline"></div><div class="pc-title"><b>'+letters("Nour Hamdi")+'</b><i>Autrice et conférencière</i></div>';
if(kind===3)o.innerHTML='<div class="pc-glow"></div><div class="pc-line"></div><div class="pc-title"><b>Nour Hamdi</b><i>Autrice et conférencière</i></div>';
document.body.appendChild(o);document.documentElement.classList.add("pc-lock");
const block=e=>{e.preventDefault();e.stopImmediatePropagation()};
addEventListener("wheel",block,{capture:true,passive:false});addEventListener("touchmove",block,{capture:true,passive:false});
let shown=false,done=false;
const show=()=>{if(shown)return;shown=true;gsap.to(els,{opacity:1,y:0,filter:"blur(0px)",duration:1,stagger:.05,ease:"power3.out",overwrite:true,clearProps:"filter,opacity,transform"})};
const end=()=>{if(done)return;done=true;show();removeEventListener("wheel",block,{capture:true});removeEventListener("touchmove",block,{capture:true});o.remove();document.documentElement.classList.remove("pc-lock");if(window.ScrollTrigger)ScrollTrigger.refresh()};
const tl=gsap.timeline({onComplete:end});
if(kind===1){
 tl.to(".pc.k1 circle",{strokeDashoffset:0,duration:1.3,ease:"power2.inOut"})
  .from(".pc.k1 .pc-mark span",{opacity:0,duration:.7},.5)
  .from(".pc.k1 .pc-title b,.pc.k1 .pc-title i",{opacity:0,y:14,duration:.8,stagger:.15,ease:"power3.out"},.9)
  .to(".pc.k1 .pc-title",{opacity:0,duration:.4},"+=.55")
  .to(".pc.k1 .pc-panel",{yPercent:-100,duration:1.2,ease:"power4.inOut"})
  .add(show,"<+=.55");
}else if(kind===2){
 tl.to(".pc.k2 .pc-frame",{opacity:1,duration:.8},0)
  .from(".pc.k2 .pc-l",{yPercent:60,opacity:0,duration:.8,stagger:.06,ease:"power3.out"},.2)
  .from(".pc.k2 .pc-title i",{opacity:0,letterSpacing:".7em",duration:1},.7)
  .to(".pc.k2 .pc-title,.pc.k2 .pc-frame",{opacity:0,duration:.4},"+=.6")
  .to(".pc.k2 .pc-vline",{scaleY:1,duration:.6,ease:"power2.inOut"},"<")
  .to(".pc.k2 .pc-half.l",{xPercent:-100,duration:1.3,ease:"power4.inOut"})
  .to(".pc.k2 .pc-half.r",{xPercent:100,duration:1.3,ease:"power4.inOut"},"<")
  .to(".pc.k2 .pc-vline",{opacity:0,duration:.3},"<")
  .add(show,"<+=.55");
}else{
 gsap.set(o,{"--r":"0%"});
 tl.to(".pc.k3 .pc-glow",{opacity:1,duration:1.1},0)
  .to(".pc.k3 .pc-line",{scaleX:1,duration:1,ease:"power3.inOut"},.2)
  .from(".pc.k3 .pc-title b",{opacity:0,y:20,filter:"blur(16px)",duration:1,ease:"power3.out"},.4)
  .from(".pc.k3 .pc-title i",{opacity:0,letterSpacing:".8em",duration:1.1},.7)
  .to(".pc.k3 .pc-title,.pc.k3 .pc-line,.pc.k3 .pc-glow",{opacity:0,duration:.45},"+=.6")
  .to(o,{"--r":"100%",duration:1.5,ease:"power3.inOut"})
  .add(show,"<+=.4");
}
o.addEventListener("click",()=>tl.progress(1));
setTimeout(end,9000);
})();
