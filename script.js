/* =========================================================
   NΞON — Futuristic Minimal Fashion
   script.js
   ========================================================= */

/* ─────────────────────────────────────────────────────────
   PRODUCT DATA
   ───────────────────────────────────────────────────────── */
const products = [
  // MEN
  {
    id: 1, name: "Void Oversized Tee", category: "men",
    price: 1299, oldPrice: null,
    badge: "new",
    desc: "Ultra-soft 350gsm heavyweight cotton. Dropped shoulders, boxy fit. A staple for the modern wardrobe.",
    img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 2, name: "Circuit Cargo Pants", category: "men",
    price: 3499, oldPrice: 4199,
    badge: "sale",
    desc: "Technical ripstop fabric with multiple utility pockets. Tapered fit, adjustable hem.",
    img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 3, name: "Noir Moto Jacket", category: "men",
    price: 7999, oldPrice: null,
    badge: "hot",
    desc: "Faux leather moto jacket with asymmetric zip. Quilted lining, concealed interior pockets.",
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    sizes: ["S","M","L","XL"]
  },
  {
    id: 4, name: "Flux Knit Hoodie", category: "men",
    price: 2799, oldPrice: null,
    badge: "new",
    desc: "French terry fleece, kangaroo pocket, ribbed cuffs. Relaxed fit for everyday comfort.",
    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    sizes: ["XS","S","M","L","XL","XXL"]
  },
  // WOMEN
  {
    id: 5, name: "Eclipse Maxi Dress", category: "women",
    price: 4299, oldPrice: null,
    badge: "new",
    desc: "Fluid satin-touch fabric with deep V-neck and adjustable straps. Floor-grazing silhouette.",
    img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
    sizes: ["XS","S","M","L"]
  },
  {
    id: 6, name: "Prism Blazer", category: "women",
    price: 5999, oldPrice: 7499,
    badge: "sale",
    desc: "Tailored single-button blazer in premium ponte fabric. Statement shoulders, clean lapel.",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4ece?w=600&q=80",
    sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 7, name: "Neon Crop Hoodie", category: "women",
    price: 1999, oldPrice: null,
    badge: "hot",
    desc: "Cropped French terry hoodie with oversized hood. Bold logo print at chest.",
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    sizes: ["XS","S","M","L"]
  },
  {
    id: 8, name: "Luna Slip Skirt", category: "women",
    price: 2299, oldPrice: null,
    badge: null,
    desc: "Bias-cut satin skirt with lace trim hem. Versatile length, hidden elastic waist.",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    sizes: ["XS","S","M","L","XL"]
  },
  // KIDS
  {
    id: 9, name: "Pixel Play Tee", category: "kids",
    price: 699, oldPrice: null,
    badge: "new",
    desc: "100% organic cotton with playful graphic print. Soft, breathable, machine-washable.",
    img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
    sizes: ["2Y","4Y","6Y","8Y","10Y","12Y"]
  },
  {
    id: 10, name: "Spark Jogger Set", category: "kids",
    price: 1499, oldPrice: 1799,
    badge: "sale",
    desc: "Matching hoodie and jogger in soft cotton blend. Elastic waist, ribbed cuffs.",
    img: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80",
    sizes: ["3Y","5Y","7Y","9Y","11Y"]
  },
  {
    id: 11, name: "Nova Denim Jacket", category: "kids",
    price: 2199, oldPrice: null,
    badge: "hot",
    desc: "Classic denim jacket with embroidered back patch. Snap buttons, chest pockets.",
    img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
    sizes: ["4Y","6Y","8Y","10Y","12Y"]
  },
  {
    id: 12, name: "Dream Dress", category: "kids",
    price: 1199, oldPrice: null,
    badge: "new",
    desc: "Tulle skirt overlay with glitter print bodice. Concealed zip back, fully lined.",
    img: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&q=80",
    sizes: ["2Y","4Y","6Y","8Y","10Y"]
  }
];

/* ─────────────────────────────────────────────────────────
   STATE
   ───────────────────────────────────────────────────────── */
