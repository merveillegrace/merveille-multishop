/* ===== Accueil : compteurs animés ===== */
document.querySelectorAll("[data-n]").forEach(function(e){
  var n=+e.dataset.n,s=0,step=Math.max(1,Math.ceil(n/50));
  var t=setInterval(function(){s=Math.min(n,s+step);e.textContent=s;if(s>=n)clearInterval(t)},25);
});
