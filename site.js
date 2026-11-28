(function(){
const D=window.DEFAULT_CONFIG;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rich=s=>String(s??"").replace(/<(?!\/?b>)[^>]*>/g,"");
function loc(o,l){if(Array.isArray(o))return o.map(x=>loc(x,l));if(o&&typeof o==="object"){const r={};for(const k in o){if(k.endsWith("_ar"))continue;r[k]=(l==="ar"&&typeof o[k+"_ar"]==="string"&&o[k+"_ar"].trim())?o[k+"_ar"]:loc(o[k],l)}return r}return o}
const wa=c=>"https://wa.me/"+String(c.contact.whatsapp).replace(/\D/g,"");
function theme(c){const t=c.theme,r=document.documentElement.style;
 r.setProperty('--bg',t.bg);r.setProperty('--bg2',t.bg2);r.setProperty('--ink',t.ink);r.setProperty('--mut',t.muted);r.setProperty('--blue',t.blue);r.setProperty('--blue2',t.blue2);r.setProperty('--amber',t.amber);}
let U0;
const S={
services:c=>`<section class="panel" id="services"><div class="pad"><div class="tag rv">${esc(c.services.tag)}</div><h2 class="rv">${rich(c.services.title)}</h2><div class="rows">${c.services.items.map((s,i)=>`<div class="row rv"><span class="n">0${i+1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}${s.price?`<span class="pr" style="display:block;margin-top:8px">${esc(s.price)}</span>`:""}</p><span class="ar">→</span></div>`).join("")}</div></div></section>`,
work:c=>`<section class="panel work" id="work"><div class="pad"><div class="tag rv">${esc(c.work.tag)}</div><h2 class="rv">${rich(c.work.title)}</h2>${c.work.items.map(p=>`<div class="proj rv"><a class="tilt" ${p.url?`href="${esc(p.url)}" target="_blank" rel="noopener"`:""}>${p.image?`<img src="${esc(p.image)}" alt="${esc(p.title)}">`:`<div class="mock"><i></i><div>${esc(p.title.toUpperCase())}</div></div>`}${p.url?`<span class="pill vis">${esc(U0.visit)}</span>`:""}</a><div class="meta"><h3>${esc(p.title)}</h3><div class="side"><div class="tag">${esc(p.category)}</div><p>${esc(p.text)}</p><div class="chips">${String(p.chips||"").split(",").map(x=>x.trim()).filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("")}</div></div></div></div>`).join("")}</div></section>`,
testimonials:c=>c.testimonials.items.length?`<section class="panel" id="testimonials"><div class="pad"><div class="tag rv">${esc(c.testimonials.tag)}</div><h2 class="rv">${rich(c.testimonials.title)}</h2><div class="tcards">${c.testimonials.items.map(t=>`<div class="tc rv"><p>“${esc(t.text)}”</p><b>${esc(t.name)}</b><br><small>${esc(t.role)}</small></div>`).join("")}</div></div></section>`:"",
process:c=>`<section class="panel light" id="process"><div class="pad"><div class="tag rv">${esc(c.process.tag)}</div><h2 class="rv">${rich(c.process.title)}</h2><div class="steps" style="--cols:${Math.min(4,c.process.items.length||1)}">${c.process.items.map((s,i)=>`<div class="step rv"><div class="n">0${i+1}</div><div><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div></div>`).join("")}</div></div></section>`,
contact:c=>`<section class="panel contact" id="contact"><div class="pad"><div class="tag rv">${esc(U0.contact)}</div><h2 class="rv">${rich(c.contact.title)}</h2><p class="lead rv">${esc(c.contact.text)}</p>${c.contact.showForm?`<form class="form rv" id="lead"><input name="name" placeholder="${esc(U0.name_ph)}" required><input name="contact" placeholder="${esc(U0.contact_ph)}" required><textarea name="message" rows="3" placeholder="${esc(U0.msg_ph)}" required></textarea><button class="pill b" type="submit">${esc(U0.send)}</button><small id="ls"></small></form>`:""}<a class="pill wab rv" href="${wa(c)}"><img src="wa-icon.png" alt="" width="28" height="28"><span class="wat" dir="ltr"><b>${esc(c.contact.handle||"")}</b></span></a><div class="socials">${c.contact.email?`<a href="mailto:${esc(c.contact.email)}">${esc(c.contact.email)}</a>`:""}${c.social.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}</div><footer><span dir="ltr">© ${esc(c.brand.year)} ${esc(c.brand.name)}</span><span>${esc(c.brand.footer)}</span></footer></div></section>`};
let CUR,raf=0;
function wave(){
 const cv=document.getElementById('cv');if(!cv)return;cancelAnimationFrame(raf);
 const x=cv.getContext('2d');let W,H,dpr=Math.min(devicePixelRatio||1,1.5),mx=0,my=0,tmx=0,tmy=0,vis=true;
 const cs=getComputedStyle(document.documentElement),c1=cs.getPropertyValue('--blue2').trim(),c2=cs.getPropertyValue('--amber').trim();
 const rs=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
 cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();tmx=(e.clientX-r.left)/r.width-.5;tmy=(e.clientY-r.top)/r.height-.5});
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 const NX=70,NZ=34,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function frame(t){raf=requestAnimationFrame(frame);if(!vis&&!still)return;t*=.0006;mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;
  x.clearRect(0,0,W,H);const fov=W<700?520:900,cy=H*(W<700?.28:.38);
  for(let k=0;k<NZ;k++){const z=k/(NZ-1);x.beginPath();let first=1;
   for(let i=0;i<NX;i++){const u=i/(NX-1)-.5;
    const gx=u*(W<700?1500:2600),gz=60+z*1700;
    const h=Math.sin(u*7+t*1.6+z*5)*70+Math.cos(u*3-t+z*9)*55+Math.sin(z*6-t*1.3)*40-mx*u*260;
    const px=gx+mx*300,py=h-210+my*160,pz=gz;
    const sx=W/2+px*fov/pz,sy=cy+(py+340)*fov/pz;
    if(first){x.moveTo(sx,sy);first=0}else x.lineTo(sx,sy)}
   const a=.12+.55*(1-z);x.lineWidth=1+(1-z)*1.4;
   const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,c1);g.addColorStop(.7,c1);g.addColorStop(1,c2);x.strokeStyle=g;x.globalAlpha=a;x.stroke()}
  x.globalAlpha=1}
 raf=requestAnimationFrame(frame)}
