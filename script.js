(function(){
var hd=document.getElementById("hd");
function s(){hd.classList.toggle("solid",window.scrollY>60)}
s();window.addEventListener("scroll",s,{passive:true});
document.querySelectorAll("nav a").forEach(function(a){a.addEventListener("click",function(){document.querySelector("nav").classList.remove("open")})});
if(!("IntersectionObserver" in window)){document.querySelectorAll(".rv").forEach(function(e){e.classList.add("in")});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.n,t=0;co.unobserve(el);var iv=setInterval(function(){t+=n/40;if(t>=n){t=n;clearInterval(iv)}el.textContent=Math.round(t)},30)})},{threshold:.6});
document.querySelectorAll("[data-n]").forEach(function(e){co.observe(e)});
var pg=document.getElementById("pg"),par=document.querySelector(".interlude .bgi img");
function sc(){var d=document.documentElement.scrollHeight-window.innerHeight;pg.style.width=(d>0?window.scrollY/d*100:0)+"%";if(par){var r=par.parentNode.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<window.innerHeight){par.style.transform="translateY("+(r.top*-.12)+"px)"}}}
sc();window.addEventListener("scroll",sc,{passive:true});
window.addEventListener("load",function(){setTimeout(function(){(document.getElementById("pre")||{classList:{add:function(){}}}).classList.add("off")},700)});
setTimeout(function(){(document.getElementById("pre")||{classList:{add:function(){}}}).classList.add("off")},2500);
})();

(function(){document.querySelectorAll(".fl button").forEach(function(b){b.addEventListener("click",function(){document.querySelectorAll(".fl button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");var f=b.dataset.f;document.querySelectorAll(".pg3 figure").forEach(function(g){g.classList.toggle("hide",f!=="all"&&g.dataset.c!==f)})})})})();
