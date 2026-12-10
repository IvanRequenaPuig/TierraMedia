(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const IMG="assets/img/";let saga="anillos",pi=0,timer,io,uid=0;
const S=()=>DATA[saga];
const hasChar=()=>true;
const cImg=c=>c.noimg?"":`${IMG}cities/${saga}/${c.id}.jpg`;
const pImg=p=>hasChar(p.id)?`${IMG}characters/${saga}/${p.id}.jpg`:"";
const url=u=>u?`url('${u}')`:"none";
/* Las URL dentro de variables CSS se resuelven respecto a css/styles.css, por eso se pone el fondo en línea */
const bgi=u=>`background-image:${u?`url('${u}'),`:""}radial-gradient(circle at 70% 30%,rgba(217,178,90,.28),transparent 60%),linear-gradient(160deg,#1a2217,#07090e)`;
const HLOGO='<img class="hl" src="assets/img/ui/hobbit-logo.png" alt="The Hobbit">';
const RINGIMG='<img src="assets/img/ui/anillo-menu.png" alt="Anillo">';
const DOOR='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#3b2a14" stroke="#c9a05a" stroke-width="4"/><circle cx="50" cy="50" r="38" fill="#2f7d32"/><path d="M50 12v76M12 50h76" stroke="#1c4d1e" stroke-width="2"/><circle cx="50" cy="50" r="7" fill="#f0b44c" stroke="#7a5a10" stroke-width="1.5"/></svg>';

/* Ilustraciones SVG de los objetos (sustituibles por imágenes) */
function art(t,c){const g="g"+(++uid),d=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="#3a3a3a"/></linearGradient><radialGradient id="${g}r" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="#05070f"/></radialGradient></defs>`;
 const o={
 ring:`<svg viewBox="0 0 220 160" class="art" style="--c:${c}">${d}<g transform="rotate(-14 110 80)"><ellipse cx="110" cy="84" rx="82" ry="42" fill="none" stroke="#6b4c0a" stroke-width="20"/><ellipse cx="110" cy="80" rx="82" ry="42" fill="none" stroke="url(#${g})" stroke-width="20"/><ellipse cx="110" cy="80" rx="82" ry="42" fill="none" stroke="#ff7a1a" stroke-width="1.6" stroke-dasharray="3 5"/></g></svg>`,
 sword:`<svg viewBox="0 0 60 220" class="art" style="--c:${c}">${d}<path d="M30 4L39 150H21Z" fill="url(#${g})"/><path d="M30 10V150" stroke="#0004" stroke-width="1.2"/><rect x="4" y="150" width="52" height="9" rx="4" fill="#b88a2a"/><rect x="26" y="159" width="8" height="36" fill="#5a3a18"/><circle cx="30" cy="200" r="8" fill="#b88a2a"/></svg>`,
 orb:`<svg viewBox="0 0 120 140" class="art" style="--c:${c}">${d}<path d="M25 128h70l-10-22H35Z" fill="#3a2a14" stroke="#b88a2a"/><circle cx="60" cy="62" r="46" fill="url(#${g}r)"/><circle cx="46" cy="44" r="8" fill="#fff" opacity=".5"/></svg>`,
 gems:`<svg viewBox="0 0 160 120" class="art" style="--c:${c}">${d}<path d="M30 70l22-30 22 30-22 40Z" fill="url(#${g})"/><path d="M60 62l26-38 26 38-26 48Z" fill="url(#${g})"/><path d="M96 74l18-26 18 26-18 34Z" fill="url(#${g})"/></svg>`,
 key:`<svg viewBox="0 0 60 200" class="art" style="--c:${c}">${d}<circle cx="30" cy="30" r="20" fill="none" stroke="url(#${g})" stroke-width="9"/><rect x="26" y="50" width="8" height="130" fill="url(#${g})"/><rect x="34" y="150" width="18" height="8" fill="url(#${g})"/><rect x="34" y="168" width="12" height="8" fill="url(#${g})"/></svg>`};
 return o[t];}

const objArt=o=>o.img?`<img class="art" src="${IMG}objects/${o.img}.png" alt="${o.n}" loading="lazy">`:art(o.t,o.c);
/* Modal de ficha reutilizable */
function info(o){
 $("#infoB").innerHTML=`<div class="mh im" style="${bgi(o.img)}">${o.art||""}</div><div class="p-4"><p class="eyebrow">${o.sub}</p><h3 class="mt-1" style="font-size:2.4rem;color:var(--gold)">${o.t}</h3><p>${o.d}</p>${(o.rows||[]).map(r=>`<p class="row-i"><b>${r[0]}</b>${r[1]}</p>`).join("")}</div>`;
 bootstrap.Modal.getOrCreateInstance("#info").show();
}

/* 1 · Ciudades: hero con tarjetas y cambio automático cada 6 s */
let ci=0,ct;
function cities(){
 clearInterval(ct);const L=S().cities.filter(c=>!c.noimg),N=L.length;ci=0;
 $("#ciudades").innerHTML=`<div class="hero" id="hero"><div class="slides">${L.map((c,i)=>`<article class="slide ${i?"":"on"}"><div class="sbg im" style="${bgi(cImg(c))}"></div><div class="sv"></div><div class="stxt"><p class="eyebrow">${c.r}</p><h1>${c.n}</h1><p class="sd">${c.d}</p>${c.m?`<a href="#mapa" class="btn-g" data-go="${c.id}">Ver en el mapa</a>`:""}</div></article>`).join("")}</div>
 <button class="cc prev" aria-label="Anterior">‹</button><button class="cc next" aria-label="Siguiente">›</button>
 <div class="thumbs" id="thumbs"></div><span class="cnt" id="cnt"></span><div class="hbar"><i id="hp"></i></div></div>`;
 const restart=()=>{const hp=$("#hp");hp.style.animation="none";hp.offsetWidth;hp.style.animation=""};
 const go=i=>{ci=(i+N)%N;$$(".slide").forEach((s,k)=>s.classList.toggle("on",k==ci));
  $("#thumbs").innerHTML=Array.from({length:Math.min(4,N-1)},(_,k)=>{const j=(ci+1+k)%N,c=L[j];return `<button class="th2" data-j="${j}" style="${bgi(cImg(c))};--k:${k}" aria-label="${c.n}"><span><b>${c.n}</b><small>${c.r}</small></span></button>`}).join("");
  $$(".th2").forEach(b=>b.onclick=()=>{go(+b.dataset.j);start()});
  $("#cnt").textContent=`${String(ci+1).padStart(2,"0")} / ${String(N).padStart(2,"0")}`;restart()};
 const start=()=>{clearInterval(ct);ct=setInterval(()=>go(ci+1),6000);restart()};
 $(".cc.prev").onclick=()=>{go(ci-1);start()};$(".cc.next").onclick=()=>{go(ci+1);start()};
 go(0);start();
 $$("[data-go]").forEach(a=>a.onclick=()=>{const h=$(`.hs[data-id="${a.dataset.go}"]`);setTimeout(()=>{h?.classList.add("lift");setTimeout(()=>h?.classList.remove("lift"),2600)},700)});
}

/* 2 · Personajes */
function people(){
 const P=S().ppl;
 $("#personajes").innerHTML=`<div class="pbg" id="pbg"></div><div class="pc"><p class="eyebrow">Galería de héroes y villanos</p><h2 class="h2">Personajes</h2>
 <div class="pgrid"><div class="plist">${P.map((p,i)=>`<button class="pitem" data-i="${i}"><span class="av im" style="${bgi(pImg(p))}"></span><span>${p.n}</span><em>›</em></button>`).join("")}</div><div class="pgap"></div>
 <div class="ptext"><div class="pinfo" id="pinfo"></div><div class="segs">${P.map(()=>"<i></i>").join("")}</div></div></div></div>`;
 $$(".pitem").forEach(b=>b.onclick=()=>showP(+b.dataset.i));
 const sec=$("#personajes");sec.onmouseenter=()=>clearInterval(timer);sec.onmouseleave=auto;
 showP(0);
}
function showP(i){
 clearInterval(timer);pi=i;const p=S().ppl[i];
 $$(".pitem").forEach((b,k)=>b.classList.toggle("on",k==i));
 $("#pbg").innerHTML=`<div class="ly im" style="${bgi(pImg(p))}"></div>`;
 $("#pinfo").innerHTML=`<p class="eyebrow">${p.role}</p><h3>${p.n}</h3><p class="ds fs-5">${p.d}</p><button class="btn-g" id="pv">Descubrir personaje ›</button>`;
 $("#pinfo").style.animation="none";$("#pinfo").offsetWidth;$("#pinfo").style.animation="";
 $("#pv").onclick=()=>video(p);
 $$(".segs i").forEach((s,k)=>{s.classList.remove("on");if(k==i){s.offsetWidth;s.classList.add("on")}});
 auto();
}
function auto(){clearInterval(timer);timer=setInterval(()=>showP((pi+1)%S().ppl.length),7000)}
function video(p){
 $("#vidT").textContent=p.n;const src=p.v||`assets/video/${p.id}.mp4`;
 $("#vidB").innerHTML=src.startsWith("http")?`<iframe src="${src}" allowfullscreen></iframe>`:`<video controls autoplay src="${src}" onerror="this.outerHTML='<div class=novid>Añade el vídeo en <code>${src}</code></div>'"></video>`;
 clearInterval(timer);const el=$("#vid");bootstrap.Modal.getOrCreateInstance(el).show();
 el.addEventListener("hidden.bs.modal",()=>{$("#vidB").innerHTML="";auto()},{once:true});
}

/* 3 · Mapa: hotspots que “levantan” el territorio */
function hs(c){const m=c.m,x=Math.min(Math.max(m.x-m.w/2,0),100-m.w),y=Math.min(Math.max(m.y-m.h/2,0),100-m.h);
 return `<button class="hs" data-id="${c.id}" aria-label="${c.n}" style="left:${x}%;top:${y}%;width:${m.w}%;height:${m.h}%;background-image:url('${S().map}');background-size:${10000/m.w}% ${10000/m.h}%;background-position:${x/(100-m.w)*100}% ${y/(100-m.h)*100}%"><span class="pn"><i></i>${c.n}</span></button>`}
function cityInfo(c){info({img:cImg(c),t:c.n,sub:c.r,d:c.d,rows:[["Datos",(c.i||[]).join(" · ")]]})}
function mapSec(){
 const s=S(),L=s.cities.filter(c=>c.m);
 const compass='<svg class="compass" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#d9b25a" stroke-width="1"/><path d="M50 8L58 50L50 92L42 50Z M8 50L50 42L92 50L50 58Z" fill="#d9b25a" opacity=".85"/><text x="50" y="6" text-anchor="middle" fill="#fff" font-size="10" font-family="Cinzel">N</text></svg>';
 $("#mapa").innerHTML=`<div class="mapwrap" style="--ar:${s.mapAr}"><div class="mapscroll"><div class="map" style="background-image:url('${s.map}')">${s.mapNames.map(n=>`<span class="rn" style="left:${n[1]}%;top:${n[2]}%">${n[0]}</span>`).join("")}${L.map(hs).join("")}${compass}</div></div>
 <aside class="mp"><p class="eyebrow">Tierra Media</p><h2 class="h2">Mapa interactivo</h2><p class="s">Explora los reinos, descubre sus lugares y sigue los caminos de la Comunidad.</p>
 ${L.map(c=>`<button class="mi" data-id="${c.id}"><span class="th im" style="${bgi(cImg(c))}"></span><b>${c.n}<small>${c.r}</small></b></button>`).join("")}</aside></div>`;
 $$(".hs").forEach(h=>h.onclick=()=>cityInfo(s.cities.find(c=>c.id==h.dataset.id)));
 $$(".mi").forEach(b=>{const h=$(`.hs[data-id="${b.dataset.id}"]`);b.onmouseenter=()=>h.classList.add("lift");b.onmouseleave=()=>h.classList.remove("lift");b.onclick=()=>cityInfo(s.cities.find(c=>c.id==b.dataset.id))});
}

/* 4 · Cronología */
function timeline(){
 const s=S();
 $("#cronologia").style.backgroundImage=s.sec.cron?`linear-gradient(rgba(4,5,8,.55),rgba(4,5,8,.8)),url('${s.sec.cron}')`:"radial-gradient(circle at 50% 0,rgba(240,180,76,.15),transparent 60%)";
 $("#cronologia").innerHTML=`<div class="container"><div class="hd"><p class="eyebrow">${s.era}</p><h2 class="h2">Cronología</h2><p class="s">Los acontecimientos que decidieron el destino de la Tierra Media.</p></div>
 <div class="tlh" style="--n:${s.tl.length}">${s.tl.map(e=>`<article class="tc"><span class="d">${e[0]}</span><h4>${e[1]}</h4><div class="ph im" style="${bgi(e[3]?IMG+e[3]+".jpg":"")}"></div><p>${e[2]}</p></article>`).join("")}</div></div>`;
 reveal();
}
function reveal(){if(io)io.disconnect();io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.2});$$(".tc").forEach(e=>io.observe(e))}

/* 5 · Pueblos */
function pueblos(){
 const s=S();
 $("#pueblos").style.backgroundImage=s.sec.pue?`linear-gradient(rgba(4,5,8,.5),rgba(4,5,8,.8)),url('${s.sec.pue}')`:"radial-gradient(circle at 50% 0,rgba(156,204,101,.12),transparent 60%)";
 $("#pueblos").innerHTML=`<div class="container"><div class="hd"><p class="eyebrow">Los pueblos de la Tierra Media</p><h2 class="h2">Pueblos</h2><p class="s">Descubre las razas que habitan la Tierra Media, cada una con su propia historia, cultura y destino.</p></div><div class="pg">${s.pue.map((p,i)=>`<article class="pu"><div class="ph im" style="${bgi(IMG+p.img+".jpg")}"></div><h4>${p.n}</h4><p>${p.d}</p><button class="btn-g" data-i="${i}">Explorar</button></article>`).join("")}</div></div>`;
 $$(".pu button").forEach(b=>b.onclick=()=>{const p=s.pue[+b.dataset.i];info({img:IMG+p.img+".jpg",t:p.n,sub:"Pueblos",d:p.d,rows:[["Historia",p.l]]})});
}

/* 6 · Objetos */
function objetos(){
 const s=S();
 $("#objetos").style.backgroundImage=s.sec.obj?`linear-gradient(rgba(4,5,8,.35),rgba(4,5,8,.75)),url('${s.sec.obj}')`:"radial-gradient(circle at 50% 30%,rgba(240,180,76,.18),transparent 60%)";
 $("#objetos").innerHTML=`<div class="container"><div class="hd"><p class="eyebrow">Museo de tesoros</p><h2 class="h2">Objetos legendarios</h2><p class="s">Descubre los artefactos más icónicos de la Tierra Media.</p></div><div class="vts">${s.obj.map((o,i)=>`<div class="vt ${o.big?"big":""}"><div class="glass" style="--c:${o.c}">${objArt(o)}</div><div class="plate"><h4>${o.n}</h4><p>${o.d}</p><button class="btn-g" data-i="${i}">${o.big?"Ver ficha completa":"Ver ficha"}</button></div></div>`).join("")}</div></div>`;
 $$(".vt button").forEach(b=>b.onclick=()=>{const o=s.obj[+b.dataset.i];info({art:objArt(o),t:o.n,sub:"Objeto legendario",d:o.d,rows:[["Historia",o.hist],["Origen",o.orig],["Portadores",o.port],["Relevancia",o.rel]]})});
}

const IC={
 castle:'<path d="M4 20V8l2 1V6l2 1V6l2 1v3h4V7l2-1v3l2-1v3l2-1v10zM10 20v-4h4v4"/>',people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.5 6 6"/>',
 pin:'<path d="M12 21s-6-6-6-11a6 6 0 0112 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',trophy:'<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 20h8"/>',
 chest:'<path d="M4 10a8 6 0 0116 0v9H4zM4 12h16M12 12v3"/>',book:'<path d="M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 dc:'<path d="M7 7c3-1.4 7-1.4 10 0l2 9c-2 2-4.5 3-7 3s-5-1-7-3z"/><circle cx="9.5" cy="12" r="1.3"/><circle cx="14.5" cy="12" r="1.3"/>',
 yt:'<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>',x:'<path d="M5 4l14 16M19 4L5 20"/>',
 ig:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6"/>',tw:'<path d="M5 3h15v10l-4 4h-3l-3 3v-3H5zM12 7v4M16 7v4"/>',gh:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
function footer(){
 const s=S(),hob=saga=="hobbit";
 $("#contacto").style.backgroundImage=s.sec.foot?`linear-gradient(rgba(4,5,8,.05) 0%,rgba(5,7,12,.3) 55%,rgba(7,9,14,.85) 100%),url('${s.sec.foot}')`:"radial-gradient(circle at 50% 0,rgba(240,180,76,.18),transparent 60%)";
 const links=[["ciudades","Ciudades","castle"],["personajes","Personajes","people"],["mapa","Mapa","pin"],["cronologia","Cronología","trophy"],["objetos","Objetos","chest"],["pueblos","Pueblos","book"]];
 $("#contacto").innerHTML=`<div class="fcols">
 <div class="fc fbrand">${hob?`<a href="#ciudades" class="flogo-h" aria-label="Volver arriba">${HLOGO}</a><div class="sub">Atlas de las dos sagas</div>`:`<a href="#ciudades" class="flogo" aria-label="Volver arriba">${RINGIMG}</a><div class="fbt"><div class="bt2">Tierra Media</div><div class="sub">Atlas de las dos sagas</div></div>`}
  <p class="tag">${hob?"Un viaje inesperado: de Bolsón Cerrado a la Montaña Solitaria.":"Un atlas para recorrer la Tierra Media, de la Comarca a Mordor."}</p></div>
 <div class="fc"><h5 class="fh">Enlaces rápidos</h5><ul class="fl">${links.map(l=>`<li><a href="#${l[0]}">${ic(l[2])}<span>${l[1]}</span><b>›</b></a></li>`).join("")}</ul></div>
 <div class="fc"><h5 class="fh">Síguenos</h5><div class="soc">${[["dc","Discord"],["yt","YouTube"],["x","X"],["ig","Instagram"],["tw","Twitch"],["gh","GitHub","https://github.com/IvanRequenaPuig"]].map(x=>`<a href="${x[2]||"#"}" aria-label="${x[1]}" ${x[2]?'target="_blank" rel="noopener noreferrer"':""}>${ic(x[0])}</a>`).join("")}</div><div class="orn"></div><p class="join">Únete a nuestra comunidad<br>de la Tierra Media</p></div>
 <div class="fc"><h5 class="fh">Contacto</h5><p class="ct">${ic("mail")}<a href="mailto:ivanprogramadorfullstacj@gmail.com">ivanprogramadorfullstacj@gmail.com</a></p><p class="ct">${ic("mail")}<a href="mailto:ivanrequenapuig@gmail.com">ivanrequenapuig@gmail.com</a></p><p class="ct">${ic("pin")}<span>Valencia, España</span></p><p class="adv">— Síguenos en nuestra aventura —</p><a href="#ciudades" class="btn-g up">Volver arriba ↑</a></div></div>
 <div class="fb"><span>© 2026 Tierra Media. Todos los derechos reservados.</span><svg class="fo" viewBox="0 0 120 30"><path d="M5 15h38M77 15h38M60 3l9 12-9 12-9-12z" fill="none" stroke="#d9b25a" stroke-width="1.4"/><circle cx="60" cy="15" r="2.4" fill="#d9b25a"/></svg><span class="fr"><a href="#">Aviso Legal</a><i>|</i><a href="#">Privacidad</a><i>|</i><a href="#">Contacto</a></span></div>`;
}

function render(){
 document.body.dataset.saga=saga;$("#brand").innerHTML=saga=="anillos"?`<span id="logo">${RINGIMG}</span><span class="bt">Tierra Media</span>`:HLOGO.replace("class=\"hl\"","class=\"hl nav-h\"");
 $$(".switch button").forEach(b=>b.classList.toggle("on",b.dataset.s==saga));
 cities();people();mapSec();timeline();pueblos();objetos();footer();
 bootstrap.ScrollSpy.getOrCreateInstance(document.body,{target:"#nav",offset:110}).refresh();
}
function setSaga(s){if(s===saga)return;saga=s;clearInterval(timer);clearInterval(ct);render();window.scrollTo({top:0})}
$("#brand").onclick=()=>setSaga(saga=="anillos"?"hobbit":"anillos");
$$(".switch button").forEach(b=>b.onclick=()=>setSaga(b.dataset.s));
$$("#menu .nav-link").forEach(a=>a.onclick=()=>bootstrap.Collapse.getInstance("#menu")?.hide());
render();
})();
