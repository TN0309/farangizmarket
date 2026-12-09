// 20 ta mahsulotdan iborat kengaytirilgan katalog
const products = [
  { id: 1, name: "iPhone 16 Pro Max 256GB Titanium", category: "smartfon", badge: "HIT", price: 17200000, oldPrice: 18500000, rating: 4.9, reviews: 128, specs: "6.9\" Super Retina XDR, A18 Pro chip, 48MP Pro kamera, 1 yil rasmiy kafolat.", image: "https://unsplash.com" },
  { id: 2, name: "MacBook Air M3 13.6\" 16/512GB", category: "noutbuk", badge: "TOP", price: 15400000, oldPrice: 16800000, rating: 5.0, reviews: 94, specs: "Apple M3 protsessor, 18 soatgacha batareya, Liquid Retina displey, vazni 1.24 kg.", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Sony WH-1000XM5 Wireless ANC", category: "audio", badge: "", price: 4200000, oldPrice: 4800000, rating: 4.8, reviews: 215, specs: "Eng kuchli shovqinni bekor qilish (ANC), 30 soat avtonom ishlash, Hi-Res Audio.", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80" },
  { id: 4, name: "Samsung Galaxy S24 Ultra 12/512GB", category: "smartfon", badge: "HIT", price: 14900000, oldPrice: 16200000, rating: 4.9, reviews: 176, specs: "Snapdragon 8 Gen 3, S-Pen stilus, 200MP asosiy kamera, Galaxy AI funksiyalari.", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80" },
  { id: 5, name: "ASUS ROG Zephyrus G16 RTX 4070", category: "noutbuk", badge: "PRO", price: 21500000, oldPrice: 23000000, rating: 4.9, reviews: 63, specs: "Intel Core Ultra 9, NVIDIA RTX 4070 8GB, 240Hz OLED ekran, 32GB DDR5 RAM.", image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80" },
  { id: 6, name: "Apple Watch Ultra 2 Titanium", category: "audio", badge: "", price: 9600000, oldPrice: 10500000, rating: 4.9, reviews: 82, specs: "49mm titan korpus, 100m suvga chidamlilik, 36 soat batareya, ikki chastotali GPS.", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80" },
  { id: 7, name: "AirPods Pro 2 (USB-C MagSafe)", category: "audio", badge: "HIT", price: 2950000, oldPrice: 3400000, rating: 4.8, reviews: 310, specs: "H2 chip, adaptiv shaffoflik rejimi, chang va namlikdan IP54 himoya.", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80" },
  { id: 8, name: "Xiaomi 14 Ultra Leica Edition", category: "smartfon", badge: "", price: 12800000, oldPrice: 13900000, rating: 4.7, reviews: 54, specs: "Leica Summilux 4 ta 50MP kamera, 90W tezkor quvvatlash, 120Hz AMOLED ekran.", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" },
  { id: 9, name: "Lenovo Legion Slim 5 Ryzen 7", category: "noutbuk", badge: "", price: 14200000, oldPrice: 15500000, rating: 4.7, reviews: 49, specs: "AMD Ryzen 7 7840HS, RTX 4060, 16\" WQXGA 165Hz displey, 1TB NVMe SSD.", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80" },
  { id: 10, name: "Yandex Stansiya Max (Alisa bilan)", category: "uy", badge: "", price: 3650000, oldPrice: 4100000, rating: 4.8, reviews: 142, specs: "65 Vt kuchli 3D ovoz, Zigbee aqlli uy boshqaruvi, 4K HDR video chiqish.", image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=600&q=80" },
  { id: 11, name: "Roborock S8 Pro Ultra Changyutgich", category: "uy", badge: "TOP", price: 11900000, oldPrice: 13200000, rating: 4.9, reviews: 71, specs: "6000Pa so'rish kuchi, o'zini-o'zi tozalovchi stansiya, LiDAR 3D navigatsiya.", image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80" },
  { id: 12, name: "Dyson Supersonic HD07 Fen", category: "uy", badge: "HIT", price: 5400000, oldPrice: 6100000, rating: 5.0, reviews: 198, specs: "Sochlarni haddan tashqari qizib ketishdan himoya qiladi, 5 ta magnitli nasadka.", image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=600&q=80" },
  { id: 13, name: "Sony PlayStation 5 Slim 1TB", category: "gaming", badge: "HIT", price: 6850000, oldPrice: 7500000, rating: 5.0, reviews: 245, specs: "4K 120Hz o'yinlar, ultra-tezkor 1TB SSD, DualSense haptik geympad to'plamda.", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80" },
  { id: 14, name: "Samsung Odyssey G7 32\" 240Hz Monitor", category: "gaming", badge: "", price: 7400000, oldPrice: 8200000, rating: 4.8, reviews: 67, specs: "1000R egri QLED ekran, 1ms javob vaqti, G-Sync va FreeSync Premium Pro.", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80" },
  { id: 15, name: "Logitech G Pro X Superlight 2", category: "gaming", badge: "", price: 1950000, oldPrice: 2250000, rating: 4.9, reviews: 153, specs: "Atigi 60 gramm vazn, HERO 2 32K DPI sensor, 95 soatgacha batareya quvvati.", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80" },
  { id: 16, name: "HyperX Alloy Origins Mexanik Klaviatura", category: "gaming", badge: "", price: 1350000, oldPrice: 1600000, rating: 4.8, reviews: 112, specs: "Alyuminiy korpus, HyperX Red chiziqli svitchlar, yorqin RGB yoritish.", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=600&q=80" },
  { id: 17, name: "iPad Pro 13\" M4 256GB Space Black", category: "noutbuk", badge: "YANGI", price: 16500000, oldPrice: 17900000, rating: 5.0, reviews: 41, specs: "Ultra Retina XDR Tandem OLED displey, Apple M4 chip, atigi 5.1mm qalinlik.", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80" },
  { id: 18, name: "Google Pixel 9 Pro XL 16/256GB", category: "smartfon", badge: "", price: 13900000, oldPrice: 15000000, rating: 4.8, reviews: 38, specs: "Google Tensor G4, Gemini AI o'rnatilgan, 50MP uchlik kamera tizimi.", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80" },
  { id: 19, name: "JBL Charge 5 Portativ Kalonka", category: "audio", badge: "", price: 1890000, oldPrice: 2200000, rating: 4.9, reviews: 289, specs: "IP67 suv va changdan himoya, 20 soat musiqa, Powerbank funksiyasi.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80" },
  { id: 20, name: "DeLonghi Magnifica S Qahva Mashinasi", category: "uy", badge: "TOP", price: 6200000, oldPrice: 7000000, rating: 4.9, reviews: 88, specs: "Yangi maydalangan donlardan espresso va kapuchino tayyorlash, 15 bar bosim.", image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80" }
];

/* ===== FarangizMarket — asosiy mantiq ===== */
const $ = id => document.getElementById(id);
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
const byId = id => products.find(p => p.id === id);
const stars = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
const pct = p => Math.max(0, Math.round((1 - p.price / p.oldPrice) * 100));
const PROMOS = { FARANGIZ10: 10, YANGI5: 5 };
const FREE_SHIP = 5000000;

let cart = LS("farangizCart", []), wish = LS("farangizWish", []), recent = LS("farangizRecent", []), orders = LS("farangizOrders", []);
let cat = "all", sort = "default", q = "", disc = LS("farangizDisc", 0), discCode = LS("farangizCode", "");
const MAXP = Math.ceil(Math.max(...products.map(p => p.price)) / 500000) * 500000;
let maxP = MAXP;

/* Mavzu */
if (localStorage.getItem("farangizTheme") === "dark" || (!localStorage.getItem("farangizTheme") && matchMedia("(prefers-color-scheme: dark)").matches)) document.body.classList.add("dark");
const syncTheme = () => $("themeToggleBtn").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
$("themeToggleBtn").onclick = () => { document.body.classList.toggle("dark"); localStorage.setItem("farangizTheme", document.body.classList.contains("dark") ? "dark" : "light"); syncTheme(); };
syncTheme();

/* Kun oxirigacha taymer */
setInterval(() => {
  const n = new Date(), e = new Date(n); e.setHours(23, 59, 59, 999);
  const s = Math.max(0, Math.floor((e - n) / 1000)), t = x => String(x).padStart(2, "0");
  $("flashTimer").textContent = `${t(Math.floor(s / 3600))}:${t(Math.floor(s % 3600 / 60))}:${t(s % 60)}`;
}, 1000);

/* Mahsulotlar */
function list() {
  let l = products.filter(p => (cat === "all" || p.category === cat) && p.price <= maxP &&
    (p.name + " " + p.specs).toLowerCase().includes(q.toLowerCase()));
  const f = { "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, discount: (a, b) => pct(b) - pct(a) }[sort];
  return f ? l.sort(f) : l;
}
function card(p, mini) {
  const w = wish.includes(p.id), inCart = cart.some(c => c.id === p.id);
  return `<article class="card ${mini ? "mini" : ""}">
    <div class="img" onclick="quickView(${p.id})"><img src="${p.image}" alt="${p.name}" loading="lazy">
      ${p.badge ? `<span class="tag">${p.badge}</span>` : ""}${pct(p) ? `<span class="off">-${pct(p)}%</span>` : ""}
      <button class="heart ${w ? "on" : ""}" onclick="event.stopPropagation();toggleWish(${p.id})">${w ? "❤️" : "🤍"}</button></div>
    <div class="info"><h3 onclick="quickView(${p.id})">${p.name}</h3>
      <div class="rate"><span>${stars(p.rating)}</span> ${p.rating} <small>(${p.reviews})</small></div>
      <div class="price"><b>${fmt(p.price)}</b><s>${fmt(p.oldPrice)}</s></div>
      <button class="add ${inCart ? "in" : ""}" onclick="addToCart(${p.id})">${inCart ? "✓ Savatda · yana qo‘shish" : "🛒 Savatga"}</button></div></article>`;
}
function renderProducts() {
  const l = list();
  $("resultInfo").textContent = `${l.length} ta mahsulot topildi`;
  $("productsGrid").innerHTML = l.length ? l.map(p => card(p)).join("") : `<p class="empty">😕 Hech narsa topilmadi. Filtrlarni o‘zgartirib ko‘ring.</p>`;
  document.querySelectorAll(".filter-btn").forEach(b => {
    const c = b.dataset.category, n = c === "all" ? products.length : products.filter(p => p.category === c).length;
    b.dataset.n = n;
  });
}
function quickView(id) {
  const p = byId(id); addRecent(id);
  $("quickViewContent").innerHTML = `<button class="close-btn x-abs" onclick="closeAll()">✕</button>
    <div class="qv"><img src="${p.image}" alt="${p.name}"><div>
      <span class="chip">${p.category}</span><h2>${p.name}</h2>
      <div class="rate"><span>${stars(p.rating)}</span> ${p.rating} <small>(${p.reviews} sharh)</small></div>
      <p class="muted">${p.specs}</p>
      <div class="price big"><b>${fmt(p.price)}</b><s>${fmt(p.oldPrice)}</s><em>-${pct(p)}%</em></div>
      <p class="muted">📅 12 oyga: <b>${fmt(p.price / 12)}</b>/oy</p>
      <div class="qv-btns"><button class="checkout-btn" onclick="addToCart(${p.id});closeAll();openDrawer('cartDrawer')">🛒 Savatga qo‘shish</button>
      <button class="btn-ghost" onclick="toggleWish(${p.id});quickView(${p.id})">${wish.includes(p.id) ? "❤️ Sevimlida" : "🤍 Sevimliga"}</button></div></div></div>`;
  openModal("quickViewModal");
}
function addRecent(id) { recent = [id, ...recent.filter(x => x !== id)].slice(0, 4); save("farangizRecent", recent); renderRecent(); }
function clearRecent() { recent = []; save("farangizRecent", recent); renderRecent(); }
function renderRecent() {
  $("recentSection").hidden = !recent.length;
  $("recentGrid").innerHTML = recent.map(id => card(byId(id), true)).join("");
}

/* Sevimlilar */
function toggleWish(id) {
  wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
  save("farangizWish", wish); toast(wish.includes(id) ? "❤️ Sevimlilarga qo‘shildi" : "Sevimlilardan olib tashlandi"); sync();
}
function renderWish() {
  $("wishItems").innerHTML = wish.length ? wish.map(id => { const p = byId(id); return `<div class="line"><img src="${p.image}" alt="${p.name}">
    <div><b>${p.name}</b><div class="muted">${fmt(p.price)}</div><button class="mini-btn" onclick="addToCart(${p.id})">+ Savatga</button></div>
    <button class="x" onclick="toggleWish(${p.id})">✕</button></div>`; }).join("") : `<p class="empty">❤️ Sevimlilar ro‘yxati bo‘sh</p>`;
}

/* Savat */
function addToCart(id) {
  const c = cart.find(x => x.id === id); c ? c.qty++ : cart.push({ id, qty: 1 });
  toast("🛒 Savatga qo‘shildi"); sync();
}
function qty(id, d) { const c = cart.find(x => x.id === id); c.qty += d; if (c.qty < 1) return rm(id); sync(); }
function rm(id) { cart = cart.filter(x => x.id !== id); sync(); }
function totals() {
  const it = cart.map(c => ({ ...byId(c.id), qty: c.qty }));
  const sub = it.reduce((s, i) => s + i.price * i.qty, 0), old = it.reduce((s, i) => s + i.oldPrice * i.qty, 0);
  const d = Math.round(sub * disc / 100); return { it, sub, d, total: sub - d, saved: old - sub + d };
}
function renderCart() {
  const { it, sub, d, total, saved } = totals();
  $("cartItems").innerHTML = it.length ? it.map(i => `<div class="line"><img src="${i.image}" alt="${i.name}"><div><b>${i.name}</b>
    <div class="muted">${fmt(i.price)}</div><div class="qty"><button onclick="qty(${i.id},-1)">−</button><span>${i.qty}</span><button onclick="qty(${i.id},1)">+</button></div></div>
    <button class="x" onclick="rm(${i.id})">✕</button></div>`).join("") : `<p class="empty">🛒 Savatingiz bo‘sh</p>`;
  const left = FREE_SHIP - total;
  $("shipBar").innerHTML = !it.length ? "" : left > 0 ? `🚚 Bepul yetkazishgacha yana <b>${fmt(left)}</b><i><u style="width:${Math.min(100, total / FREE_SHIP * 100)}%"></u></i>` : `🎉 Yetkazib berish <b>bepul!</b><i><u style="width:100%"></u></i>`;
  $("subtotalPrice").textContent = fmt(sub); $("cartTotal").textContent = fmt(total); $("modalTotal").textContent = fmt(total);
  $("discountRow").hidden = !d; $("discountLabel").textContent = `Promokod ${discCode} (-${disc}%):`; $("discountAmount").textContent = "-" + fmt(d);
  $("savings").hidden = saved <= 0; $("savings").innerHTML = `🎉 Siz <b>${fmt(saved)}</b> tejayapsiz!`;
  $("openCheckoutBtn").disabled = !it.length;
}
$("applyPromoBtn").onclick = () => {
  const code = $("promoInput").value.trim().toUpperCase(), s = $("promoStatus");
  disc = PROMOS[code] || 0; discCode = disc ? code : ""; save("farangizDisc", disc); save("farangizCode", discCode);
  s.className = "promo-status " + (disc ? "ok" : "bad"); s.textContent = disc ? `✅ ${code} faollashtirildi (-${disc}%)` : "❌ Noto‘g‘ri promokod";
  renderCart();
};
function copyPromo() { navigator.clipboard?.writeText("FARANGIZ10"); toast("🎁 FARANGIZ10 nusxalandi!"); }

/* Buyurtma */
$("openCheckoutBtn").onclick = () => { closeAll(); openModal("checkoutModal"); };
$("orderForm").onsubmit = e => {
  e.preventDefault();
  const name = $("customerName").value.trim(), phone = $("customerPhone").value.replace(/[\s()-]/g, ""), addr = $("customerAddress").value.trim();
  const err = name.length < 3 ? "Ism va familiyani to‘liq kiriting" : !/^\+?998\d{9}$/.test(phone) ? "Telefon +998XXXXXXXXX ko‘rinishida bo‘lsin" : addr.length < 5 ? "Manzilni aniqroq yozing" : "";
  $("formErr").textContent = err; if (err) return;
  const t = totals(), id = Math.floor(100000 + Math.random() * 900000);
  const o = { id, date: new Date().toLocaleString("uz-UZ"), name, phone, addr, pay: $("paymentMethod").value, total: t.total, items: t.it.map(i => `${i.name} × ${i.qty}`) };
  orders = [o, ...orders]; save("farangizOrders", orders);
  $("receiptContent").innerHTML = `<div class="ok-ring">✓</div><h3>Buyurtma qabul qilindi!</h3><p class="muted">Raqam: <b>#${id}</b> · ${o.date}</p>
    <div class="rec">${o.items.map(x => `<div>${x}</div>`).join("")}<hr><div><b>Mijoz:</b> ${name}</div><div><b>Manzil:</b> ${addr}</div><div><b>To‘lov:</b> ${o.pay}</div>
    <div class="total"><span>Jami</span><b>${fmt(o.total)}</b></div></div><button class="checkout-btn" onclick="window.print()">🖨 Chekni chop etish</button>
    <button class="btn-ghost" onclick="closeAll()">Yopish</button>`;
  cart = []; disc = 0; discCode = ""; save("farangizDisc", 0); $("promoInput").value = ""; $("promoStatus").textContent = "";
  e.target.reset(); closeAll(); openModal("receiptModal"); sync();
};
function renderOrders() {
  $("orderItems").innerHTML = orders.length ? orders.map(o => `<div class="order"><div><b>#${o.id}</b> <small>${o.date}</small></div>
    <div class="muted">${o.items.join(", ")}</div><b>${fmt(o.total)}</b></div>`).join("") : `<p class="empty">📦 Hozircha buyurtmalar yo‘q</p>`;
}

/* Oynalar */
const openDrawer = id => { closeAll(); $(id).classList.add("open"); $("overlay").classList.add("show"); };
const openModal = id => { $("overlay").classList.add("show"); $(id).classList.add("active"); };
function closeAll() { document.querySelectorAll(".drawer.open").forEach(x => x.classList.remove("open")); document.querySelectorAll(".modal.active").forEach(x => x.classList.remove("active")); $("overlay").classList.remove("show"); }
$("overlay").onclick = closeAll;
document.querySelectorAll(".modal").forEach(m => m.onclick = e => { if (e.target === m) closeAll(); });
$("openCartBtn").onclick = () => openDrawer("cartDrawer");
$("openWishlistBtn").onclick = () => openDrawer("wishDrawer");
$("openOrdersBtn").onclick = () => openDrawer("ordersDrawer");
addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); if (e.key === "/" && document.activeElement.tagName !== "INPUT") { e.preventDefault(); $("searchInput").focus(); } });

/* Filtr, qidiruv, narx */
$("filters").onclick = e => { const b = e.target.closest(".filter-btn"); if (!b) return; document.querySelectorAll(".filter-btn").forEach(x => x.classList.remove("active")); b.classList.add("active"); cat = b.dataset.category; renderProducts(); };
$("sortSelect").onchange = e => { sort = e.target.value; renderProducts(); };
let tm; $("searchInput").oninput = e => { clearTimeout(tm); tm = setTimeout(() => { q = e.target.value; renderProducts(); }, 150); };
const pr = $("priceRange"); pr.min = 1000000; pr.max = MAXP; pr.value = MAXP; $("priceVal").textContent = fmt(MAXP);
pr.oninput = () => { maxP = +pr.value; $("priceVal").textContent = fmt(maxP); renderProducts(); };

/* Vitrina: eng katta chegirmali mahsulot */
const deal = [...products].sort((a, b) => pct(b) - pct(a))[0];
$("showcase").innerHTML = `<span class="hero-badge">🔥 KUN TAKLIFI</span><img src="${deal.image}" alt="${deal.name}"><h3>${deal.name}</h3>
  <div class="price"><b>${fmt(deal.price)}</b><s>${fmt(deal.oldPrice)}</s></div><button class="btn-primary" onclick="addToCart(${deal.id})">🛒 Savatga</button>`;

/* Jonli xarid va toast */
const buyers = ["Sardor (Toshkent)", "Madina (Samarqand)", "Jasur (Buxoro)", "Nilufar (Farg‘ona)", "Azizbek (Andijon)"];
setInterval(() => {
  const p = products[Math.floor(Math.random() * products.length)], el = $("livePurchase");
  el.innerHTML = `🛍️ <div><b>${buyers[Math.floor(Math.random() * buyers.length)]}</b><br><small>hozirgina ${p.name.split(" ").slice(0, 3).join(" ")} xarid qildi</small></div>`;
  el.classList.add("show"); setTimeout(() => el.classList.remove("show"), 4500);
}, 20000);
let tt; function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }
addEventListener("scroll", () => $("toTop").classList.toggle("show", scrollY > 600));
$("toTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

/* Sinxronlash */
function sync() {
  save("farangizCart", cart);
  $("cartCount").textContent = cart.reduce((s, c) => s + c.qty, 0); $("wishCount").textContent = wish.length; $("orderCount").textContent = orders.length;
  renderProducts(); renderRecent(); renderWish(); renderCart(); renderOrders();
}
if (disc) { $("promoStatus").className = "promo-status ok"; $("promoStatus").textContent = `✅ ${discCode} faol (-${disc}%)`; }
sync();

/* Rasm ochilmasa zaxira karta */
function fallbackSVG(t = "Gadget") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs><rect width="600" height="450" fill="url(#g)"/><text x="300" y="205" font-size="56" text-anchor="middle">📦</text><text x="300" y="285" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle" fill="#fff">${t.slice(0, 24).replace(/[<&]/g, "")}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}
document.addEventListener("error", e => { const t = e.target; if (t.tagName === "IMG" && !t.dataset.fb) { t.dataset.fb = 1; t.src = fallbackSVG(t.alt); } }, true);
