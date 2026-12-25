const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const money=n=>"₹"+n.toLocaleString("en-IN");
let cart=[];try{cart=JSON.parse(localStorage.getItem("cart")||"[]")}catch(e){}
const save=()=>{try{localStorage.setItem("cart",JSON.stringify(cart))}catch(e){}$$(".cc").forEach(c=>c.textContent=cart.reduce((a,i)=>a+i.q,0))};
const P=id=>PRODUCTS.find(p=>p.id===id);
const bagSVG=c=>`<svg class="bag" viewBox="0 0 300 340"><defs><linearGradient id="g${c.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient></defs><path d="M190 70 L262 0 L290 24 L228 90Z" fill="#26211a" stroke="#ff9d1c" stroke-width="2"/><rect x="50" y="70" width="210" height="240" rx="70" fill="url(#g${c.slice(1)})"/><path d="M50 140 Q155 170 260 140" fill="none" stroke="#ff9d1c" stroke-width="5" stroke-linecap="round"/><rect x="95" y="190" width="120" height="70" rx="22" fill="#0004" stroke="#ffffff33"/><circle cx="235" cy="145" r="9" fill="#ff9d1c"/><rect x="143" y="208" width="24" height="34" rx="6" fill="#ff9d1c"/></svg>`;
const art=p=>p.img?`<img src="${p.img}" alt="${p.name}">`:bagSVG(p.color);
const card=p=>`<a class="card" href="product.html?id=${p.id}"><div class="art">${art(p)}</div><h3>${p.name}</h3><p>${p.tag}</p><b>${money(p.price)}</b></a>`;
const toast=m=>{let t=$(".toast")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"toast"}));t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),1800)};
const add=id=>{const i=cart.find(c=>c.id===id);i?i.q++:cart.push({id,q:1});save();toast("Added to cart")};
function layout(){
$("body").insertAdjacentHTML("afterbegin",`<nav><div class="wrap"><a class="logo" href="index.html">${BRAND}<i>.</i></a><a class="l" href="shop.html">Shop</a><a class="l" href="info.html#about">About</a><a class="l" href="info.html#faq">FAQ</a><a class="l" href="info.html#contact">Contact</a><a class="cartb" href="cart.html">Cart <span class="cc">0</span></a></div></nav>`);
$("body").insertAdjacentHTML("beforeend",`<footer><div class="wrap"><a href="about.html">About us</a><a href="contact.html">Contact us</a><a href="privacy.html">Privacy Policy</a><a href="refund.html">Refund &amp; Cancellation</a><a href="info.html#terms">Terms</a></div></footer>`);
save();}
function pages(){
const pg=document.body.dataset.page;
if(pg==="home"||pg==="shop")$("#list").innerHTML=PRODUCTS.map(card).join("");
if(pg==="product"){const p=P(new URLSearchParams(location.search).get("id"))||PRODUCTS[0];document.title=p.name+" | "+BRAND;
$("#pd").innerHTML=`<div class="art">${art(p)}</div><div><h2>${p.name}</h2><p class="lead">${p.tag}</p><h3 style="margin:18px 0;color:var(--amber)">${money(p.price)}</h3><ul>${Object.entries(p.specs).map(([k,v])=>`<li><b>${k}:</b> ${v}</li>`).join("")}</ul><p>Fits comfortably:</p><div class="chips">${p.fits.map(f=>`<span>${f}</span>`).join("")}</div><br><div class="btnrow2"><button class="btn" id="addb">Add to cart</button><button class="btn ghost" id="buyb">Buy now</button></div></div>`;
$("#addb").onclick=()=>add(p.id);
$("#buyb").onclick=()=>{add(p.id);location.href="cart.html?step=2"};}
if(pg==="cart")drawCart();
}
function drawCart(){
const q=new URLSearchParams(location.search).get("paid");
if(q){$("#cart").innerHTML=`<h2>Payment received</h2><p class="lead">Thank you! Your payment ID is ${q}. We will email you shipping details soon.</p>`;return}
if(!cart.length){$("#cart").innerHTML=`<p class="lead">Your cart is empty. <a href="shop.html" style="color:var(--amber)">Browse bags</a></p>`;return}
const total=cart.reduce((a,i)=>a+P(i.id).price*i.q,0);
$("#cart").innerHTML=cart.map(i=>{const p=P(i.id);return `<div class="row"><div class="art">${art(p)}</div><div><b>${p.name}</b><br><span class="lead">${money(p.price)}</span></div><div class="qty"><button data-d="-1" data-id="${i.id}" aria-label="Less">−</button> ${i.q} <button data-d="1" data-id="${i.id}" aria-label="More">+</button></div></div>`}).join("")+
`<h3 style="margin:24px 0">Total: ${money(total)}</h3><input id="cn" placeholder="Full name"><input id="cp" placeholder="Phone number"><textarea id="ca" rows="3" placeholder="Full delivery address with pincode"></textarea><br><button class="btn" id="pay">Pay securely</button>`;
$$(".qty button").forEach(b=>b.onclick=()=>{const i=cart.find(c=>c.id===b.dataset.id);i.q+=+b.dataset.d;if(i.q<1)cart=cart.filter(c=>c!==i);save();drawCart()});
$("#pay").onclick=()=>{if(!$("#cn").value||!$("#cp").value||!$("#ca").value)return toast("Fill name, phone and address");
if(!RAZORPAY_KEY.startsWith("rzp_")||RAZORPAY_KEY.includes("REPLACE"))return toast("Add your Razorpay key in js/products.js");
new Razorpay({key:RAZORPAY_KEY,amount:total*100,currency:"INR",name:BRAND,description:"Order",prefill:{name:$("#cn").value,contact:$("#cp").value},notes:{address:$("#ca").value,items:cart.map(i=>i.id+"x"+i.q).join(", ")},theme:{color:"#ff9d1c"},handler:r=>{cart=[];save();location.href="cart.html?paid="+r.razorpay_payment_id}}).open()}}
function motion(){
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
requestAnimationFrame(()=>setTimeout(()=>document.body.classList.add("loaded"),80));
const g=document.body.appendChild(Object.assign(document.createElement("div"),{className:"glow"}));
addEventListener("pointermove",e=>{g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";const t=$(".tilt");if(t&&!reduce){const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`rotateY(${x*18}deg) rotateX(${-y*18}deg)`}});
const pk=$(".pack");if(pk){const items=$$(".item",pk),bar=$(".meter em",pk),lbl=$(".meter b",pk),w=[.22,.18,.3,.3];
const tick=()=>{const r=pk.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));let kg=0,n=0;
items.forEach((it,i)=>{const t=Math.min(1,Math.max(0,(p-i*.2)/.22)),e=1-Math.pow(1-t,3);it.style.opacity=e?1:.0;it.style.transform=`translate(-50%,${(e*(pk.querySelector(".box").offsetHeight-170))-0}px) rotate(${(1-e)*(i%2?14:-14)}deg) scale(${1-e*.25})`;it.style.opacity=t>.92?0:Math.min(1,t*4);if(t>.5){kg+=w[i];n++}});
bar.style.width=Math.min(100,p*125)+"%";lbl.textContent=n+" / "+items.length+" packed · "+kg.toFixed(1)+" kg"};
addEventListener("scroll",tick,{passive:true});tick()}}
addEventListener("DOMContentLoaded",()=>{layout();pages();motion()});
addEventListener("DOMContentLoaded",()=>{
  const f=location.pathname.split("/").pop()||"index.html";
  const I=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const L=[["index.html",I('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),"Home"],["shop.html",I('<path d="M6 8h12l1 13H5L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),"Shop"],["info.html",I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.5" r=".6"/>'),"Info"],["cart.html",I('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>'),"Cart"]];
  document.body.insertAdjacentHTML("beforeend",`<div class="mnav">${L.map(([h,i,t])=>`<a href="${h}" class="${f===h?"on":""}"><b>${i}</b>${t}${h==="cart.html"?` <span class="cc">0</span>`:""}</a>`).join("")}</div>`);
  save();
});
(function(){
return;
  let tx=0,ty=0,x=0,y=0;
  hero.addEventListener("pointermove",e=>{
    const r=st.getBoundingClientRect();
    tx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(innerWidth/2)));
    ty=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(innerHeight/2)));
  });
  hero.addEventListener("pointerleave",()=>{tx=ty=0});
  (function loop(){
    x+=(tx-x)*.08;y+=(ty-y)*.08;
    t.style.transform=`translate(${x*40}px,${y*40}px) rotate(${x*6}deg)`;
    requestAnimationFrame(loop);
  })();
})();



