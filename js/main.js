/* ===== Script commun : animations, compteur du panier, formulaires ===== */
(function(){
  var $$=function(s){return[].slice.call(document.querySelectorAll(s))};
  // Apparition au défilement
  var els=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add("in")})}
  // Nombre d'articles dans le panier (mémorisé entre les pages)
  var n=0;try{n=JSON.parse(localStorage.getItem("mm_cart")||"[]").length}catch(e){}
  var cn=document.getElementById("cn");if(cn)cn.textContent=n;
  // Formulaires inscription / contact : message de confirmation
  $$("form.f").forEach(function(f){f.addEventListener("submit",function(e){
    e.preventDefault();f.querySelector(".ok").style.display="block";f.reset();
  })});
})();
