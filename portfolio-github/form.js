(()=>{"use strict";
/* Le formulaire prépare le message : rien n'est envoyé à un serveur, le visiteur l'envoie lui-même depuis WhatsApp ou son e-mail. */
const f=document.getElementById("brief");if(!f)return;
const hint=f.querySelector(".hint"),WA="21658270919",MAIL="barounis2006@gmail.com";
f.addEventListener("submit",e=>{
 e.preventDefault();
 const d=new FormData(f),nom=(d.get("nom")||"").toString().trim(),via=e.submitter&&e.submitter.dataset.via;
 if(!nom){hint.textContent="Indiquez votre nom pour que je sache à qui répondre.";f.elements.nom.focus();return}
 const lignes=["Bonjour Ahmed, je m’appelle "+nom+".","Type de site : "+d.get("type"),"Formule envisagée : "+d.get("pack"),"Délai souhaité : "+d.get("delai")];
 const msg=(d.get("msg")||"").toString().trim();if(msg)lignes.push("Mon projet : "+msg);
 const texte=lignes.join("\n");
 if(via==="mail"){hint.textContent="Votre messagerie va s’ouvrir avec le message prêt à envoyer.";location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Projet de site web — "+nom)+"&body="+encodeURIComponent(texte)}
 else{hint.textContent="WhatsApp va s’ouvrir avec le message prêt à envoyer.";window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(texte),"_blank","noopener")}
});
})();