addEventListener("DOMContentLoaded",()=>{
  const s=document.createElement("div");s.className="strip2";s.setAttribute("role","note");
  s.innerHTML="<div>"+"<span>Free shipping on orders above ₹2,999 <span<span>✦</span>".repeat(10)+"</div>";
  document.body.prepend(s);
});

// Moile first 
addEventListener("DOMContentLoaded",()=>{
  const f=location.pathname.split("/").pop()||"index.html";
  const L=[["index.html","🏠","Home"],["shop.html","🎒","Shop"],["info.html","ℹ️","Info"],["cart.html","🛒","Cart"]];
  document.body.insertAdjacentHTML("beforeend",`<div class="mnav">${L.map(([h,i,t])=>`<a href="${h}" class="${f===h?"on":""}"><b>${i}</b>${t}${h==="cart.html"?` <span class="cc">0</span>`:""}</a>`).join("")}</div>`);
  save();
});

// pull cord
(function(){
const sec=$(".cta");if(!sec)return;
$$(".dark,.cord").forEach(e=>{if(!sec.contains(e))sec.appendChild(e)});
const dk=$(".dark",sec),cord=$(".cord",sec);if(!dk||!cord)return;
  const line=$(".line",cord),knob=$(".knob",cord),wrap=$(".wrap",sec);
  const BASE=90,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  let on=false,r=-140,raf;
  const geom=()=>{const s=sec.getBoundingClientRect(),cx=cord.getBoundingClientRect().left+cord.offsetWidth/2-s.left,cy=BASE+10;
    return{cx,cy,max:Math.hypot(Math.max(cx,s.width-cx),Math.max(cy,s.height-cy))+140}};
  const paint=()=>{const g=geom();dk.style.webkitMaskImage=dk.style.maskImage=`radial-gradient(circle at ${g.cx}px ${g.cy}px,transparent ${r}px,#000 ${r+140}px)`};
  const go=v=>{on=v;wrap.inert=!v;sec.classList.toggle("lit",v);if(v)sec.classList.add("seen");
    knob.setAttribute("aria-label",v?"Pull the cord to switch the lights off":"Pull the cord to switch the lights on");
    dk.style.display="";cancelAnimationFrame(raf);
    const from=r,to=v?geom().max:-140,t0=performance.now(),d=1300;
    (function f(t){const p=Math.min(1,(t-t0)/d),e=v?1-Math.pow(1-p,3):p*p*(3-2*p);
      r=from+(to-from)*e;paint();
      if(p<1)raf=requestAnimationFrame(f);else if(v)dk.style.display="none"})(t0)};
  if(reduce){on=true;dk.style.display="none";cord.style.display="none";sec.classList.add("lit","seen");return}
  wrap.inert=true;paint();addEventListener("resize",()=>{if(!on)paint()});
  let sy=0,dy=0,drag=false;
  knob.addEventListener("pointerdown",e=>{drag=true;sy=e.clientY;dy=0;knob.setPointerCapture(e.pointerId);cord.classList.add("drag");line.classList.remove("snap")});
  knob.addEventListener("pointermove",e=>{if(!drag)return;dy=Math.max(0,Math.min(130,(e.clientY-sy)*.9));line.style.height=BASE+dy+"px"});
  const end=()=>{if(!drag)return;drag=false;cord.classList.remove("drag");line.classList.add("snap");line.style.height=BASE+"px";if(dy>=55)go(!on);dy=0};
  knob.addEventListener("pointerup",end);
  knob.addEventListener("pointercancel",()=>{dy=0;end()});
  knob.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go(!on)}});
})();

