/* FashionBD.com - script.js (no libraries, free) */
// ===== EDIT THESE =====
const C={wa:"8801884492902",phone:"+880 1884492902",email:"arifulislam902bd@gmail.com",address:"Chandina, Cumilla, Bangladesh",delivery:{Cumilla:70,other:130}};
const PRODUCTS=[
 {id:1,name:"Premium Cotton T-Shirt",cat:"Men",price:1480,tone:"#E6DCCB"},
 {id:2,name:"Women's Luxury Dress",cat:"Women",price:8900,tone:"#D9C4B0"},
 {id:3,name:"Designer Handbag",cat:"Bags",price:12900,tone:"#C9B79C"},
 {id:4,name:"Premium Sneakers",cat:"Shoes",price:6200,tone:"#EDE6DA"},
 {id:5,name:"Matte Lipstick",cat:"Makeup",price:1650,tone:"#C9A29A"},
 {id:6,name:"Vitamin C Serum",cat:"Skincare",price:2050,tone:"#EAD9B8"},
 {id:7,name:"Premium Perfume",cat:"Perfumes",price:9800,tone:"#CDB98F"},
 {id:8,name:"Kids Cotton Set",cat:"Kids",price:1950,tone:"#E8DFC9"}];
// =======================
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bdt=n=>"৳"+Number(n).toLocaleString("en-BD");
const wa=t=>`https://wa.me/${C.wa}?text=${encodeURIComponent(t)}`;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let cart=store.get("fbd_cart",[]); // [{id,qty}]
const cats=[...new Set(PRODUCTS.map(p=>p.cat))];

// Contact info
$("#ph").textContent=C.phone;$("#ph").href="tel:"+C.phone.replace(/[\s-]/g,"");
$("#em").textContent=C.email;$("#em").href="mailto:"+C.email;$("#ad").textContent=C.address;
$("#w1").href=$("#w2").href=wa("Hello FashionBD, I need help with an order.");

// Categories + filter
$("#cat").innerHTML='<option value="">All categories</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join("");
$("#cats").innerHTML=cats.map(c=>`<button class="c" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
$("#cats").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;$("#cat").value=b.dataset.cat;draw();location.hash="products"};
$("#q").oninput=draw;$("#cat").onchange=draw;

// Products
function draw(){
  const q=$("#q").value.trim().toLowerCase(),c=$("#cat").value;
  const list=PRODUCTS.filter(p=>(!c||p.cat===c)&&(!q||(p.name+" "+p.cat).toLowerCase().includes(q)));
  $("#pl").innerHTML=list.length?list.map(p=>`<article class="p"><div class="im" style="background:${p.tone}">${esc(p.name[0])}</div>
   <h3>${esc(p.name)}</h3><span>${bdt(p.price)}</span><button class="btn" data-add="${p.id}">Add to cart</button></article>`).join("")
   :'<p>No products found. Try another word or category.</p>';
}
$("#pl").onclick=e=>{const b=e.target.closest("[data-add]");if(!b)return;add(+b.dataset.add)};

// Cart
function add(id){const i=cart.find(x=>x.id===id);i?i.qty=Math.min(i.qty+1,20):cart.push({id,qty:1});drawCart();$("#cart").classList.add("open")}
function totals(){const sub=cart.reduce((a,i)=>a+PRODUCTS.find(p=>p.id===i.id).price*i.qty,0);return{sub}}
function drawCart(){
  cart=cart.filter(i=>PRODUCTS.some(p=>p.id===i.id));store.set("fbd_cart",cart);
  $("#cc").textContent=cart.reduce((a,i)=>a+i.qty,0);
  if(!cart.length){$("#cl").innerHTML="<p>Your cart is empty.</p>";$("#ct").innerHTML="";return}
  $("#cl").innerHTML=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return `<div class="ci"><div><b>${esc(p.name)}</b><br>${bdt(p.price)}</div>
   <div class="qty"><button data-d="-1" data-id="${p.id}" aria-label="Decrease">-</button>${i.qty}<button data-d="1" data-id="${p.id}" aria-label="Increase">+</button></div></div>`}).join("");
  const {sub}=totals();
  $("#ct").innerHTML=`<p>Subtotal: <b>${bdt(sub)}</b></p>
   <input id="cn" placeholder="Your name"><input id="cp" placeholder="Phone (01XXXXXXXXX)" inputmode="tel">
   <select id="cd" aria-label="Area"><option value="dhaka">Inside Dhaka (+${bdt(C.delivery.dhaka)})</option><option value="other">Outside Dhaka (+${bdt(C.delivery.other)})</option></select>
   <textarea id="ca" placeholder="Full delivery address"></textarea><p id="ce" role="alert" class="err"></p>
   <button class="btn" id="order" style="width:100%">Order on WhatsApp (Cash on Delivery)</button>`;
}
$("#cl").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;const i=cart.find(x=>x.id===+b.dataset.id);i.qty+=+b.dataset.d;if(i.qty<=0)cart=cart.filter(x=>x!==i);if(i&&i.qty>20)i.qty=20;drawCart()};
$("#ct").onclick=e=>{
  if(!e.target.closest("#order"))return;
  const n=$("#cn").value.trim(),p=$("#cp").value.trim(),a=$("#ca").value.trim();
  if(n.length<2||!/^(\+?88)?01\d{9}$/.test(p.replace(/[\s-]/g,""))||a.length<8){$("#ce").textContent="Enter your name, a valid Bangladesh phone number and full address.";return}
  const fee=C.delivery[$("#cd").value],{sub}=totals();
  const lines=cart.map(i=>{const x=PRODUCTS.find(q=>q.id===i.id);return `${i.qty} x ${x.name} = ${bdt(x.price*i.qty)}`});
  open(wa(`New order (Cash on Delivery)\n${lines.join("\n")}\nSubtotal: ${bdt(sub)}\nDelivery: ${bdt(fee)}\nTotal: ${bdt(sub+fee)}\nName: ${n}\nPhone: ${p}\nAddress: ${a}`),"_blank");
};
$("#cb").onclick=()=>$("#cart").classList.add("open");
$("#cx").onclick=()=>$("#cart").classList.remove("open");
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#cart").classList.remove("open")});

// Contact form
$("#f").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),n=d.get("n").trim(),p=d.get("p").trim(),m=d.get("m").trim();
  if(n.length<2||p.length<8||m.length<4){$("#e").textContent="Please fill in all fields.";return}
  $("#e").textContent="";open(wa(`${n} (${p}): ${m}`),"_blank")};

draw();drawCart();
