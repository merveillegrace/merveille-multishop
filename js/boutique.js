/* ===== Boutique : produits, filtres, panier ===== */
var CATS={bebe:"Bébés et enfants",maison:"Maison et décoration",ecole:"Scolaire et bureau",sante:"Santé et bien-être"};

/* PRODUITS : ["catégorie", "Nom", prix, "chemin de l'image"]
   Catégories possibles : bebe, maison, ecole, sante
   Pour ajouter un produit, copiez une ligne. Ajoutez votre photo dans images/produits/ */
var P=[
 ["bebe","Body en coton bio",4500,"images/images/body en coton.jpg"],
 ["bebe","Peluche douce",6500,"images/images/peluche.jpg"],
 ["bebe","Biberon anti-colique",3500,"images/images/biberon.jpg"],
 ["maison","Set de casseroles",24000,"images/images/maison-1.jpg"],
 ["maison","Vase décoratif",8500,"images/images/maison-2.jpg"],
 ["maison","Table basse en bois",45000,"images/images/maison-3.jpg"],
 ["ecole","Lot de 10 cahiers",3000,"images/images/ecole-1.jpg"],
 ["ecole","Sac à dos scolaire",12000,"images/images/ecole-2.jpg"],
 ["ecole","Pack stylos et marqueurs",2500,"images/images/ecole-3.jpg"],
 ["sante","Savon naturel",1800,"images/images/sante-1.jpg"],
 ["sante","Huile de massage",5500,"images/images/sante-2.jpg"],
 ["sante","Kit hygiène voyage",7000,"images/images/sante-3.jpg"]
];

var $=function(s){return document.querySelector(s)};
var cart=[];try{cart=JSON.parse(localStorage.getItem("mm_cart")||"[]")}catch(e){}
var q=new URLSearchParams(location.search);
var cur=CATS[q.get("c")]?q.get("c"):"bebe";

function fmt(n){return n.toLocaleString("fr-FR")+" FCFA"} /* devise ici */
function save(){try{localStorage.setItem("mm_cart",JSON.stringify(cart))}catch(e){}}

function showProducts(){
  $("#tabs").innerHTML=Object.keys(CATS).map(function(k){
    return '<button data-c="'+k+'" class="'+(k==cur?"on":"")+'">'+CATS[k]+'</button>'}).join("");
  $("#prods").innerHTML=P.map(function(p,i){
    if(p[0]!=cur)return "";
    return '<div class="card prod rv in"><div class="slot"><img src="'+p[3]+'" alt="'+p[1]+'" onerror="this.style.display=\'none\'"><span class="ph"><i class="fa-solid fa-image"></i>Image produit<small>'+p[3]+'</small></span></div>'
     +'<small class="c">'+CATS[p[0]]+'</small><h3>'+p[1]+'</h3><span class="price">'+fmt(p[2])+'</span>'
     +'<button class="btn" data-add="'+i+'"><i class="fa-solid fa-cart-plus"></i> Ajouter</button></div>'}).join("");
}
function showCart(){
  $("#cn").textContent=cart.length;var t=0;
  $("#items").innerHTML=cart.length?cart.map(function(c,x){t+=c.p;
    return '<div class="li"><span>'+c.n+'<br><b>'+fmt(c.p)+'</b></span><button data-rm="'+x+'"><i class="fa-solid fa-trash"></i></button></div>'}).join("")
    :'<p style="color:var(--muted);padding:14px 0">Votre panier est vide.</p>';
  $("#sum").textContent=fmt(t);
}
document.addEventListener("click",function(e){
  var t=e.target,a=t.closest("[data-add]");
  if(a){var p=P[+a.dataset.add];cart.push({n:p[1],p:p[2]});save();showCart();return}
  var r=t.closest("[data-rm]");if(r){cart.splice(+r.dataset.rm,1);save();showCart();return}
  var c=t.closest("[data-c]");if(c){cur=c.dataset.c;showProducts();return}
  if(t.closest(".cartbtn")){e.preventDefault();$("#drawer").classList.add("on");return}
  if(t.closest("#cx"))$("#drawer").classList.remove("on");
});
$("#ord").addEventListener("submit",function(e){
  e.preventDefault();if(!cart.length)return;
  cart=[];save();showCart();$("#ordok").style.display="block";this.reset();
});
showProducts();showCart();
if(q.get("panier"))$("#drawer").classList.add("on");
