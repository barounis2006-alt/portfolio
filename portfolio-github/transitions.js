(()=>{"use strict";
const h=document.documentElement,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(h.classList.contains("pt-arrive")){
 const go=()=>setTimeout(()=>{h.classList.add("pt-go");setTimeout(()=>h.classList.remove("pt-arrive","pt-go"),1000)},120);
 document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go();
}
addEventListener("pageshow",e=>{if(e.persisted){h.classList.remove("pt-arrive","pt-go");document.querySelectorAll(".pt-curtain").forEach(c=>c.remove())}});
if(reduce)return;
document.addEventListener("click",e=>{
 if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest&&e.target.closest("a[href]");
 if(!a||a.target==="_blank"||a.hasAttribute("download"))return;
 const u=new URL(a.href,location.href);
 if(!/^https?:$/.test(u.protocol)||u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search))return;
 e.preventDefault();
 const c=document.createElement("div");c.className="pt-curtain";document.body.appendChild(c);
 void c.offsetWidth;c.classList.add("on");
 try{sessionStorage.setItem("pt","1")}catch(x){}
 setTimeout(()=>{location.href=u.href},560);
});
})();
