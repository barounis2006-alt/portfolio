(()=>{"use strict";
if(matchMedia("(prefers-reduced-motion:reduce)").matches||!window.gsap)return;
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){const L=new Lenis({lerp:.1});L.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>L.raf(t*1e3));gsap.ticker.lagSmoothing(0)}
gsap.from(".hero h1,.hero .tag,.hero p,.hero .cta,.portrait,.pv",{opacity:0,y:24,duration:.9,stagger:.12,ease:"power3.out",delay:.1});
if(matchMedia("(pointer:fine)").matches)document.querySelectorAll(".hero .btn").forEach(b=>{const x=gsap.quickTo(b,"x",{duration:.4}),y=gsap.quickTo(b,"y",{duration:.4});
b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.2);y((e.clientY-r.top-r.height/2)*.2)});b.addEventListener("pointerleave",()=>{x(0);y(0)})});
})();
