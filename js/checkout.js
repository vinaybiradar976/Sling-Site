/* EDIT HERE: coupons and shipping */
const COUPONS={WELCOME10:{t:"pct",v:10,min:0,d:"10% off"},FLAT200:{t:"flat",v:200,min:1499,d:"₹200 off on orders above ₹1,499"}};
const FREE=2999,SHIP=99;
let step=new URLSearchParams(location.search).get("step")==="2"?2:1,cp=null,msg="",ferr="";msg="",ferr="";const D={name:"",phone:"",email:"",addr:"",pin:"",city:"",state:""};
const sub=()=>cart.reduce((a,i)=>a+P(i.id).price*i.q,0);
function calc(){const s=sub();if(cp&&s<COUPONS[cp].min)cp=null;let d=0;if(cp){const c=COUPONS[cp];d=c.t==="pct"?Math.round(s*c.v/100):Math.min(c.v,s)}const a=s-d,sh=!cart.length||a>=FREE?0:SHIP;return{s,d,a,sh,t:a+sh}}
let sumOpen=false;
const summary=()=>{const k=calc();return `<aside class="sum"><details ${sumOpen?"open":""}><summary><span>Order summary</span><b>${money(k.t)}</b></summary>${cart.map(i=>{const p=P(i.id);return `<div class="mi"><div class="art">${art(p)}</div><span>${p.name}<em class="qt"> · Qty ${i.q}</em></span><b>${money(p.price*i.q)}</b></div>`}).join("")}
<div class="tots"><div class="ln"><span>Subtotal</span><span>${money(k.s)}</span></div>${k.d?`<div class="ln g"><span>Discount</span><span>−${money(k.d)}</span></div>`:""}<div class="ln"><span>Shipping</span><span>${k.sh?money(k.sh):"Free"}</span></div><div class="ln tot"><span>Total</span><span>${money(k.t)}</span></div></div>
<div class="cpn">${cp?`<div class="ok">${cp} applied: ${COUPONS[cp].d}<button data-a="rm">Remove</button></div>`:`<input id="cin" placeholder="Coupon code" aria-label="Coupon code"><button data-a="ap">Apply</button>`}<small class="err">${msg}</small></div></details>
${step===2?`<button class="btn" data-a="next3">Continue to pay</button><small class="err">${ferr}</small>`:""}</aside>`};
const bar=()=>{const k=calc(),left=FREE-k.a;return `<div class="ship">${left>0?`Add <b>${money(left)}</b> more for <b>free shipping</b>`:`You unlocked <b>free shipping</b>`}<i><em style="width:${Math.min(100,k.a/FREE*100)}%"></em></i></div>`};
const steps=()=>`<ol class="steps">${["Cart","Details","Pay"].map((n,i)=>`<li class="${step===i+1?"on":step>i+1?"done":""}">${n}</li>`).join("")}</ol>`;
const F=(id,l,ex="",cls="")=>`<div class="${cls}"><label for="${id}">${l}</label><input id="${id}" value="${D[id]}" ${ex}></div>`;
function body(){
if(step===1)return bar()+cart.map(i=>{const p=P(i.id);return `<div class="row"><div class="art">${art(p)}</div><div><b>${p.name}</b><br><span class="lead">${money(p.price)}</span></div><div class="qty"><button data-a="q" data-id="${i.id}" data-d="-1" aria-label="Less">−</button> ${i.q} <button data-a="q" data-id="${i.id}" data-d="1" aria-label="More">+</button></div><button data-a="del" data-id="${i.id}" aria-label="Remove">✕</button></div>`}).join("")+`<div class="btnrow"><button class="btn sb" data-a="go" data-n="2">Continue to details</button></div>`;
if(step===2)return `<h3>Delivery details</h3><div class="fg">${F("name","Full name",'autocomplete="name"',"full")+F("phone","Phone (10 digits)",'type="tel" inputmode="numeric" maxlength="10" autocomplete="tel"')+F("email","Email",'type="email" autocomplete="email"')+F("addr","Address",'autocomplete="street-address"',"full")+F("pin","Pincode",'inputmode="numeric" maxlength="6" autocomplete="postal-code"')+F("city","City",'autocomplete="address-level2"')+F("state","State",'autocomplete="address-level1"',"full")}</div><div class="btnrow"><button class="lnk" data-a="go" data-n="1">← Back to cart</button></div>`;
return `<h3 style="margin-bottom:14px">Review and pay</h3><div class="rev"><div><b>${D.name}</b><br>${D.addr}, ${D.city}, ${D.state} ${D.pin}<br>${D.phone} · ${D.email}</div><button class="lnk" data-a="go" data-n="2">Edit</button></div><div class="btnrow"><button class="lnk" data-a="go" data-n="2">Back</button><button class="btn" data-a="pay">Pay ${money(calc().t)} securely</button></div><p class="trust">UPI, cards, netbanking and wallets. Payments are processed by Razorpay.</p>`}
function render(){const q=new URLSearchParams(location.search).get("paid"),el=$("#co");
if(q){el.innerHTML=`<h2>Order placed</h2><p class="lead">Thank you! Your payment ID is ${q}. We will email your shipping details soon.</p><br><a class="btn" href="shop.html">Keep shopping</a>`;return}
if(!cart.length){el.innerHTML=`<h2>Your cart is empty</h2><p class="lead">Pick a bag and it will show up here.</p><br><a class="btn" href="shop.html">Shop bags</a>`;return}
el.innerHTML=`<h2>Checkout</h2><div class="co"><div>${body()}</div>${summary()}</div>`}
const go=n=>{step=n;ferr="";render();scrollTo({top:0,behavior:"smooth"})};
function check(){if(D.name.trim().length<2)return"Enter your full name.";if(!/^[6-9]\d{9}$/.test(D.phone))return"Enter a valid 10-digit mobile number.";if(!/^\S+@\S+\.\S+$/.test(D.email))return"Enter a valid email.";if(D.addr.trim().length<8)return"Enter your full address.";if(!/^\d{6}$/.test(D.pin))return"Enter a 6-digit pincode.";if(!D.city.trim()||!D.state.trim())return"Enter city and state.";return""}
function pay(){const k=calc();if(!RAZORPAY_KEY.startsWith("rzp_")||RAZORPAY_KEY.includes("REPLACE"))return toast("Add your Razorpay key in js/products.js");
new Razorpay({key:RAZORPAY_KEY,amount:k.t*100,currency:"INR",name:BRAND,description:"Order",prefill:{name:D.name,email:D.email,contact:D.phone},notes:{address:`${D.addr}, ${D.city}, ${D.state} ${D.pin}`,coupon:cp||"none",items:cart.map(i=>i.id+"x"+i.q).join(", ")},theme:{color:"#ff9d1c"},handler:r=>{cart=[];save();location.href="cart.html?paid="+r.razorpay_payment_id}}).open()}
addEventListener("DOMContentLoaded",()=>{const el=$("#co");render();el.addEventListener("toggle",e=>{if(e.target.matches(".sum details"))sumOpen=e.target.open},true);
el.addEventListener("input",e=>{if(e.target.id in D)D[e.target.id]=e.target.value});
el.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
if(a==="go")go(+b.dataset.n);
if(a==="q"){const i=cart.find(c=>c.id===b.dataset.id);i.q+=+b.dataset.d;if(i.q<1)cart=cart.filter(c=>c!==i);save();render()}
if(a==="del"){cart=cart.filter(c=>c.id!==b.dataset.id);save();render()}
if(a==="ap"){const c=($("#cin").value||"").trim().toUpperCase(),o=COUPONS[c];msg=!c?"Enter a code.":!o?"This code is not valid.":sub()<o.min?`Add ${money(o.min-sub())} more to use this code.`:"";if(!msg)cp=c;render()}
if(a==="rm"){cp=null;msg="";render()}
if(a==="next3"){ferr=check();ferr?render():go(3)}
if(a==="pay")pay()})});

(function(){
  if(new URLSearchParams(location.search).get("paid"))return;
  history.replaceState({co:1},"");
  history.pushState({co:2},"");
  addEventListener("popstate",()=>{location.replace("index.html")});
})();
