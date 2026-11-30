(()=>{"use strict";
/* Le site prend forme : une fenêtre se dessine, ses blocs glissent en place, puis on la traverse. */
if(matchMedia("(prefers-reduced-motion:reduce)").matches||!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
const $=s=>[...document.querySelectorAll(s)],hero=document.querySelector(".hero");
if(!hero)return;
const portrait=innerWidth<760;
let dust="";for(let i=0;i<30;i++){const x=Math.round(Math.random()*1600),y=Math.round(Math.random()*900),r=(1+Math.random()*3).toFixed(1);dust+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#f1d98e" opacity="'+(.25+Math.random()*.5).toFixed(2)+'"/>'}
const blk=(x,y,w,h,fill,dx,dy,rx)=>'<rect class="blk" data-dx="'+dx+'" data-dy="'+dy+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||10)+'" fill="'+fill+'"/>';
const scn=document.createElement("section");scn.className="scn";scn.setAttribute("aria-hidden","true");
scn.innerHTML='<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid '+(portrait?"meet":"slice")+'">'
+'<defs><radialGradient id="scGlow"><stop offset="0" stop-color="#d4af5a" stop-opacity=".38"/><stop offset="1" stop-color="#d4af5a" stop-opacity="0"/></radialGradient>'
+'<linearGradient id="scGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1d98e"/><stop offset="1" stop-color="#b8923c"/></linearGradient></defs>'
+'<g id="scBg"><circle cx="800" cy="450" r="560" fill="url(#scGlow)"/></g><g id="scDust">'+dust+'</g>'
+'<g id="scWin"><rect class="fillbg" x="450" y="225" width="700" height="450" rx="22" fill="#0e2140"/>'
+'<rect id="scFrame" x="450" y="225" width="700" height="450" rx="22" fill="none" stroke="url(#scGold)" stroke-width="4" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>'
+'<g class="blk" data-dx="0" data-dy="-60"><circle cx="482" cy="248" r="6" fill="#d4af5a"/><circle cx="504" cy="248" r="6" fill="#aab6cc" opacity=".6"/><circle cx="526" cy="248" r="6" fill="#aab6cc" opacity=".6"/></g>'
+blk(480,282,640,40,"#1b3358",0,-90,8)+blk(1030,290,72,24,"url(#scGold)",120,-40,12)
+blk(480,340,400,176,"#1b3358",-260,0,12)+blk(500,364,250,16,"#f4f6fb",-200,0,6)+blk(500,392,190,12,"#aab6cc",-200,0,6)+blk(500,420,320,12,"#aab6cc",-200,0,6)+blk(500,468,120,30,"url(#scGold)",-200,0,15)
+blk(900,340,220,176,"url(#scGold)",260,0,12)
+blk(480,534,200,120,"#1b3358",0,160,12)+blk(700,534,200,120,"#1b3358",0,200,12)+blk(920,534,200,120,"#1b3358",0,240,12)
+blk(496,550,60,6,"url(#scGold)",0,160,3)+blk(716,550,60,6,"url(#scGold)",0,200,3)+blk(936,550,60,6,"url(#scGold)",0,240,3)
+'</g></svg><div class="veil"></div>';
hero.insertAdjacentElement("afterend",scn);
const base=portrait?1.6:1;
gsap.set("#scWin",{scale:base,svgOrigin:"800 450"});
const tl=gsap.timeline({scrollTrigger:{trigger:scn,start:"top top",end:"+=350%",pin:true,scrub:1,anticipatePin:1}});
tl.to("#scFrame",{strokeDashoffset:0,duration:2,ease:"power1.inOut"},0)
 .from("#scWin .fillbg",{opacity:0,duration:1.5},.8)
 .from("#scWin .blk",{opacity:0,x:(i,t)=>+t.dataset.dx||0,y:(i,t)=>+t.dataset.dy||0,duration:1.4,stagger:.28,ease:"power3.out"},1.6)
 .from("#scDust circle",{opacity:0,scale:0,svgOrigin:"800 450",duration:1,stagger:.04},1)
 .to("#scDust",{y:-140,duration:9,ease:"none"},0)
 .to("#scWin",{scale:base*1.12,svgOrigin:"800 450",duration:4.6,ease:"none"},2)
 .to("#scWin .blk",{opacity:0,duration:.8},6.6)
 .to("#scWin",{scale:base*13,svgOrigin:"800 450",duration:3.4,ease:"power3.in"},6.6)
 .to("#scBg",{opacity:0,duration:2},7.2)
 .to(".scn .veil",{opacity:1,duration:1.2},8.8);

/* Les cartes glissent en place depuis les côtés, au rythme du défilement */
$(".grid.rv .card,.proj .card").forEach((c,i)=>{
 gsap.fromTo(c,{x:i%2?70:-70,opacity:.2,rotate:i%2?1.5:-1.5},{x:0,opacity:1,rotate:0,ease:"none",scrollTrigger:{trigger:c,start:"top 98%",end:"top 62%",scrub:true}});
});
addEventListener("load",()=>ScrollTrigger.refresh());
})();
