const products=[
 {id:1,name:'Toma del Mottarone',cat:'formaggi',origin:'Stresa · VB',weight:'500 g',price:18.5,badge:'PRESIDIO LOCALE',img:'assets/products/toma-alpeggio.png'},
 {id:2,name:'Salame della Duja',cat:'salumi',origin:'Sizzano · NO',weight:'300 g',price:16.5,badge:'RICETTA STORICA',img:'assets/products/salame-duja.png'},
 {id:3,name:'Riso Carnaroli Classico',cat:'dispensa',origin:'Baraggia · BI',weight:'1 kg',price:8.9,badge:'DOP',img:'assets/products/riso-carnaroli.png'},
 {id:4,name:'Miele di Castagno',cat:'dolci',origin:'Borgosesia · VC',weight:'250 g',price:9.5,badge:'RACCOLTO 2026',img:'assets/products/miele-castagno.png'},
 {id:5,name:'Olio di Nocciola',cat:'dispensa',origin:'Cavaglià · BI',weight:'250 ml',price:15.8,badge:'SPREMITURA A FREDDO',img:'assets/products/olio-artigianale.png'},
 {id:6,name:'Nebbiolo Alto Piemonte',cat:'dispensa',origin:'Gattinara · VC',weight:'750 ml',price:24.9,badge:'DOCG',img:'assets/products/vino-nebbiolo.png'},
 {id:7,name:'Bagna Cauda Tradizionale',cat:'dispensa',origin:'Novara · NO',weight:'180 g',price:10.9,badge:'RICETTA PIEMONTESE',img:'assets/products/bagna-cauda.png'},
 {id:8,name:'Biscotti di Meliga',cat:'dolci',origin:'Biella · BI',weight:'300 g',price:7.5,badge:'FATTI A MANO',img:'assets/products/biscotti-meliga.png'},
 {id:9,name:'Confettura Frutti di Bosco',cat:'dolci',origin:'Valle Anzasca · VB',weight:'220 g',price:8.8,badge:'70% FRUTTA',img:'assets/products/confettura-bosco.png'},
 {id:10,name:'Grissini Stirati a Mano',cat:'dispensa',origin:'Novara · NO',weight:'250 g',price:5.9,badge:'FORNO ARTIGIANO',img:'assets/products/grissini.png'},
 {id:11,name:'Giardiniera Piemontese',cat:'dispensa',origin:'Cossato · BI',weight:'300 g',price:9.8,badge:'VERDURE LOCALI',img:'assets/products/giardiniera.png'},
 {id:12,name:'Amaro delle Alpi',cat:'dispensa',origin:'Val d’Ossola · VB',weight:'500 ml',price:22,badge:'18 ERBE ALPINE',img:'assets/products/amaro-alpino.png'}
];
let cart=JSON.parse(localStorage.getItem('radici-cart')||'[]');
const euro=n=>new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(n);
const el=id=>document.getElementById(id);
function renderProducts(filter='tutti'){el('products').innerHTML=products.filter(p=>filter==='tutti'||p.cat===filter).map(p=>`<article class="product-card"><div class="product-img" style="background-image:url('${p.img}')"><span class="badge">${p.badge}</span><button class="add" onclick="addToCart(${p.id})" aria-label="Aggiungi ${p.name}">+</button></div><div class="product-meta"><small>${p.origin}</small><h3>${p.name}</h3><div><span>${p.weight}</span><b>${euro(p.price)}</b></div></div></article>`).join('')}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();showToast('Aggiunto al carrello');}
function changeQty(id,d){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=d;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save()}
function removeItem(id){cart=cart.filter(x=>x.id!==id);save()}
function totals(){const sub=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);return{sub,shipping:sub>=69?0:7.9,total:sub+(sub?sub>=69?0:7.9:0)}}
function save(){localStorage.setItem('radici-cart',JSON.stringify(cart));renderCart()}
function renderCart(){const count=cart.reduce((s,x)=>s+x.qty,0),t=totals();el('cartCount').textContent=count;el('cartEmpty').style.display=cart.length?'none':'block';el('cartFooter').style.display=cart.length?'block':'none';el('cartItems').innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-item"><img src="${p.img}" alt=""><div><h4>${p.name}</h4><small>${p.weight} · ${euro(p.price)}</small><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove" onclick="removeItem(${p.id})">Rimuovi</button></div>`}).join('');el('subtotal').textContent=euro(t.sub)}
function openCart(){el('cart').classList.add('open');el('overlay').classList.add('open');el('cart').setAttribute('aria-hidden','false')}
function closeCart(){el('cart').classList.remove('open');el('overlay').classList.remove('open');el('cart').setAttribute('aria-hidden','true')}
function openCheckout(){closeCart();const t=totals();el('summaryItems').innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="summary-product"><img src="${p.img}" alt=""><span>${p.name}<br><small>Qtà ${x.qty}</small></span><b>${euro(p.price*x.qty)}</b></div>`}).join('');el('summarySubtotal').textContent=euro(t.sub);el('shipping').textContent=t.shipping?euro(t.shipping):'Gratuita';el('summaryTotal').textContent=el('payTotal').textContent=euro(t.total);el('freeShipping').textContent=t.shipping?`Aggiungi ${euro(69-t.sub)} per la spedizione gratuita.`:'Hai ottenuto la spedizione gratuita.';el('checkout').classList.add('open');document.body.style.overflow='hidden'}
function showToast(msg){el('toast').textContent=msg;el('toast').classList.add('show');setTimeout(()=>el('toast').classList.remove('show'),1800)}
document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>{document.querySelector('#filters .active').classList.remove('active');b.classList.add('active');renderProducts(b.dataset.filter)});
el('backToCart').textContent='← Torna al carrello';el('cartButton').onclick=openCart;el('closeCart').onclick=el('overlay').onclick=closeCart;el('checkoutButton').onclick=openCheckout;el('backToCart').onclick=()=>{el('checkout').classList.remove('open');document.body.style.overflow='';openCart()};
el('checkoutForm').onsubmit=e=>{e.preventDefault();const btn=el('payButton');btn.textContent='Elaborazione sicura…';btn.disabled=true;setTimeout(()=>{el('customerName').textContent=new FormData(e.target).get('name');el('success').classList.add('open');cart=[];save();btn.disabled=false;btn.innerHTML='Paga · Simulazione'},1400)};
el('continueShopping').onclick=()=>{el('success').classList.remove('open');el('checkout').classList.remove('open');document.body.style.overflow='';window.scrollTo({top:document.querySelector('#prodotti').offsetTop,behavior:'smooth'})};
el('newsletter').onsubmit=e=>{e.preventDefault();e.target.reset();showToast('Benvenuto tra le nostre valli!')};renderProducts();renderCart();
