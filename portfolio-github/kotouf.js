(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(innerWidth<760)document.getElementById('scene').setAttribute('viewBox','0 0 1600 900');
gsap.registerPlugin(ScrollTrigger);
var lenis=null;
if(!reduce){lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);lenis.stop()}
var doors=document.getElementById('doors'),side=document.getElementById('side');
function start(){doors.style.display='none';if(lenis)lenis.start();gsap.to(side,{opacity:1,duration:1})}
if(reduce){start();side.style.opacity=1}else{
 gsap.timeline({delay:.7,onComplete:start})
  .to('.door.l',{rotateY:-108,duration:2,ease:'power3.inOut'},0)
  .to('.door.r',{rotateY:108,duration:2,ease:'power3.inOut'},0)
  .from('.hero-text > *',{y:40,opacity:0,duration:1.2,stagger:.15,ease:'power3.out'},1.2)
  .from('#stage svg',{scale:1.12,duration:2.6,ease:'power2.out'},0);
 /* Zoom à travers l'arche */
 var o='800 600';
 var tl=gsap.timeline({scrollTrigger:{trigger:'#stage',start:'top top',end:'+=300%',pin:true,scrub:1}});
 tl.to('.hero-text',{opacity:0,y:-60,duration:.6},0)
   .to('.scrollhint',{opacity:0,duration:.2},0)
   .to('#far',{scale:1.3,svgOrigin:o,ease:'none',duration:3},0)
   .to('#mid',{scale:1.9,svgOrigin:o,ease:'none',duration:3},0)
   .to('#near',{scale:3.2,svgOrigin:o,ease:'none',duration:3},0)
   .to('#arch',{scale:6.5,svgOrigin:o,ease:'power1.in',duration:3},0)
   .to('.enter',{opacity:1,duration:.5},1)
   .to('.enter',{opacity:0,duration:.5},2)
   .to('#veil',{opacity:1,duration:.7},2.3);
 gsap.utils.toArray('.c h2,.card,.reasons div,.join .pills').forEach(function(e){
  gsap.from(e,{y:44,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%',once:true}});
 });
}
/* Pétales qui tombent */
if(!reduce){
 var cv=document.getElementById('petals'),cx=cv.getContext('2d'),W,H,P=[];
 function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}size();addEventListener('resize',size);
 var cols=['#c0562f','#e9c46a','#d9835a','#fffdf8'];
 for(var i=0;i<26;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:5+Math.random()*9,v:.4+Math.random()*.9,r:Math.random()*6,w:Math.random()*2+.5,c:cols[i%4]});
 (function f(t){cx.clearRect(0,0,W,H);
  P.forEach(function(p){p.y+=p.v;p.x+=Math.sin(t/900+p.w*3)*.6+.15;p.r+=.012*p.w;
   if(p.y>H+20){p.y=-20;p.x=Math.random()*W}
   cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=.6;cx.fillStyle=p.c;
   cx.beginPath();cx.ellipse(0,0,p.s,p.s*.5,0,0,6.283);cx.fill();cx.restore()});
  requestAnimationFrame(f)})(0);
}
})();
