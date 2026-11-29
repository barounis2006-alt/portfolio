(()=>{"use strict";
/* Monogramme AB en 3D (hero de la page d'accueil uniquement). Nécessite three.min.js, gsap et ScrollTrigger. */
const host=document.getElementById("ab-3d");
if(!host||!window.THREE)return;
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let renderer;
try{
 const canvas=document.createElement("canvas");canvas.setAttribute("aria-hidden","true");host.appendChild(canvas);
 renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
}catch(e){host.remove();return}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,60);
const gold=new THREE.MeshStandardMaterial({color:0xe3bd62,metalness:.7,roughness:.3,emissive:0x2a1c04,emissiveIntensity:.4});

const A=new THREE.Shape();
[[0,0],[.32,0],[.4,.36],[1.1,.36],[1.18,0],[1.5,0],[.99,2],[.51,2]].forEach((p,i)=>i?A.lineTo(p[0],p[1]):A.moveTo(p[0],p[1]));
const ah=new THREE.Path();ah.moveTo(.53,.68);ah.lineTo(.97,.68);ah.lineTo(.75,1.36);ah.lineTo(.53,.68);A.holes.push(ah);

const B=new THREE.Shape();
B.moveTo(0,0);B.lineTo(.7,0);B.absarc(.7,.5,.5,-Math.PI/2,Math.PI/2,false);B.absarc(.7,1.5,.5,-Math.PI/2,Math.PI/2,false);B.lineTo(0,2);B.lineTo(0,0);
[.5,1.5].forEach(c=>{const h=new THREE.Path();h.moveTo(.3,c-.3);h.lineTo(.7,c-.3);h.absarc(.7,c,.3,-Math.PI/2,Math.PI/2,false);h.lineTo(.3,c+.3);h.lineTo(.3,c-.3);B.holes.push(h)});

const ext={depth:.42,bevelEnabled:true,bevelThickness:.07,bevelSize:.06,bevelSegments:5,curveSegments:32};
const ab=new THREE.Group(),mA=new THREE.Mesh(new THREE.ExtrudeGeometry(A,ext),gold),mB=new THREE.Mesh(new THREE.ExtrudeGeometry(B,ext),gold);
mA.position.set(-1.65,-1,-.2);mB.position.set(.1,-1,-.2);ab.add(mA,mB);scene.add(ab);

scene.add(new THREE.AmbientLight(0xffffff,.45));
const l1=new THREE.PointLight(0xfff1cf,1.6);l1.position.set(4,4,6);scene.add(l1);
const l2=new THREE.PointLight(0x9fb4ff,1.2);l2.position.set(-6,-2,3);scene.add(l2);
const l3=new THREE.PointLight(0xffffff,.9);l3.position.set(0,-5,5);scene.add(l3);

let wide=true;function resize(){const w=innerWidth,h=innerHeight;wide=w>=900;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=Math.max(7.6,7.2/camera.aspect);camera.updateProjectionMatrix()}
addEventListener("resize",resize);resize();

const mouse={x:0,y:0},scroll={p:0};
if(matchMedia("(pointer:fine)").matches)addEventListener("pointermove",e=>{mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5});

const X=wide?2.6:0;ab.position.set(X,-.5,0);ab.scale.setScalar(.92);
if(window.gsap&&window.ScrollTrigger&&!reduce){
 gsap.registerPlugin(ScrollTrigger);
 const tl=gsap.timeline({scrollTrigger:{trigger:document.documentElement,start:"top top",end:"bottom bottom",scrub:1}});
 tl.to(scroll,{p:1,ease:"none",duration:3},0)
  .to(ab.position,{x:-X,y:-.9,ease:"power2.inOut",duration:1.2},.4)
  .to(ab.position,{x:X,y:-1.55,ease:"power2.inOut",duration:1.2},1.7)
  .to(ab.scale,{x:.72,y:.72,z:.72,ease:"none",duration:3},0);
}



const cv=renderer.domElement,shadow="drop-shadow(0 38px 44px rgba(0,0,0,.55))";
function soften(){const b=Math.min(1,scrollY/(innerHeight*.7))*5;cv.style.filter="blur("+b.toFixed(1)+"px) "+shadow}
addEventListener("scroll",soften,{passive:true});soften();
(function frame(){
 requestAnimationFrame(frame);
 const t=reduce?0:performance.now()/1000;
 ab.rotation.y=scroll.p*Math.PI*2+Math.sin(t*.6)*.28;
 ab.rotation.x+=(mouse.y*.35-ab.rotation.x)*.05;
 camera.position.x+=(mouse.x*.9-camera.position.x)*.05;
 camera.lookAt(0,0,0);
 renderer.render(scene,camera);
})();
})();