let render=function(c0){CUR=c0;const lang=window.MA_LANG||"en";const c=loc(c0,lang);const U=c.ui||D.ui;U0=U;
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";theme(c);document.title=c.brand.name+" | "+c.brand.tagline;
 const vis=c.sections.filter(s=>s.show&&!(s.id==="testimonials"&&!c.testimonials.items.length));
 const nm=String(c.brand.name).split(/\s+/);
 const mq=[...c.services.items.map(s=>s.title)];const mqh=(mq.length?mq:[c.brand.tagline]).map(t=>`<span>${esc(t)}<i></i></span>`).join("");
 document.getElementById('app').innerHTML=`
<nav><a href="#top" class="logo"><svg width="26" height="26" viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 82V18l26 36 26-36v64M64 82l12-64 12 64M68 62h16" transform="translate(-4 0)"/></svg></a>
<div class="links">${vis.map(s=>`<a href="#${s.id}">${esc(s.label)}</a>`).join("")}</div>
<div class="right"><a class="pill" href="${wa(c)}">${esc(U.whatsapp)}</a><button class="lt" onclick="MA_toggle()">${lang==="ar"?"EN":"ع"}</button></div></nav>
<header class="panel hero" id="top"><canvas id="cv"></canvas><div class="scrollcue">SCROLL</div>
<div class="pad in"><div class="eyebrow">${esc(c.brand.tagline)}</div><div class="word">${nm.map(w=>`<span>${esc(w)}</span>`).join("")}</div>
<div class="hrow"><div>${c.hero.title?`<h1>${rich(c.hero.title)}</h1>`:""}${c.hero.lead?`<p>${esc(c.hero.lead)}</p>`:""}</div><div class="cta"><a class="pill" href="${wa(c)}">${esc(c.hero.cta1)}</a><a class="pill o" href="#work">${esc(c.hero.cta2)}</a></div></div></div></header>
<div class="panel mq"><div>${mqh}${mqh}${mqh}${mqh}</div></div>
${vis.map(s=>S[s.id]?S[s.id](c):"").join("")}`;
 const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
 document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
 document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`rotateY(${px*8}deg) rotateX(${-py*8}deg)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
 wave();
 const f=document.getElementById('lead');if(f)f.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),m=document.getElementById('ls');
  if(!window.API_URL){m.textContent="Draft mode: messages are not stored yet. Use WhatsApp.";return}
  try{await fetch(window.API_URL,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({action:"lead",...d})});m.textContent=U.sent;f.reset()}catch(_){m.textContent=U.fail}};
};
async function load(){
 let c=D;const q=new URLSearchParams(location.search);
 const local=q.get('preview')&&localStorage.getItem('ma_cfg_draft');
 if(local){c=JSON.parse(local)}
 else if(window.API_URL){try{const r=await fetch(window.API_URL+"?action=config");const j=await r.json();if(j&&j.config)c=Object.assign({},D,j.config)}catch(_){}}
 render(c);
}
window.MA_LANG=localStorage.getItem('ma_lang')||((navigator.language||'').startsWith('ar')?'ar':'en');
window.MA_toggle=()=>{window.MA_LANG=window.MA_LANG==="ar"?"en":"ar";localStorage.setItem('ma_lang',window.MA_LANG);render(CUR)};
window.MA_render=render;load();
})();
