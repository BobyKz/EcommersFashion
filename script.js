// ===================== DATA =====================
const products = [
  { id: 1, name: "Oversize Stussy Tee", category: "Kaos",   price: 89000,  old: 120000, image: "assets/Oversize Stussy Tee.jpg",    tag: "Best Seller", sold: 2 },
  { id: 2, name: "Hoodie Essential",    category: "Hoodie", price: 189000, old: 250000, image: "assets/hoodie-gray.jpg",  tag: "Best Seller", sold: 2 },
  { id: 3, name: "T-Shirt Premium",     category: "Kaos",   price: 75000,  old: 100000, image: "assets/Oversize Stussy Tee.jpg",  tag: "Promo",       sold: 2 },
  { id: 4, name: "Kemeja Oversize",     category: "Kemeja", price: 149000, old: 200000, image: "assets/shirt-cream.jpg",  tag: "",            sold: 2 },
  { id: 5, name: "Basic White Tee",     category: "Kaos",   price: 79000,  old: 99000,  image: "assets/Basic White Tee.jpg", tag: "New",         sold: 2 },
  { id: 6, name: "Zip Hoodie",          category: "Hoodie", price: 199000, old: 240000, image: "assets/hoodie-gray.jpg",  tag: "",            sold: 2 },
  { id: 7, name: "Casual Linen Shirt",  category: "Kemeja", price: 159000, old: 199000, image: "assets/shirt-cream.jpg",  tag: "New",         sold: 2 },
  { id: 8, name: "Streetwear Jacket",   category: "Jaket",  price: 229000, old: 279000, image: "assets/Streetwear Jacket.jpg", tag: "Limited",     sold: 2 },
];

const buyerNames = [
  "Rizky Pratama", "Siti Nurhaliza", "Andi Saputra", "Dewi Anggraini", "Budi Santoso",
  "Nadia Putri", "Fajar Ramadhan", "Aulia Rahma", "Dimas Setiawan", "Citra Lestari",
  "Ilham Maulana", "Putri Amelia", "Yoga Pratama", "Maya Safitri", "Rian Kurniawan",
];

const sampleOrders = [
  ["Hoodie Essential", 189000, "DANA"],
  ["Oversize Stussy Tee", 89000, "QRIS"],
  ["Kemeja Oversize", 149000, "Transfer BCA"],
  ["T-Shirt Premium", 75000, "DANA"],
  ["Hoodie Essential", 189000, "Transfer BRI"],
  ["Basic White Tee", 79000, "QRIS"],
  ["Casual Linen Shirt", 159000, "Transfer BNI"],
  ["Oversize Stussy Tee", 89000, "DANA"],
  ["Streetwear Jacket", 229000, "QRIS"],
  ["T-Shirt Premium", 75000, "Transfer Mandiri"],
  ["Zip Hoodie", 199000, "QRIS"],
  ["Kemeja Oversize", 149000, "DANA"],
  ["Oversize Stussy Tee", 89000, "Transfer BSI"],
  ["Hoodie Essential", 189000, "QRIS"],
  ["Casual Linen Shirt", 159000, "DANA"],
];

const WHATSAPP_NUMBER = "6283832498175";
const CART_KEY = "fashion_cart_v2";
const ORDERS_KEY = "fashion_orders_v2";

// ===================== HELPER =====================
const $ = (id) => document.getElementById(id);

const money = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(number);

const safe = (text) =>
  String(text).replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
  );

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

// ===================== STATE =====================
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
// Samakan foto di keranjang lama dengan nama file terbaru
cart = cart.map((item) => ({ ...item, image: products.find((p) => p.id === item.id).image }));
let orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "null");

if (!orders) {
  orders = buyerNames.map((name, i) => {
    const [product, total, payment] = sampleOrders[i];
    return { name, product, total, payment, status: "Berhasil", date: `${i + 1} Des 2026` };
  });
  saveOrders();
}

function saveOrders() {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

const cartTotal = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);

// ===================== RENDER =====================
function productCard(p) {
  return `
    <article class="product">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <span class="price">${money(p.price)}</span>
        <span class="old-price">${money(p.old)}</span>
        <div class="rating"><span>★</span> 5.0　| Terjual ${p.sold}</div>
        <button class="add" data-add="${p.id}">＋　Keranjang</button>
      </div>
    </article>`;
}

function renderProducts(category = "Semua", query = "") {
  const filtered = products.filter(
    (p) =>
      (category === "Semua" || p.category === category) &&
      p.name.toLowerCase().includes(query.toLowerCase())
  );

  $("productGrid").innerHTML =
    filtered.map(productCard).join("") || '<p class="muted">Produk tidak ditemukan.</p>';
}

function renderRecent() {
  $("recentList").innerHTML = orders
    .slice(-5)
    .reverse()
    .map((o) => `
      <div class="recent-row">
        <div class="avatar">👤</div>
        <p><b>${safe(o.name)}</b>Membeli ${safe(o.product)}<small>${safe(o.date)}</small></p>
        <span>🛍️</span>
      </div>`)
    .join("");
}

function renderOrders() {
  $("ordersTable").innerHTML = orders
    .slice()
    .reverse()
    .map((o) => `
      <tr>
        <td><b>${safe(o.name)}</b></td>
        <td>${safe(o.product)}</td>
        <td>${safe(o.payment)}</td>
        <td><b>${money(o.total)}</b></td>
        <td><span class="status">${safe(o.status)}</span></td>
      </tr>`)
    .join("");

  $("buyerCount").textContent = `${orders.length} Orang`;
  $("salesCount").textContent = `${orders.length} Transaksi`;
  $("aboutSales").textContent = `${orders.length}+`;
}

