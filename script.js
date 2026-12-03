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
/* ===== Schedule a video call (Google Calendar) ===== */
(function(){
  /* TODO: put your Google Calendar appointment-schedule embed URL here to show the live booking page instead */
  var SCHED_URL='';
  var HOST_EMAIL='hello@example.com';
  var form=document.querySelector('form'); if(!form||!/contact/.test(location.pathname)) return;
  var host=form.closest('section')||form.parentNode;
  var st=document.createElement('style');
  st.textContent='.mt{background:#0B1626;color:#cfd6e2;padding:84px 0}.mt h2{color:#fff;font-size:clamp(28px,4vw,44px);font-weight:700;margin:14px 0 12px;letter-spacing:-.01em}.mt p{max-width:620px;color:#b9c3d3;line-height:1.7}.mt .tag{display:inline-block;background:rgba(176,141,87,.18);color:#D1B07A;padding:8px 16px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}.mt-box{margin-top:34px;background:#fff;color:#14213D;border-radius:18px;padding:30px;display:grid;grid-template-columns:repeat(2,1fr);gap:16px}.mt-box label{display:block;font-size:13px;font-weight:700;margin-bottom:6px;color:#14213D}.mt-box input,.mt-box select{width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid #e2ddd2;border-radius:10px;font:inherit;font-size:16px;background:#fff;color:#14213D}.mt-full{grid-column:1/-1}.mt-go{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#B08D57;color:#fff;border:0;border-radius:999px;padding:15px 28px;font:inherit;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px;cursor:pointer;text-decoration:none}.mt-go:hover{background:#c29d63}.mt-note{font-size:13px;color:#6b7280;margin:0;max-width:none}.mt-if{margin-top:34px;border:0;width:100%;min-height:640px;border-radius:18px;background:#fff}@media(max-width:700px){.mt{padding:56px 0}.mt-box{grid-template-columns:1fr;padding:22px}}';
  document.head.appendChild(st);
  var sec=document.createElement('section'); sec.className='mt'; sec.id='meeting';
  var inner='<div class="wrap"><span class="tag">Video call</span><h2>Schedule a meeting</h2><p>Prefer to talk it through? Pick a time that suits you and we will meet on Google Meet to discuss your styles, quantities and timeline.</p>';
  if(SCHED_URL){
    inner+='<iframe class="mt-if" src="'+SCHED_URL+'" loading="lazy" title="Book a meeting"></iframe>';
  } else {
    inner+='<div class="mt-box" id="mtbox">'+
    '<div><label for="mtn">Your name</label><input id="mtn" type="text" placeholder="Full name" autocomplete="name"></div>'+
    '<div><label for="mte">Your email</label><input id="mte" type="email" placeholder="name@company.com" autocomplete="email"></div>'+
    '<div><label for="mtd">Preferred date</label><input id="mtd" type="date"></div>'+
    '<div><label for="mtz">Your time zone</label><select id="mtz"><option value="Europe/London">London (UK)</option><option value="Europe/Berlin">Central Europe</option><option value="America/New_York">US Eastern</option><option value="America/Chicago">US Central</option><option value="America/Los_Angeles">US Pacific</option><option value="Asia/Dhaka">Dhaka (Bangladesh)</option></select></div>'+
    '<div class="mt-full"><label for="mtt">Preferred time</label><select id="mtt"></select></div>'+
    '<div class="mt-full"><a class="mt-go" id="mtgo" href="#" target="_blank" rel="noopener">Add to Google Calendar</a></div>'+
    '<p class="mt-note mt-full">This opens Google Calendar with the meeting pre-filled and our team invited. We will confirm the slot and share the Google Meet link by email.</p></div>';
  }
  inner+='</div>';
  sec.innerHTML=inner;
  host.parentNode.insertBefore(sec,host.nextSibling);
  if(SCHED_URL) return;
  var ts=document.getElementById('mtt'),o='';
  for(var h=9;h<=17;h++){for(var m=0;m<60;m+=30){if(h===17&&m>0)break;var hh=(h<10?'0':'')+h,mm=(m<10?'0':'')+m;o+='<option value="'+hh+':'+mm+'">'+hh+':'+mm+'</option>';}}
  ts.innerHTML=o;
  var d=document.getElementById('mtd'),t=new Date();t.setDate(t.getDate()+1);
  d.min=t.toISOString().slice(0,10);d.value=d.min;
  function off(ms,tz){var p=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(new Date(ms)),v={};for(var i=0;i<p.length;i++)v[p[i].type]=p[i].value;return Date.UTC(+v.year,+v.month-1,+v.day,+v.hour,+v.minute,+v.second)-ms;}
  function utc(ds,tm,tz){var a=ds.split('-'),b=tm.split(':'),g=Date.UTC(+a[0],+a[1]-1,+a[2],+b[0],+b[1]);var r=g-off(g,tz);r=g-off(r,tz);return r;}
  function f(ms){return new Date(ms).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';}
  function go(e){
    var tz=document.getElementById('mtz').value,s=utc(d.value,ts.value,tz),en=s+30*60000;
    var nm=document.getElementById('mtn').value||'Guest',em=document.getElementById('mte').value;
    var det='Video call with sohelx.\nContact: '+nm+(em?' ('+em+')':'')+'\nPreferred time zone: '+tz;
    var u='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Video call: sohelx x '+nm)+'&dates='+f(s)+'/'+f(en)+'&details='+encodeURIComponent(det)+'&add='+encodeURIComponent(HOST_EMAIL+(em?','+em:''))+'&ctz='+encodeURIComponent(tz);
    this.href=u;
  }
  document.getElementById('mtgo').addEventListener('click',go);
})();
(function(){var s=document.createElement('style');s.textContent='.mt .mt-box p.mt-note{color:#5b6475}';document.head.appendChild(s);})();
