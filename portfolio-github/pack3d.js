(()=>{"use strict";
/* Objet 3D des packs : anneaux dorés (Essentiel), gemme émeraude (Professionnel), nœud irisé (Signature). */
if(!window.THREE)return;
const cls=document.body.className,kind=cls.includes("p3")?3:cls.includes("p2")?2:1;
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let renderer;
try{const c=document.createElement("canvas");c.className="fx3d";c.setAttribute("aria-hidden","true");document.body.insertBefore(c,document.body.firstChild);
 renderer=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true})}catch(e){return}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,60),obj=new THREE.Group(),spin=[];
const std=(c,m,r,x)=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},x||{}));
if(kind===1){
 const g=std(0xd2a548,.75,.28,{emissive:0x2a1c04,emissiveIntensity:.35});
 const a=new THREE.Mesh(new THREE.TorusGeometry(1.15,.2,64,160),g),b=new THREE.Mesh(new THREE.TorusGeometry(1.65,.035,24,200),g),
 c=new THREE.Mesh(new THREE.TorusGeometry(.8,.05,24,160),g),p=new THREE.Mesh(new THREE.SphereGeometry(.34,48,48),std(0xf3e2b0,.6,.2));
 b.rotation.x=1.25;c.rotation.y=1.2;obj.add(a,b,c,p);spin.push([b,"z",.35],[c,"x",-.5],[a,"z",.1]);
}else if(kind===2){
 const gem=new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,0),std(0x0b6b52,.55,.24,{flatShading:true,emissive:0x021a13,emissiveIntensity:.35}));
 const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.27,0)),new THREE.LineBasicMaterial({color:0xe6c98a}));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.95,.022,16,220),new THREE.MeshBasicMaterial({color:0xe6c98a}));ring.rotation.x=1.35;
 obj.add(gem,ed,ring);spin.push([gem,"y",.2],[ed,"y",.2],[ring,"z",.3]);
}else{
 const k=new THREE.Mesh(new THREE.TorusKnotGeometry(.9,.28,220,36),std(0xc3b5ff,.7,.2,{emissive:0x1b1440,emissiveIntensity:.5}));
 const n=300,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const r=2.4+Math.random()*2.6,t=Math.random()*6.283,f=Math.acos(2*Math.random()-1);pos.set([r*Math.sin(f)*Math.cos(t),r*Math.sin(f)*Math.sin(t),r*Math.cos(f)],i*3)}
 const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
 const d=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffb59e,size:.035}));
 obj.add(k,d);spin.push([k,"z",.12],[d,"y",.05]);
}
scene.add(obj);
scene.add(new THREE.AmbientLight(0xffffff,kind===2?.35:.6));
const l1=new THREE.PointLight(0xfff1cf,kind===2?1.1:1.7);l1.position.set(4,4,6);scene.add(l1);
const l2=new THREE.PointLight(kind===2?0xbff5df:0x9fb4ff,1.2);l2.position.set(-6,-2,3);scene.add(l2);
const l3=new THREE.PointLight(0xffffff,.8);l3.position.set(0,-5,5);scene.add(l3);
let wide=true;
function resize(){const w=innerWidth,h=innerHeight;wide=w>=820;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=Math.max(7.6,7.2/camera.aspect);camera.updateProjectionMatrix()}
addEventListener("resize",resize);resize();
const m={x:0,y:0};if(matchMedia("(pointer:fine)").matches)addEventListener("pointermove",e=>{m.x=e.clientX/innerWidth-.5;m.y=e.clientY/innerHeight-.5});
const X=wide?2.6:0;obj.position.set(X,-.4,0);obj.scale.setScalar(.95);
if(!reduce&&window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 const tl=gsap.timeline({scrollTrigger:{trigger:document.documentElement,start:"top top",end:"bottom bottom",scrub:1}});
 tl.to(obj.rotation,{y:Math.PI*2,ease:"none",duration:3},0)
  .to(obj.position,{x:-X,y:-.9,ease:"power2.inOut",duration:1.2},.4)
  .to(obj.position,{x:X,y:-1.5,ease:"power2.inOut",duration:1.2},1.7)
  .to(obj.scale,{x:.75,y:.75,z:.75,ease:"none",duration:3},0);
}

const cv=renderer.domElement,shadow="drop-shadow(0 34px 40px rgba(0,0,0,.28))";
function soften(){const b=Math.min(1,scrollY/(innerHeight*.7))*5;cv.style.filter="blur("+b.toFixed(1)+"px) "+shadow}
addEventListener("scroll",soften,{passive:true});soften();
(function f(){requestAnimationFrame(f);const t=reduce?0:performance.now()/1000;
 spin.forEach(s=>{s[0].rotation[s[1]]=t*s[2]});
 obj.rotation.x+=(m.y*.3-obj.rotation.x)*.05;camera.position.x+=(m.x*.8-camera.position.x)*.05;camera.lookAt(0,0,0);renderer.render(scene,camera)})();
})();
