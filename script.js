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
/* ===== Premium footer + floating helpers ===== */
(function(){
  var f=document.querySelector('footer');
  if(f){
    f.className='ft2';
    f.innerHTML=
    '<div class="ft-cta"><div class="wrap ft-cta-in"><div><h3>Ready to start your next collection?</h3><p>Share your tech pack or an idea. Our team replies within one working day with a clear quote and timeline.</p></div><a class="pill" href="contact.html">Get a Quote</a></div></div>'+
    '<div class="wrap ft-grid">'+
      '<div class="ft-col ft-brand"><a class="ft-logo" href="index.html">sohelx<span>.</span></a><p>Premium garment manufacturing for international brands. Knitwear, woven, denim and private label, produced with discipline and delivered on time.</p><div class="ft-soc"><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="Facebook">fb</a><a href="#" aria-label="YouTube">yt</a></div></div>'+
      '<div class="ft-col"><h4>Explore</h4><a href="index.html">Home</a><a href="about.html">About Us</a><a href="services.html">Services</a><a href="projects.html">Projects</a><a href="contact.html">Contact</a></div>'+
      '<div class="ft-col"><h4>Capabilities</h4><a href="services.html">Private Label &amp; OEM</a><a href="services.html">Knitwear</a><a href="services.html">Denim</a><a href="services.html">Woven</a><a href="services.html#facts">Terms &amp; MOQ</a><a href="contact.html#faq">FAQ</a></div>'+
      '<div class="ft-col"><h4>Contact</h4><p class="ft-line">Dhaka, Bangladesh</p><a href="mailto:hello@example.com">hello@example.com</a><a href="tel:+8800000000000">+880 0000 000000</a><p class="ft-line">Sun to Thu, 9:00 to 18:00 (GMT+6)</p><form class="ft-news" id="ftnews"><label for="ftmail">Get collection updates</label><div><input id="ftmail" type="email" placeholder="Your email" required><button type="submit">Join</button></div><small id="ftmsg"></small></form></div>'+
    '</div>'+
    '<div class="ft-bar"><div class="wrap ft-bar-in"><span>&copy; 2026 sohelx. All rights reserved.</span><span class="ft-mk">Europe &nbsp;·&nbsp; United Kingdom &nbsp;·&nbsp; USA &amp; Canada</span><span>Powered by <a href="https://sohelx.com" target="_blank" rel="noopener">sohelx.com</a></span></div></div>';
    var fm=document.getElementById('ftnews');
    if(fm){fm.addEventListener('submit',function(e){e.preventDefault();var m=document.getElementById('ftmsg');if(m){m.textContent='Thank you. You are on the list.';}fm.reset();});}
  }
  var wa=document.createElement('a');
  wa.className='wa-fab';wa.href='https://wa.me/8800000000000';wa.target='_blank';wa.rel='noopener';wa.setAttribute('aria-label','Chat on WhatsApp');
  wa.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>';
  document.body.appendChild(wa);
  var tp=document.createElement('button');
  tp.className='to-top';tp.type='button';tp.setAttribute('aria-label','Back to top');tp.innerHTML='&uarr;';
  tp.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  document.body.appendChild(tp);
  window.addEventListener('scroll',function(){tp.classList.toggle('show',window.scrollY>700);},{passive:true});
})();
/* social icons as SVG */
(function(){
  var s=document.querySelector('.ft-soc'); if(!s) return;
  var P={
    li:'<path d="M6.9 8.6H3.6V20h3.3V8.6zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.3c0-3.1-1.7-4.9-4.2-4.9-1.4 0-2.3.7-2.8 1.4V8.6h-3.2V20h3.3v-6.1c0-1.6.8-2.5 2-2.5s1.7.9 1.7 2.5V20h3.2v-6.7z"/>',
    ig:'<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17.2 5.6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 3c-2.4 0-2.7 0-3.7.1-2.6.1-4.1 1.6-4.2 4.2C4 8.3 4 8.6 4 11v2c0 2.4 0 2.7.1 3.7.1 2.6 1.6 4.1 4.2 4.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c2.6-.1 4.1-1.6 4.2-4.2.1-1 .1-1.3.1-3.7v-2c0-2.4 0-2.7-.1-3.7-.1-2.6-1.6-4.1-4.2-4.2C14.7 3 14.4 3 12 3zm0 1.7c2.4 0 2.7 0 3.6.1 1.7.1 2.5.9 2.6 2.6.1.9.1 1.2.1 3.6v1c0 2.4 0 2.7-.1 3.6-.1 1.7-.9 2.5-2.6 2.6-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-1.7-.1-2.5-.9-2.6-2.6-.1-.9-.1-1.2-.1-3.6v-1c0-2.4 0-2.7.1-3.6.1-1.7.9-2.5 2.6-2.6.9-.1 1.2-.1 3.6-.1z"/>',
    fb:'<path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.6V13h2.8v8h3.1z"/>',
    yt:'<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3-5.2 3z"/>'
  };
  var L=[['li','LinkedIn'],['ig','Instagram'],['fb','Facebook'],['yt','YouTube']],h='';
  for(var i=0;i<L.length;i++){h+='<a href="#" aria-label="'+L[i][1]+'"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">'+P[L[i][0]]+'</svg></a>';}
  s.innerHTML=h;
})();