function previewItem(item) {
  return `
    <div class="preview-item">
      <img src="${item.image}" alt="">
      <p><b>${item.name}</b>Ukuran: L | Warna: sesuai foto<br>${money(item.price)} × ${item.qty}</p>
      <button data-remove="${item.id}">×</button>
    </div>`;
}

function drawerItem(item) {
  return `
    <div class="drawer-item">
      <img src="${item.image}" alt="">
      <p>
        <b>${item.name}</b><br>
        ${money(item.price)}<br>
        <span class="qty">
          <button data-qty="${item.id}" data-step="-1">−</button>
          ${item.qty}
          <button data-qty="${item.id}" data-step="1">+</button>
        </span>
      </p>
      <button data-remove="${item.id}">Hapus</button>
    </div>`;
}

function renderCart() {
  $("cartCount").textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  $("previewTotal").textContent = money(cartTotal());
  $("drawerTotal").textContent = money(cartTotal());
  $("cartPreview").innerHTML = cart.length
    ? cart.map(previewItem).join("")
    : '<p class="muted">Belum ada produk di keranjang.</p>';
  $("drawerItems").innerHTML = cart.length
    ? cart.map(drawerItem).join("")
    : '<p class="muted">Keranjang masih kosong.</p>';
}

// ===================== KATALOG =====================
const activeCategory = () => document.querySelector(".category.active").dataset.category;

function setActiveCategory(button) {
  document.querySelectorAll(".category").forEach((b) => b.classList.remove("active"));
  button.classList.add("active");
}

document.querySelector(".categories").addEventListener("click", (e) => {
  const button = e.target.closest("[data-category]");
  if (!button) return;
  setActiveCategory(button);
  renderProducts(button.dataset.category, $("searchInput").value);
});

$("searchBtn").onclick = () => renderProducts(activeCategory(), $("searchInput").value);

$("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") $("searchBtn").click();
});

$("showAll").onclick = () => {
  setActiveCategory(document.querySelector('[data-category="Semua"]'));
  renderProducts();
};

// ===================== KERANJANG =====================
function openCart() {
  $("cartDrawer").classList.add("open");
  $("backdrop").classList.add("show");
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("backdrop").classList.remove("show");
}

$("openCart").onclick = openCart;
$("viewCart").onclick = openCart;
$("closeCart").onclick = closeCart;
$("backdrop").onclick = closeCart;

$("productGrid").addEventListener("click", (e) => {
  const button = e.target.closest("[data-add]");
  if (!button) return;

  const product = products.find((p) => p.id === Number(button.dataset.add));
  const item = cart.find((i) => i.id === product.id);

  if (item) item.qty++;
  else cart.push({ ...product, qty: 1 });

  saveCart();
  toast("Produk ditambahkan ke keranjang");
});

document.addEventListener("click", (e) => {
  const qtyButton = e.target.closest("[data-qty]");
  if (qtyButton) {
    const item = cart.find((i) => i.id === Number(qtyButton.dataset.qty));
    item.qty += Number(qtyButton.dataset.step);
    if (item.qty < 1) cart = cart.filter((i) => i.id !== item.id);
    saveCart();
  }

  const removeButton = e.target.closest("[data-remove]");
  if (removeButton) {
    cart = cart.filter((i) => i.id !== Number(removeButton.dataset.remove));
    saveCart();
  }
});

// ===================== CHECKOUT =====================
const checkoutDialog = $("checkoutDialog");
const successDialog = $("successDialog");

function checkout() {
  if (!cart.length) {
    toast("Keranjang masih kosong");
    return;
  }
  closeCart();
  checkoutDialog.showModal();
}

function showSuccess(order) {
  $("successName").textContent = order.name;
  $("successProduct").textContent = order.product;
  $("successPayment").textContent = order.payment.trim();
  $("successTotal").textContent = money(order.total);
  successDialog.showModal();
  toast("Pembayaran berhasil!");
}

$("checkoutButton").onclick = checkout;
$("checkoutFromPreview").onclick = checkout;
$("closeDialog").onclick = () => checkoutDialog.close();

$("closeSuccess").onclick = () => {
  successDialog.close();
  $("pesanan").scrollIntoView({ behavior: "smooth" });
};

$("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length) return;

  const form = e.currentTarget;
  const data = new FormData(form);
  const order = {
    name: data.get("name").trim(),
    product: cart.map((i) => `${i.name} x${i.qty}`).join(", "),
    total: cartTotal(),
    payment: data.get("payment"),
    status: "Berhasil",
    date: new Date().toLocaleDateString("id-ID"),
  };

  orders.push(order);
  saveOrders();
  cart = [];
  saveCart();
  renderRecent();
  renderOrders();
  checkoutDialog.close();
  form.reset();
  showSuccess(order);
});

// ===================== KONTAK =====================
$("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const form = e.currentTarget;
  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const message = data.get("message").trim();

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    $("contactError").textContent = "Mohon isi nama, email yang valid, dan pesan.";
    return;
  }
  $("contactError").textContent = "";

  const text = `Halo Fashion, saya ${name} (${email}).\n\n${message}`;
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener"
  );

  form.reset();
  toast("Terima kasih! Pesanmu siap dikirim via WhatsApp.");
});

// ===================== START =====================
renderProducts();
renderCart();
renderRecent();
renderOrders();