let cart = [];
let activeFilter = "all";
let carouselIndex = 0;
const CAROUSEL_ITEMS_VISIBLE = () => window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;

/* ─────────────────────────────────────────────────────────
   LOADER
   ───────────────────────────────────────────────────────── */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
    initScrollReveal();
  }, 2000);
});

/* ─────────────────────────────────────────────────────────
   CUSTOM CURSOR
   ───────────────────────────────────────────────────────── */
const cursor = document.getElementById("cursor");
const trail  = document.getElementById("cursor-trail");
let tx = 0, ty = 0, cx = 0, cy = 0;

document.addEventListener("mousemove", e => {
  tx = e.clientX; ty = e.clientY;
  cursor.style.left = tx + "px";
  cursor.style.top  = ty + "px";
});
function animateTrail() {
  cx += (tx - cx) * 0.14;
  cy += (ty - cy) * 0.14;
  trail.style.left = cx + "px";
  trail.style.top  = cy + "px";
  requestAnimationFrame(animateTrail);
}
animateTrail();

/* ─────────────────────────────────────────────────────────
   NAVBAR — scroll effect
   ───────────────────────────────────────────────────────── */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

/* ─────────────────────────────────────────────────────────
   HAMBURGER / MOBILE NAV
   ───────────────────────────────────────────────────────── */
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobile-nav");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileNav.classList.toggle("open");
});
document.querySelectorAll(".mob-link").forEach(l => {
  l.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileNav.classList.remove("open");
  });
});

/* ─────────────────────────────────────────────────────────
   SEARCH BAR
   ───────────────────────────────────────────────────────── */
const searchToggle = document.getElementById("search-toggle");
const searchWrap   = document.getElementById("search-bar-wrap");
const searchInput  = document.getElementById("search-input");
const searchClose  = document.getElementById("search-close");

searchToggle.addEventListener("click", () => {
  searchWrap.classList.add("open");
  searchInput.focus();
});
searchClose.addEventListener("click", () => {
  searchWrap.classList.remove("open");
  searchInput.value = "";
  renderProducts("all");
});
searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase().trim();
  const cards = document.querySelectorAll(".product-card");
  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const cat  = card.dataset.category.toLowerCase();
    const matches = name.includes(q) || cat.includes(q);
    card.classList.toggle("hidden", !matches);
  });
});

/* ─────────────────────────────────────────────────────────
   DARK / LIGHT MODE
   ───────────────────────────────────────────────────────── */
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.dataset.theme === "dark";
  html.dataset.theme = isDark ? "light" : "dark";
  themeBtn.innerHTML = isDark
    ? '<i class="fa fa-sun"></i>'
    : '<i class="fa fa-moon"></i>';
});

/* ─────────────────────────────────────────────────────────
   CART PANEL
   ───────────────────────────────────────────────────────── */
const cartBtn     = document.getElementById("cart-btn");
const cartPanel   = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");
const cartClose   = document.getElementById("cart-close");

function openCart() { cartPanel.classList.add("open"); cartOverlay.classList.add("open"); }
function closeCart(){ cartPanel.classList.remove("open"); cartOverlay.classList.remove("open"); }

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

/* ─────────────────────────────────────────────────────────
   CART LOGIC
   ───────────────────────────────────────────────────────── */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  updateCartBadge();
  showToast(`${product.name} added to cart ✦`);
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  renderCart();
  updateCartBadge();
}

function changeQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { renderCart(); updateCartBadge(); }
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById("cart-badge");
  badge.textContent = total;
  badge.classList.toggle("visible", total > 0);
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalEl   = document.getElementById("cart-total-price");

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    totalEl.textContent = "₹0";
    return;
  }

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  totalEl.textContent = "₹" + total.toLocaleString("en-IN");

  container.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-cat">${item.category}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="cart-remove" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
      <span class="cart-item-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</span>
    </div>
  `).join("");
}

/* ─────────────────────────────────────────────────────────
   TOAST NOTIFICATION
   ───────────────────────────────────────────────────────── */
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ─────────────────────────────────────────────────────────
   PRODUCT CARD HTML
   ───────────────────────────────────────────────────────── */
function productCardHTML(p, delay = 0) {
  const badgeHTML = p.badge
    ? `<span class="product-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>` : "";
  const oldPriceHTML = p.oldPrice
    ? `<span class="old-price">₹${p.oldPrice.toLocaleString("en-IN")}</span>` : "";

  return `
    <div class="product-card fade-in" 
         data-id="${p.id}" 
         data-category="${p.category}"
         data-name="${p.name}"
         style="animation-delay:${delay}ms">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        ${badgeHTML}
        <div class="product-actions">
          <button class="product-action-btn" title="Quick View" onclick="openModal(${p.id})">
            <i class="fa fa-eye"></i>
          </button>
          <button class="product-action-btn" title="Wishlist">
            <i class="fa fa-heart"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <p class="product-name">${p.name}</p>
        <div class="product-footer">
          <span class="product-price">${oldPriceHTML}₹${p.price.toLocaleString("en-IN")}</span>
          <button class="add-cart-btn" title="Add to cart" onclick="handleAddToCart(this, ${p.id})">
            <i class="fa fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function handleAddToCart(btn, id) {
  btn.classList.add("adding");
  setTimeout(() => btn.classList.remove("adding"), 500);
  addToCart(id);
}

/* ─────────────────────────────────────────────────────────
   RENDER PRODUCT GRID
   ───────────────────────────────────────────────────────── */
function renderProducts(filter = "all") {
  activeFilter = filter;
  const grid = document.getElementById("product-grid");
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map((p, i) => productCardHTML(p, i * 60)).join("");
}

/* ─────────────────────────────────────────────────────────
   CATEGORY FILTER BUTTONS
   ───────────────────────────────────────────────────────── */
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
    // clear search
    searchInput.value = "";
  });
});

/* Category cards → filter */
document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      document.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.filter === filter);
      });
      renderProducts(filter);
    }, 400);
  });
});

/* ─────────────────────────────────────────────────────────
   QUICK VIEW MODAL
   ───────────────────────────────────────────────────────── */
function openModal(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;

  const oldPriceHTML = p.oldPrice
    ? `<span style="text-decoration:line-through;color:var(--text-muted);margin-right:8px;font-size:1rem">₹${p.oldPrice.toLocaleString("en-IN")}</span>` : "";
  const sizesHTML = p.sizes.map((s, i) =>
    `<button class="size-btn${i===0?' active':''}" onclick="this.parentNode.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${s}</button>`
  ).join("");

  document.getElementById("modal-body").innerHTML = `
    <img class="modal-img" src="${p.img}" alt="${p.name}" />
    <div class="modal-details">
      <p class="modal-cat">${p.category}</p>
      <h2 class="modal-name">${p.name}</h2>
      <p class="modal-price">${oldPriceHTML}₹${p.price.toLocaleString("en-IN")}</p>
      <p class="modal-desc">${p.desc}</p>
      <div class="modal-sizes">${sizesHTML}</div>
      <button class="btn btn-primary modal-add-btn" onclick="addToCart(${p.id});closeModal()">
        Add to Cart <i class="fa fa-bag-shopping"></i>
      </button>
    </div>
  `;
  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-overlay").addEventListener("click", e => {
  if (e.target === document.getElementById("modal-overlay")) closeModal();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ─────────────────────────────────────────────────────────
   NEW ARRIVALS CAROUSEL
   ───────────────────────────────────────────────────────── */
const newArrivals = products.filter(p => p.badge === "new" || p.badge === "hot");

function buildCarousel() {
  const track = document.getElementById("carousel-track");
  const dotsEl = document.getElementById("carousel-dots");
  const vis = CAROUSEL_ITEMS_VISIBLE();

  track.innerHTML = newArrivals.map(p => `
    <div class="carousel-slide" style="flex:0 0 calc(100% / ${vis});padding:0 10px;box-sizing:border-box;">
      ${productCardHTML(p, 0)}
    </div>
  `).join("");

  // Dots
  const pages = Math.ceil(newArrivals.length / vis);
  dotsEl.innerHTML = Array.from({ length: pages }, (_, i) =>
    `<span class="carousel-dot${i===0?' active':''}" onclick="goToSlide(${i})"></span>`
  ).join("");

  carouselIndex = 0;
  updateCarouselPosition();
}

