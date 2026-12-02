// 20 ta mahsulotdan iborat kengaytirilgan katalog
const products = [
  { id: 1, name: "iPhone 16 Pro Max 256GB Titanium", category: "smartfon", badge: "HIT", price: 17200000, oldPrice: 18500000, rating: 4.9, reviews: 128, specs: "6.9\" Super Retina XDR, A18 Pro chip, 48MP Pro kamera, 1 yil rasmiy kafolat.", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80" },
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

// State
let cart = JSON.parse(localStorage.getItem("farangizCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("farangizWish")) || [];
let recentIds = JSON.parse(localStorage.getItem("farangizRecent")) || [];
let currentCategory = "all";
let currentSort = "default";
let searchQuery = "";
let discountPercent = 0;

const productsGrid = document.getElementById("productsGrid");
const overlay = document.getElementById("overlay");

function formatPrice(num) {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Dark Mode
if (localStorage.getItem("farangizTheme") === "dark") {
  document.body.classList.add("dark-mode");
  document.getElementById("themeToggleBtn").textContent = "☀️";
}

document.getElementById("themeToggleBtn").onclick = () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("farangizTheme", isDark ? "dark" : "light");
  document.getElementById("themeToggleBtn").textContent = isDark ? "☀️" : "🌙";
};

// Flash Sale Timer
let secondsLeft = 9919;
setInterval(() => {
  if (secondsLeft > 0) secondsLeft--;
  const h = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  document.getElementById("flashTimer").textContent = `${h}:${m}:${s}`;
}, 1000);

// Filtrlash va Saralash
function getFilteredProducts() {
  let list = products.filter(p => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (currentSort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (currentSort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (currentSort === "rating") list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  productsGrid.innerHTML = "";

  if (items.length === 0) {
    productsGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px;color:#64748b;">So'rovingiz bo'yicha mahsulot topilmadi.</p>`;
    return;
  }

  items.forEach(p => {
    const isWished = wishlist.includes(p.id);
    const discountBadge = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
    const monthly = Math.round(p.price / 12);

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="card-badges">
        <span class="discount-tag">-${discountBadge}%</span>
        ${p.badge ? `<span class="hot-tag">${p.badge}</span>` : ""}
      </div>
      <button class="wish-toggle" onclick="toggleWishlist(${p.id})">${isWished ? "❤️" : "🤍"}</button>
      <div class="img-wrapper" onclick="openQuickView(${p.id})">
        <img src="${p.image}" alt="${p.name}" class="product-img">
        <span class="quick-view-hint">👁 Tezkor ko'rish</span>
      </div>
      <div class="product-info">
        <div class="meta-row">
          <span>${p.category.toUpperCase()}</span>
          <span class="rating">★ ${p.rating} (${p.reviews})</span>
        </div>
        <h3 class="product-title">${p.name}</h3>
        <div class="installment-pill">${formatPrice(monthly)} / oyiga</div>
        <div class="price-block">
          <div class="old-price">${formatPrice(p.oldPrice)}</div>
          <div class="product-price">${formatPrice(p.price)}</div>
        </div>
        <button class="add-btn" onclick="addToCart(${p.id})">🛒 Savatga qo'shish</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// Quick View va Yaqinda ko'rilganlar
function openQuickView(id) {
  const p = products.find(item => item.id === id);
  addToRecent(id);

  document.getElementById("quickViewContent").innerHTML = `
    <div class="modal-header">
      <h3>Mahsulot haqida batafsil</h3>
      <button class="close-btn" onclick="closeAllModals()">✕</button>
    </div>
    <div class="qv-grid">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <span class="rating">★ ${p.rating} (${p.reviews} ta sharh)</span>
        <h2 style="margin: 8px 0 12px; font-size: 20px;">${p.name}</h2>
        <p style="color: var(--gray); font-size: 14px; line-height: 1.6; margin-bottom: 16px;">${p.specs}</p>
        <div class="old-price">${formatPrice(p.oldPrice)}</div>
        <div class="product-price" style="margin-bottom: 18px;">${formatPrice(p.price)}</div>
        <button class="checkout-btn" onclick="addToCart(${p.id}); closeAllModals();">🛒 Savatga qo'shish</button>
      </div>
    </div>
  `;
  document.getElementById("quickViewModal").classList.add("active");
}

function addToRecent(id) {
  recentIds = [id, ...recentIds.filter(item => item !== id)].slice(0, 5);
  localStorage.setItem("farangizRecent", JSON.stringify(recentIds));
  renderRecent();
}

function clearRecent() {
  recentIds = [];
  localStorage.removeItem("farangizRecent");
  renderRecent();
}

function renderRecent() {
  const section = document.getElementById("recentSection");
  const grid = document.getElementById("recentGrid");
  if (recentIds.length === 0) {
    section.style.display = "none";
    return;
  }
  section.style.display = "block";
  grid.innerHTML = "";
  recentIds.forEach(id => {
    const p = products.find(item => item.id === id);
    if (!p) return;
    const div = document.createElement("div");
    div.className = "recent-card";
    div.onclick = () => openQuickView(p.id);
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div>
        <div style="font-size:12px;font-weight:700;margin-bottom:3px;">${p.name}</div>
        <div style="font-size:12px;color:var(--primary);font-weight:700;">${formatPrice(p.price)}</div>
      </div>
    `;
    grid.appendChild(div);
  });
}

// Wishlist
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Sevimlilardan olib tashlandi");
  } else {
    wishlist.push(id);
    showToast("❤️ Sevimlilarga qo'shildi!");
  }
  localStorage.setItem("farangizWish", JSON.stringify(wishlist));
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  document.getElementById("wishCount").textContent = wishlist.length;
  const container = document.getElementById("wishItems");
  if (wishlist.length === 0) {
    container.innerHTML = `<p class="empty-msg">Sevimli mahsulotlar ro'yxati bo'sh</p>`;
    return;
  }
  container.innerHTML = "";
  wishlist.forEach(id => {
    const p = products.find(item => item.id === id);
    if (!p) return;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="cart-item-info">
        <div class="cart-item-title">${p.name}</div>
        <div class="cart-item-price">${formatPrice(p.price)}</div>
        <div class="qty-controls">
          <button class="qty-btn" style="width:auto;padding:0 10px;font-size:12px;" onclick="addToCart(${p.id})">+ Savatga</button>
          <button class="remove-btn" onclick="toggleWishlist(${p.id})">O'chirish</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

// Savat
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  saveAndRenderCart();
  showToast(`✅ "${product.name}" savatga qo'shildi!`);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveAndRenderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveAndRenderCart();
}

function saveAndRenderCart() {
  localStorage.setItem("farangizCart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const oldTotal = cart.reduce((sum, i) => sum + i.oldPrice * i.qty, 0);
  const discount = subtotal * (discountPercent / 100);
  const finalTotal = subtotal - discount;
  const totalSaved = (oldTotal - subtotal) + discount;

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("subtotalPrice").textContent = formatPrice(subtotal);
  document.getElementById("cartTotal").textContent = formatPrice(finalTotal);
  document.getElementById("modalTotal").textContent = formatPrice(finalTotal);
  document.getElementById("openCheckoutBtn").disabled = cart.length === 0;

  const savingsBanner = document.getElementById("savingsBanner");
  if (totalSaved > 0 && cart.length > 0) {
    savingsBanner.style.display = "block";
    document.getElementById("totalSaved").textContent = formatPrice(totalSaved);
  } else {
    savingsBanner.style.display = "none";
  }

  const discountRow = document.getElementById("discountRow");
  if (discountPercent > 0 && subtotal > 0) {
    discountRow.style.display = "flex";
    document.getElementById("discountAmount").textContent = "-" + formatPrice(discount);
  } else {
    discountRow.style.display = "none";
  }

  const container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-msg">Savatingiz hozircha bo'sh 🛒</p>`;
    return;
  }

  container.innerHTML = "";
  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">O'chirish</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

// Promokod
document.getElementById("applyPromoBtn").addEventListener("click", () => {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const status = document.getElementById("promoStatus");
  if (code === "FARANGIZ10") {
    discountPercent = 10;
    status.style.color = "#10b981";
    status.textContent = "✅ FARANGIZ10 promokodi faollashtirildi (-10%)!";
    renderCart();
  } else {
    discountPercent = 0;
    status.style.color = "#ef4444";
    status.textContent = "❌ Noto'g'ri promokod kiritildi.";
    renderCart();
  }
});

function copyPromo() {
  if (navigator.clipboard) navigator.clipboard.writeText("FARANGIZ10");
  showToast("🎁 FARANGIZ10 promokodi nusxalandi!");
}

// Filtr, Saralash, Qidiruv
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// Drawers & Modals
document.getElementById("openCartBtn").onclick = () => {
  document.getElementById("cartDrawer").classList.add("active");
  overlay.classList.add("active");
};

document.getElementById("openWishlistBtn").onclick = () => {
  document.getElementById("wishDrawer").classList.add("active");
  overlay.classList.add("active");
};

function closeAllDrawers() {
  document.getElementById("cartDrawer").classList.remove("active");
  document.getElementById("wishDrawer").classList.remove("active");
  overlay.classList.remove("active");
}
overlay.onclick = closeAllDrawers;

document.getElementById("openCheckoutBtn").onclick = () => {
  closeAllDrawers();
  document.getElementById("checkoutModal").classList.add("active");
};

function closeAllModals() {
  document.getElementById("checkoutModal").classList.remove("active");
  document.getElementById("quickViewModal").classList.remove("active");
  document.getElementById("receiptModal").classList.remove("active");
}

// Buyurtma va Chek
document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("customerName").value;
  const phone = document.getElementById("customerPhone").value;
  const payment = document.getElementById("paymentMethod").value;
  const address = document.getElementById("customerAddress").value;
  const total = document.getElementById("modalTotal").textContent;
  const orderId = Math.floor(100000 + Math.random() * 900000);

  document.getElementById("checkoutModal").classList.remove("active");
  document.getElementById("receiptContent").innerHTML = `
    <div class="receipt-check">✓</div>
    <h3>Buyurtmangiz qabul qilindi!</h3>
    <p style="color:var(--gray);font-size:14px;margin-top:4px;">Buyurtma raqami: <strong>#${orderId}</strong></p>
    <div class="receipt-details">
      <div><strong>Mijoz:</strong> ${name}</div>
      <div><strong>Telefon:</strong> ${phone}</div>
      <div><strong>To'lov turi:</strong> ${payment}</div>
      <div><strong>Manzil:</strong> ${address}</div>
      <div><strong>Jami to'lov:</strong> <span style="color:var(--primary);font-weight:700;">${total}</span></div>
    </div>
    <button class="checkout-btn" onclick="closeAllModals()">Yopish</button>
  `;
  document.getElementById("receiptModal").classList.add("active");

  cart = [];
  discountPercent = 0;
  document.getElementById("promoInput").value = "";
  document.getElementById("promoStatus").textContent = "";
  saveAndRenderCart();
  e.target.reset();
});

// Jonli xarid bildirishnomasi (Social Proof)
const fakeBuyers = [
  { name: "Sardor (Toshkent)", item: "iPhone 16 Pro Max" },
  { name: "Madina (Samarqand)", item: "Dyson Supersonic HD07" },
  { name: "Jasur (Buxoro)", item: "Sony PlayStation 5 Slim" },
  { name: "Nilufar (Farg'ona)", item: "MacBook Air M3" },
  { name: "Azizbek (Andijon)", item: "AirPods Pro 2" }
];

setInterval(() => {
  const popup = document.getElementById("livePurchase");
  const random = fakeBuyers[Math.floor(Math.random() * fakeBuyers.length)];
  popup.innerHTML = `🛍️ <div><strong>${random.name}</strong><br><span style="color:var(--gray);font-size:12px;">hozirgina ${random.item} xarid qildi</span></div>`;
  popup.classList.add("show");
  setTimeout(() => popup.classList.remove("show"), 4500);
}, 18000);

// Toast
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// Init
renderProducts();
renderCart();
renderWishlist();
renderRecent();

// =========================================
// RASMLAR OCHILMAY QOLGANDA AVTOMATIK ZAXIRA
// =========================================
function getFallbackSVG(title = "Tech Gadget") {
  const shortTitle = title.slice(0, 22);
  const svg = `
    <svg xmlns="http://w3.org" width="600" height="450" viewBox="0 0 600 450">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4f46e5"/>
          <stop offset="100%" stop-color="#7c3aed"/>
        </linearGradient>
      </defs>
      <rect width="600" height="450" fill="url(#g)"/>
      <circle cx="300" cy="185" r="55" fill="rgba(255,255,255,0.18)"/>
      <text x="300" y="200" font-size="44" text-anchor="middle" fill="#ffffff">📦</text>
      <text x="300" y="285" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle" fill="#ffffff">${shortTitle}</text>
      <text x="300" y="318" font-family="sans-serif" font-size="14" text-anchor="middle" fill="#e2e8f0">FarangizMarket Original</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Sahifadagi barcha rasmlarni kuzatib, xato bersa darhol SVG rasmga almashtiradi
document.addEventListener("error", function (e) {
  if (e.target.tagName && e.target.tagName.toLowerCase() === "img") {
    if (!e.target.dataset.fallbackApplied) {
      e.target.dataset.fallbackApplied = "true";
      e.target.src = getFallbackSVG(e.target.alt || "FarangizMarket");
    }
  }
}, true);
