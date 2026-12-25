(function(){
const p=P(new URLSearchParams(location.search).get("id"))||PRODUCTS[0],S=p.specs;document.title=p.name+" | "+BRAND;
const views=p.imgs&&p.imgs.length?p.imgs.slice(0,8).map(s=>`<img src="${s}" alt="${p.name}">`):[0,1,2,3].map(i=>`<div style="transform:rotate(${i*7-10}deg);width:100%">${bagSVG(p.color)}</div>`);
const HS=[["22%","30%","Main compartment","Fits "+p.fits.join(", ")+"."],["55%","46%","Hidden zip pocket","Keep cards and keys against your body."],["74%","12%","Quick-adjust strap","Slide to your chest or waist in one move."]];
const sample='<p class="note">Sample content. Replace with real customer feedback before launch.</p>';
$("#pdp").innerHTML=`
<section class="s1 wrap"><div class="galw"><div class="gal">${views.map(v=>`<div class="gi">${v}</div>`).join("")}</div><div class="dots"></div></div>
<div class="info"><a href="shop.html" class="lead">&larr; All bags</a><h1>${p.name}</h1><p class="lead">${p.tag}</p><div class="price">${money(p.price)}</div>${p.stock&&p.stock<=10?`<p class="low">Only ${p.stock} left in stock</p>`:""}
<div class="qrow"><div class="qty2"><button id="m" aria-label="Less">−</button><b id="qn">1</b><button id="pl" aria-label="More">+</button></div><button class="btn sb" id="add">Add to cart</button></div><button class="btn ghost" id="buy">Buy now</button>
<div class="pay"><span>UPI</span><span>Cards</span><span>Netbanking</span><span>Wallets</span></div>
<div class="ben"><div><b>Free shipping</b>above ₹2,999</div><div><b>Secure checkout</b>via Razorpay</div><div><b>Returns</b>see our policy</div></div></div></section>
<section class="glass"><div class="wrap"><div class="gp"><h2>Move fast, hands-free.</h2><p>A contoured strap lets you wear the ${p.name} across your chest or at your waist, so your phone, keys and wallet stay close and out of the way.</p></div></div></section>
<section><div class="wrap"><h2>What commuters say</h2><div class="rv"><div><i>SAMPLE</i><p>Sits flat against my body, even on a packed train.</p><small class="lead">Sample customer</small></div><div><i>SAMPLE</i><p>I stopped carrying a backpack for daily errands.</p><small class="lead">Sample customer</small></div><div><i>SAMPLE</i><p>Easy to reach everything with one hand.</p><small class="lead">Sample customer</small></div></div>${sample}</div></section>
<section><div class="wrap"><h2 style="text-align:center">Inside the ${p.name}</h2><div class="hs">${bagSVG(p.color)}${HS.map((h,i)=>`<button data-h="${i}" style="left:${h[0]};top:${h[1]}" aria-label="${h[2]}"></button>`).join("")}</div><div class="hbox" id="hb"><p class="lead" style="margin:auto">Tap a dot to explore.</p></div></div></section>
<section class="tex"><div class="wrap"><h2>Built for daily wear.</h2><p class="lead">${S.Material} fabric, ${S.Water.toLowerCase()}, made to handle crowded commutes.</p><ul><li class="chip">${S.Material}</li><li class="chip">${S.Water}</li><li class="chip">${S.Weight}</li></ul></div></section>
<section><div class="wrap"><h2>Made for every part of your commute.</h2><div class="uc"><div><b>Metro rush</b><span>Stays tight to your body in a crowd.</span></div><div><b>Café stop</b><span>Slide it round and reach in with one hand.</span></div><div><b>Weekend walk</b><span>Carry the essentials, nothing extra.</span></div><div><b>Travel day</b><span>Passport and phone, always within reach.</span></div></div></div></section>
<section class="stats"><div class="wrap"><h2>Designed for city speed.</h2><div><b>${S.Capacity}</b>capacity</div><div><b>${S.Weight}</b>weight</div><div><b>${S.Material.split(" ")[0]}</b>fabric</div><div><b>${S.Strap.split(",")[1]||"Adjustable"}</b>strap</div></div></section>
<section><div class="wrap"><h2>Sling bag vs. the rest</h2><div style="overflow-x:auto"><table class="cmp"><tr><th></th><th>${p.name}</th><th>Typical backpack</th><th>Typical tote</th></tr><tr><th>Reach without taking it off</th><td>Yes</td><td>No</td><td>Sometimes</td></tr><tr><th>Sits close to your body</th><td>Yes</td><td>Yes</td><td>No</td></tr><tr><th>Weight when empty</th><td>${S.Weight}</td><td>Heavier</td><td>Light</td></tr><tr><th>Hands-free</th><td>Yes</td><td>Yes</td><td>No</td></tr></table></div></div></section>
<section><div class="wrap"><h2>Answers to your questions</h2>${[["How much can it hold?","The "+p.name+" holds "+S.Capacity+", enough for "+p.fits.slice(0,3).join(", ")+"."],["Is it water-resistant?",S.Water+". Avoid soaking it for long periods."],["How long is delivery?","See our Shipping & returns page for current timelines."],["What if I want to return it?","See our Shipping & returns page for the return window."]].map(f=>`<details><summary>${f[0]}</summary><p class="lead" style="margin-top:8px">${f[1]}</p></details>`).join("")}</div></section>
<div class="sticky2" id="st"><span>${p.name} <b>${money(p.price)}</b></span><button class="btn" id="add2">Add to cart</button></div>`;
let n=1;const qn=$("#qn"),addN=()=>{for(let i=0;i<n;i++)add(p.id)};
$("#m").onclick=()=>{n=Math.max(1,n-1);qn.textContent=n};$("#pl").onclick=()=>{n=Math.min(9,n+1);qn.textContent=n};
$("#add").onclick=addN;$("#add2").onclick=addN;$("#buy").onclick=()=>{addN();location.href="cart.html?step=2"};
$$(".th button").forEach(b=>b.onclick=()=>{$$(".th button").forEach(x=>x.classList.remove("on"));b.classList.add("on");$("#gm").innerHTML=views[b.dataset.i]});
$$(".hs button").forEach(b=>b.onclick=()=>{const h=HS[b.dataset.h];$$(".hs button").forEach(x=>x.classList.remove("on"));b.classList.add("on");$("#hb").innerHTML=`<h3 style="color:var(--amber)">${h[2]}</h3><p class="lead" style="margin:6px auto">${h[3]}</p><button class="btn" id="hadd">Add to cart</button>`;$("#hadd").onclick=()=>add(p.id)});
new IntersectionObserver(es=>$("#st").classList.toggle("on",!es[0].isIntersecting)).observe($("#add"));
})();

(function(){
  const g=$(".gal"),d=$(".dots");if(!g||!d)return;
  const n=g.children.length;
  d.innerHTML="<i></i>".repeat(n);
  const set=()=>{const k=Math.round(g.scrollLeft/g.clientWidth);[...d.children].forEach((e,i)=>e.classList.toggle("on",i===k))};
  g.addEventListener("scroll",()=>requestAnimationFrame(set),{passive:true});set();
})();