function updateCarouselPosition() {
  const vis = CAROUSEL_ITEMS_VISIBLE();
  const slideW = 100 / vis;
  document.getElementById("carousel-track").style.transform =
    `translateX(-${carouselIndex * slideW}%)`;
  document.querySelectorAll(".carousel-dot").forEach((d, i) =>
    d.classList.toggle("active", i === carouselIndex));
}

function goToSlide(i) {
  carouselIndex = i;
  updateCarouselPosition();
}

document.getElementById("car-next").addEventListener("click", () => {
  const vis = CAROUSEL_ITEMS_VISIBLE();
  const pages = Math.ceil(newArrivals.length / vis);
  carouselIndex = (carouselIndex + 1) % pages;
  updateCarouselPosition();
});
document.getElementById("car-prev").addEventListener("click", () => {
  const vis = CAROUSEL_ITEMS_VISIBLE();
  const pages = Math.ceil(newArrivals.length / vis);
  carouselIndex = (carouselIndex - 1 + pages) % pages;
  updateCarouselPosition();
});

// Auto-slide
let carouselTimer = setInterval(() => {
  const vis = CAROUSEL_ITEMS_VISIBLE();
  const pages = Math.ceil(newArrivals.length / vis);
  carouselIndex = (carouselIndex + 1) % pages;
  updateCarouselPosition();
}, 4000);

window.addEventListener("resize", () => {
  buildCarousel();
});

/* ─────────────────────────────────────────────────────────
   PARTICLES CANVAS
   ───────────────────────────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx    = canvas.getContext("2d");
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const COLORS = ["rgba(0,240,255,", "rgba(255,59,255,", "rgba(255,230,0,"];
  const count  = Math.min(80, Math.floor(W * H / 14000));

  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.8 + 0.3,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    a: Math.random() * 0.6 + 0.1
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.a + ")";
      ctx.fill();

      p.x += p.dx; p.y += p.dy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });

    // Draw connection lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,240,255,${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
}

/* ─────────────────────────────────────────────────────────
   SCROLL REVEAL
   ───────────────────────────────────────────────────────── */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal-up");
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        // Stagger siblings
        const siblings = [...e.target.parentElement.querySelectorAll(".reveal-up:not(.visible)")];
        const idx = siblings.indexOf(e.target);
        setTimeout(() => e.target.classList.add("visible"), idx * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

/* ─────────────────────────────────────────────────────────
   GRADIENT BACKGROUND ANIMATION (subtle mesh shift)
   ───────────────────────────────────────────────────────── */
function animateBg() {
  let t = 0;
  function tick() {
    t += 0.003;
    const x1 = 50 + 15 * Math.sin(t);
    const y1 = -10 + 5 * Math.cos(t * 1.3);
    const x2 = 80 + 10 * Math.cos(t * 0.8);
    const y2 = 80 + 8  * Math.sin(t * 1.1);
    document.querySelector(".hero").style.backgroundImage = `
      radial-gradient(ellipse 80% 70% at ${x1}% ${y1}%, rgba(0,240,255,0.11) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at ${x2}% ${y2}%, rgba(255,59,255,0.07) 0%, transparent 60%),
      var(--bg)
    `;
    requestAnimationFrame(tick);
  }
  tick();
}

/* ─────────────────────────────────────────────────────────
   NEWSLETTER FORM
   ───────────────────────────────────────────────────────── */
document.querySelector(".newsletter-form .btn").addEventListener("click", () => {
  const input = document.querySelector(".newsletter-form input");
  if (input.value.includes("@")) {
    showToast("You're on the list! ✦");
    input.value = "";
  } else {
    showToast("Please enter a valid email.");
  }
});

/* ─────────────────────────────────────────────────────────
   INIT
   ───────────────────────────────────────────────────────── */
(function init() {
  renderProducts("all");
  buildCarousel();
  initParticles();
  animateBg();
})();