// Playful brand name 
document.addEventListener("DOMContentLoaded",()=>{
  const bn=$(".dark .bn");if(!bn)return;
  bn.removeAttribute("data-brand");
  const AST='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8V92M13.6 29L86.4 71M13.6 71L86.4 29" stroke="currentColor" stroke-width="16" stroke-linecap="round" fill="none"/></svg>';
  bn.setAttribute("aria-label",BRAND);
  bn.innerHTML=[...BRAND].map(c=>/o/i.test(c)?`<span class="l ast">${AST}</span>`:c===" "?`<span class="l sp"></span>`:`<span class="l">${c}</span>`).join("");
});

// Mobile menu
addEventListener("DOMContentLoaded",()=>{
  const nv=$("nav .wrap");if(!nv)return;
  const b=document.createElement("button");
  b.className="mbtn";b.setAttribute("aria-label","Open menu");b.setAttribute("aria-expanded","false");
 b.innerHTML="<i></i><i></i><i></i>";nv.prepend(b);
  const m=document.createElement("div");m.className="mmenu";
m.innerHTML='<a href="shop.html">Shop</a><a href="about.html">About us</a><a href="contact.html">Contact us</a><a href="privacy.html">Privacy policy</a><a href="refund.html">Refund &amp; cancellation</a>';
  document.body.appendChild(m);
  const set=o=>{document.body.classList.toggle("menu-open",o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Close menu":"Open menu")};
  b.onclick=()=>set(!document.body.classList.contains("menu-open"));
  m.onclick=()=>set(false);
  addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
  addEventListener("resize",()=>{if(innerWidth>820)set(false)});
});
addEventListener("DOMContentLoaded",()=>{
  const body=document.body,sc=document.createElement("div");sc.className="scrim";body.appendChild(sc);
  const cd=document.createElement("aside");cd.className="cdrawer";cd.setAttribute("aria-label","Cart");body.appendChild(cd);
  const mm=$(".mmenu");
  if(mm&&!$(".mx",mm)){const x=document.createElement("button");x.className="mx";x.setAttribute("aria-label","Close menu");x.textContent="✕";mm.prepend(x)}
  const close=()=>body.classList.remove("menu-open","cart-open");
  const draw=()=>{
    const s=cart.reduce((a,i)=>a+P(i.id).price*i.q,0),left=2999-s;
    cd.innerHTML=`<div class="ch"><b>Your cart</b><button class="mx" data-c="x" aria-label="Close cart">✕</button></div>`+
    (cart.length?`<div class="cb">${cart.map(i=>{const p=P(i.id);return `<div class="ci"><div class="art">${art(p)}</div><div class="cn"><b>${p.name}</b><span>${money(p.price*i.q)}</span><div class="cq"><button data-c="q" data-id="${i.id}" data-d="-1" aria-label="Less">−</button><em>${i.q}</em><button data-c="q" data-id="${i.id}" data-d="1" aria-label="More">+</button></div></div><button class="rm" data-c="del" data-id="${i.id}">Remove</button></div>`}).join("")}</div><div class="cf"><div class="cs"><span>Subtotal</span><b>${money(s)}</b></div><small>${left>0?`Add ${money(left)} more for free shipping`:"You unlocked free shipping"}</small><a class="btn" href="cart.html?step=2">Checkout</a></div>`:`<div class="cb"><p class="lead">Your cart is empty.</p><br><a class="btn" href="shop.html">Shop bags</a></div>`)};
  cd.addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;const a=b.dataset.c;
    if(a==="x")close();
    if(a==="q"){const i=cart.find(c=>c.id===b.dataset.id);i.q+=+b.dataset.d;if(i.q<1)cart=cart.filter(c=>c!==i);save();draw()}
    if(a==="del"){cart=cart.filter(c=>c.id!==b.dataset.id);save();draw()}});
  sc.onclick=close;
  addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  document.addEventListener("click",e=>{
    const a=e.target.closest('a[href="cart.html"]');
    if(!a||a.closest(".cdrawer")||body.dataset.page==="checkout")return;
    e.preventDefault();body.classList.remove("menu-open");draw();body.classList.add("cart-open")});
});