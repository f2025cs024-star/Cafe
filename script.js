// ===== Section Configuration =====
const SECTIONS = {
  mccafe: {
    name: "McCafé",
    eyebrow: "McCafé® Signature",
    heroTitle: "Freshly brewed.<br/>Perfectly yours.",
    heroDesc: "Handcrafted espresso, chilled iced lattes, creamy frappés, and warm bakery treats prepared to order.",
    heroImg: "images/iced-latte.jpg",
    theme: "theme-mccafe",
    sub: "Handcrafted espresso, iced beverages, frappés, and bakery treats.",
    dealLabel: "Add 2-Coffee Deal",
    dealBadge: "Rs. 677",
    dealIds: [8, 2],
    dealPrices: [339, 338],
    dealMsg: "Added 2-Coffee Deal (Rs. 677) to your order",
    chips: [
      { id: "all", label: "All McCafé" },
      { id: "hot", label: "Hot Coffee" },
      { id: "iced", label: "Iced Drinks" },
      { id: "frappe", label: "Frappés" },
      { id: "bakery", label: "Bakery & Treats" },
      { id: "fav", label: "♥ Favourites" },
    ],
  },
  beef: {
    name: "Beef",
    eyebrow: "100% Halal Flame-Seared",
    heroTitle: "Iconic Beef.<br/>Unmatched flavour.",
    heroDesc: "Juicy 100% Halal beef patties seared to perfection, layered with melted cheddar and signature sauces on toasted sesame buns.",
    heroImg: "images/big-mac.jpg",
    theme: "theme-beef",
    sub: "Signature double-decker and classic 100% Halal beef burgers.",
    dealLabel: "Add Double Beef Combo",
    dealBadge: "Rs. 1,490",
    dealIds: [21, 22],
    dealPrices: [750, 740],
    dealMsg: "Added Double Beef Combo (Rs. 1,490) to your order",
    chips: [
      { id: "all", label: "All Beef" },
      { id: "signature", label: "Signature" },
      { id: "classic", label: "Classic" },
      { id: "fav", label: "♥ Favourites" },
    ],
  },
  wraps: {
    name: "Wraps",
    eyebrow: "Freshly Toasted Tortillas",
    heroTitle: "Bold Wraps.<br/>Made fresh daily.",
    heroDesc: "Warm toasted flour tortillas generously filled with crispy chicken, tender seared beef, crisp greens, and house sauces.",
    heroImg: "images/spicy-wrap.jpg",
    theme: "theme-wraps",
    sub: "Crispy, grilled, and seared beef wraps toasted to order.",
    dealLabel: "Add Wrap Duo Deal",
    dealBadge: "Rs. 1,190",
    dealIds: [27, 29],
    dealPrices: [595, 595],
    dealMsg: "Added Wrap Duo Deal (Rs. 1,190) to your order",
    chips: [
      { id: "all", label: "All Wraps" },
      { id: "chicken-wrap", label: "Chicken Wraps" },
      { id: "beef-wrap", label: "Beef Wraps" },
      { id: "fav", label: "♥ Favourites" },
    ],
  },
  all: {
    name: "All Menu",
    eyebrow: "Full Selection",
    heroTitle: "McCafé, Beef<br/>&amp; Signature Wraps.",
    heroDesc: "Browse our complete curated menu — from barista-crafted coffees to 100% Halal beef burgers and freshly toasted wraps.",
    heroImg: "images/quarter-pounder.jpg",
    theme: "theme-all",
    sub: "Complete selection across McCafé, Beef Burgers, and Signature Wraps.",
    dealLabel: "Add Meal + Coffee Combo",
    dealBadge: "Rs. 1,290",
    dealIds: [21, 8],
    dealPrices: [790, 500],
    dealMsg: "Added Big Mac + Caramel Iced Latte Combo (Rs. 1,290)",
    chips: [
      { id: "all", label: "Everything" },
      { id: "mccafe", label: "McCafé" },
      { id: "beef", label: "Beef" },
      { id: "wraps", label: "Wraps" },
      { id: "fav", label: "♥ Favourites" },
    ],
  },
};

// ===== Menu Products =====
const PRODUCTS = [
  // --- McCafé: Hot Coffee ---
  { id: 1,  name: "Americano",             section: "mccafe", cat: "hot",    catLabel: "Hot Coffee", price: 450, kcal: 10,  img: "americano.jpg",     tag: "",           desc: "Rich double-shot espresso topped with hot water for a smooth, bold finish." },
  { id: 2,  name: "Cappuccino",            section: "mccafe", cat: "hot",    catLabel: "Hot Coffee", price: 550, kcal: 120, img: "cappuccino.jpg",    tag: "Bestseller", desc: "Fresh espresso balanced with steamed milk and velvety micro-foam." },
  { id: 3,  name: "Hot Latte",             section: "mccafe", cat: "hot",    catLabel: "Hot Coffee", price: 560, kcal: 150, img: "hot-latte.jpg",     tag: "",           desc: "Double espresso blended with silky steamed milk." },
  { id: 4,  name: "Flat White",            section: "mccafe", cat: "hot",    catLabel: "Hot Coffee", price: 590, kcal: 110, img: "cappuccino.jpg",    tag: "",           desc: "Bold ristretto shots finished with thin micro-foamed milk." },
  { id: 5,  name: "Hot Mocha",             section: "mccafe", cat: "hot",    catLabel: "Hot Coffee", price: 620, kcal: 260, img: "hot-latte.jpg",     tag: "",           desc: "Espresso, steamed milk, and rich dark chocolate sauce." },
  { id: 6,  name: "Hot Chocolate",         section: "mccafe", cat: "hot",    catLabel: "Hot Coffee", price: 694, kcal: 310, img: "hot-chocolate.jpg", tag: "",           desc: "Velvety hot chocolate finished with whipped cream and cocoa." },

  // --- McCafé: Iced Drinks ---
  { id: 7,  name: "Iced Americano",        section: "mccafe", cat: "iced",   catLabel: "Iced Drink", price: 480, kcal: 10,  img: "iced-latte.jpg",    tag: "",           desc: "Freshly pulled espresso poured over crystal ice and chilled water." },
  { id: 8,  name: "Caramel Iced Latte",    section: "mccafe", cat: "iced",   catLabel: "Iced Drink", price: 650, kcal: 220, img: "iced-latte.jpg",    tag: "Bestseller", desc: "Chilled milk, rich espresso, and golden caramel syrup over ice." },
  { id: 9,  name: "Hazelnut Iced Latte",   section: "mccafe", cat: "iced",   catLabel: "Iced Drink", price: 650, kcal: 210, img: "iced-latte.jpg",    tag: "",           desc: "Roasted hazelnut syrup, espresso, and chilled milk over ice." },
  { id: 11, name: "Peach Iced Tea",        section: "mccafe", cat: "iced",   catLabel: "Iced Tea",   price: 420, kcal: 120, img: "iced-tea.jpg",      tag: "New",        desc: "Crisp brewed black tea infused with natural ripe peach flavour." },

  // --- McCafé: Frappés ---
  { id: 13, name: "Chocolate Frappé",      section: "mccafe", cat: "frappe", catLabel: "Frappé",     price: 720, kcal: 420, img: "frappe.jpg",        tag: "",           desc: "Blended dark chocolate, chilled milk, and ice topped with whipped cream." },
  { id: 15, name: "Oreo® Frappé",          section: "mccafe", cat: "frappe", catLabel: "Frappé",     price: 790, kcal: 480, img: "frappe.jpg",        tag: "New",        desc: "Creamy cookies-and-cream frappé blended with crunchy cookie pieces." },

  // --- McCafé: Bakery ---
  { id: 17, name: "Chocolate Chip Muffin", section: "mccafe", cat: "bakery", catLabel: "Bakery",     price: 548, kcal: 430, img: "muffin.jpg",        tag: "",           desc: "Soft golden bakery muffin loaded with rich chocolate chips." },
  { id: 19, name: "Butter Croissant",      section: "mccafe", cat: "bakery", catLabel: "Bakery",     price: 450, kcal: 300, img: "croissant.jpg",     tag: "",           desc: "Flaky, buttery French-style croissant baked fresh every morning." },
  { id: 20, name: "Chocolate Lava Cake",   section: "mccafe", cat: "bakery", catLabel: "Bakery",     price: 690, kcal: 380, img: "lava-cake.jpg",     tag: "Bestseller", desc: "Warm chocolate sponge cake with a molten dark chocolate centre." },

  // --- Beef Burgers ---
  { id: 21, name: "Big Mac®",              section: "beef",   cat: "signature", catLabel: "Signature Beef", price: 950,  kcal: 550, img: "big-mac.jpg",         tag: "Bestseller", desc: "Two 100% Halal seared beef patties, signature Big Mac® sauce, lettuce, cheddar cheese, pickles, and onions on a sesame bun." },
  { id: 22, name: "Quarter Pounder®",      section: "beef",   cat: "signature", catLabel: "Signature Beef", price: 1020, kcal: 540, img: "quarter-pounder.jpg", tag: "Bestseller", desc: "Quarter pound of juicy 100% Halal beef topped with two slices of melted cheddar, slivered onions, and tangy pickles." },
  { id: 23, name: "McRoyale™",             section: "beef",   cat: "signature", catLabel: "Signature Beef", price: 1090, kcal: 610, img: "quarter-pounder.jpg", tag: "New",        desc: "Thick flame-seared beef patty layered with melted cheese, fresh tomato, crisp lettuce, and creamy herb mayo." },
  { id: 24, name: "Double Cheeseburger",   section: "beef",   cat: "classic",   catLabel: "Classic Beef",   price: 760,  kcal: 450, img: "big-mac.jpg",         tag: "",           desc: "Two seasoned beef patties stacked with double cheddar cheese, pickles, onions, ketchup, and mustard." },
  { id: 25, name: "Classic Cheeseburger",  section: "beef",   cat: "classic",   catLabel: "Classic Beef",   price: 540,  kcal: 300, img: "quarter-pounder.jpg", tag: "",           desc: "Our timeless 100% Halal beef patty with melted cheddar cheese, pickles, onions, and tangy ketchup." },
  { id: 26, name: "Spicy Double Beef",     section: "beef",   cat: "signature", catLabel: "Signature Beef", price: 1180, kcal: 690, img: "big-mac.jpg",         tag: "Spicy",      desc: "Double seared beef patties with jalapeños, spicy smoky sauce, melted cheddar, and crispy onions." },

  // --- Wraps ---
  { id: 27, name: "Spicy McWrap®",         section: "wraps",  cat: "chicken-wrap", catLabel: "Chicken Wrap", price: 690, kcal: 460, img: "spicy-wrap.jpg", tag: "Spicy",      desc: "Crispy spiced chicken tender wrapped in a toasted flour tortilla with shredded lettuce, tomatoes, and fiery mayo." },
  { id: 28, name: "Grilled Chicken Wrap",  section: "wraps",  cat: "chicken-wrap", catLabel: "Chicken Wrap", price: 680, kcal: 390, img: "spicy-wrap.jpg", tag: "",           desc: "Tender flame-grilled chicken strips with crisp garden lettuce, fresh tomatoes, and creamy garlic dressing." },
  { id: 29, name: "Smoky BBQ Beef Wrap",   section: "wraps",  cat: "beef-wrap",    catLabel: "Beef Wrap",    price: 780, kcal: 510, img: "beef-wrap.jpg",  tag: "Bestseller", desc: "Juicy seared Halal beef strips, melted cheddar, crisp lettuce, and smoky BBQ sauce in a warm toasted tortilla." },
  { id: 30, name: "Chipotle Beef Wrap",    section: "wraps",  cat: "beef-wrap",    catLabel: "Beef Wrap",    price: 820, kcal: 530, img: "beef-wrap.jpg",  tag: "New",        desc: "Flame-seared beef, pepper-jack cheese, jalapeños, sautéed onions, and chipotle crema wrapped and toasted." },
];

// ===== Customizer Options by Product Type =====
const OPTION_SETS = {
  drink: {
    variantLabel: "Cup Size",
    variants: [
      { name: "Regular", price: 0 },
      { name: "Large", price: 100 },
    ],
    extraLabel: "Add-ons",
    extras: [
      { name: "Extra Espresso Shot", price: 80 },
      { name: "Whipped Cream", price: 60 },
      { name: "Caramel Drizzle", price: 50 },
    ],
  },
  bakery: {
    variantLabel: "Serving Preference",
    variants: [
      { name: "Fresh (Room Temp)", price: 0 },
      { name: "Warmed Fresh", price: 0 },
    ],
    extraLabel: "Extras",
    extras: [
      { name: "Warm Chocolate Drizzle", price: 60 },
    ],
  },
  beef: {
    variantLabel: "Meal Option",
    variants: [
      { name: "Burger Only", price: 0 },
      { name: "Medium Meal", price: 350 },
      { name: "Large Meal", price: 450 },
    ],
    extraLabel: "Customize Burger",
    extras: [
      { name: "Extra Beef Patty", price: 250 },
      { name: "Extra Cheddar Slice", price: 90 },
      { name: "Pickled Jalapeños", price: 70 },
    ],
  },
  wraps: {
    variantLabel: "Meal Option",
    variants: [
      { name: "Wrap Only", price: 0 },
      { name: "Medium Meal", price: 320 },
      { name: "Large Meal", price: 420 },
    ],
    extraLabel: "Customize Wrap",
    extras: [
      { name: "Extra Cheddar Cheese", price: 90 },
      { name: "Garlic Mayo Dip", price: 60 },
      { name: "Extra Grilled Protein", price: 180 },
    ],
  },
};

function getOptionSet(product) {
  if (product.section === "beef") return OPTION_SETS.beef;
  if (product.section === "wraps") return OPTION_SETS.wraps;
  if (product.cat === "bakery") return OPTION_SETS.bakery;
  return OPTION_SETS.drink;
}

const DELIVERY_FEE = 150;
const FREE_DELIVERY_AT = 1500;

// ===== State =====
let activeSection = "mccafe";
let activeChip = "all";
let searchTerm = "";
let sortBy = "default";
let cart = JSON.parse(localStorage.getItem("mcmenu_cart") || "[]");
let favs = JSON.parse(localStorage.getItem("mcmenu_favs") || "[]");
let currentProduct = null;
let selectedVariantIndex = 0;
let qty = 1;

// ===== Helpers =====
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const rs = (n) => "Rs. " + n.toLocaleString("en-PK");

function save() {
  localStorage.setItem("mcmenu_cart", JSON.stringify(cart));
  localStorage.setItem("mcmenu_favs", JSON.stringify(favs));
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2400);
}

// ===== Section Switching =====
function setSection(sec, scroll = false) {
  if (!SECTIONS[sec]) return;
  activeSection = sec;
  activeChip = "all";
  const cfg = SECTIONS[sec];

  // Update header nav, mobile tabs & sidebar active states
  $$(".nav-link").forEach((el) => el.classList.toggle("active", el.dataset.section === sec));
  $$(".m-tab").forEach((el) => {
    const isAct = el.dataset.section === sec;
    el.classList.toggle("active", isAct);
    if (isAct) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });
  $$(".sec-btn").forEach((el) => el.classList.toggle("active", el.dataset.section === sec));

  // Update breadcrumb & headings
  $("#crumbSection").textContent = cfg.name;
  $("#sectionHeading").textContent = cfg.name;
  $("#sectionSub").textContent = cfg.sub;

  // Update Hero
  const hero = $("#hero");
  hero.className = `hero ${cfg.theme}`;
  $("#heroEyebrow").textContent = cfg.eyebrow;
  $("#heroTitle").innerHTML = cfg.heroTitle;
  $("#heroDesc").textContent = cfg.heroDesc;
  $("#heroImg").src = cfg.heroImg;
  $("#heroImg").alt = cfg.name;
  $("#dealBtn").textContent = cfg.dealLabel;
  $("#heroBadge strong").textContent = cfg.dealBadge;

  // Close mobile nav if open
  if ($("#nav")) $("#nav").classList.remove("open");

  renderChips();
  renderGrid();

  if (scroll) {
    $("#menu").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateCounts() {
  const counts = {
    mccafe: PRODUCTS.filter((p) => p.section === "mccafe").length,
    beef: PRODUCTS.filter((p) => p.section === "beef").length,
    wraps: PRODUCTS.filter((p) => p.section === "wraps").length,
    all: PRODUCTS.length,
  };
  Object.entries(counts).forEach(([k, v]) => {
    const el = document.querySelector(`[data-count="${k}"]`);
    if (el) el.textContent = v;
  });
}

function renderChips() {
  const chips = SECTIONS[activeSection].chips;
  $("#chips").innerHTML = chips
    .map((c) => `<button class="chip ${c.id === activeChip ? "active" : ""}" data-chip="${c.id}">${c.label}</button>`)
    .join("");
}

// ===== Render Product Grid =====
function renderGrid() {
  let list = PRODUCTS.filter((p) => {
    const inSection = activeSection === "all" || p.section === activeSection;
    if (!inSection) return false;

    let chipOk = true;
    if (activeChip === "fav") chipOk = favs.includes(p.id);
    else if (activeChip !== "all") {
      chipOk = activeSection === "all" ? p.section === activeChip : p.cat === activeChip;
    }

    const searchOk =
      !searchTerm ||
      p.name.toLowerCase().includes(searchTerm) ||
      p.desc.toLowerCase().includes(searchTerm) ||
      p.catLabel.toLowerCase().includes(searchTerm);

    return chipOk && searchOk;
  });

  if (sortBy === "low") list.sort((a, b) => a.price - b.price);
  if (sortBy === "high") list.sort((a, b) => b.price - a.price);
  if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));

  $("#grid").innerHTML = list
    .map((p, i) => {
      const tagCls = p.tag === "New" ? "new" : p.tag === "Spicy" ? "spicy" : "";
      return `
      <article class="card" data-id="${p.id}" style="animation-delay:${Math.min(i * 35, 280)}ms">
        ${p.tag ? `<span class="tag ${tagCls}">${p.tag}</span>` : ""}
        <button class="fav ${favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="Toggle favourite">♥</button>
        <div class="card-img">
          <img src="images/${p.img}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span class="card-cat">${p.catLabel}</span>
            <span class="card-kcal">${p.kcal} kcal</span>
          </div>
          <h4>${p.name}</h4>
          <p class="card-desc">${p.desc}</p>
          <div class="card-foot">
            <span class="price">${rs(p.price)}</span>
            <button class="add-btn" data-quick="${p.id}">+ Add</button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  $("#empty").classList.toggle("hidden", list.length > 0);
}

// ===== Product Modal =====
function openModal(id) {
  currentProduct = PRODUCTS.find((p) => p.id === id);
  if (!currentProduct) return;
  qty = 1;
  selectedVariantIndex = 0;

  const opts = getOptionSet(currentProduct);
  $("#mImg").src = `images/${currentProduct.img}`;
  $("#mImg").alt = currentProduct.name;
  $("#mSection").textContent = currentProduct.catLabel;
  $("#mTitle").textContent = currentProduct.name;
  $("#mDesc").textContent = currentProduct.desc;
  $("#mKcal").textContent = `${currentProduct.kcal} kcal · Base serving`;

  $("#variantLabel").textContent = opts.variantLabel;
  $("#variantButtons").innerHTML = opts.variants
    .map(
      (v, idx) =>
        `<button class="seg-btn ${idx === 0 ? "active" : ""}" data-vidx="${idx}">
          ${v.name}
          ${v.price ? `<small>+${rs(v.price)}</small>` : `<small>Included</small>`}
        </button>`
    )
    .join("");

  $("#extraLabel").textContent = opts.extraLabel;
  $("#extraChecks").innerHTML = opts.extras
    .map(
      (ex, idx) =>
        `<label class="check">
          <input type="checkbox" data-exidx="${idx}" />
          <span>${ex.name}</span>
          <small>+${rs(ex.price)}</small>
        </label>`
    )
    .join("");

  updateModalPrice();
  $("#modalOverlay").classList.remove("hidden");
  document.body.classList.add("scroll-locked");
}

function closeModal() {
  $("#modalOverlay").classList.add("hidden");
  if (!$("#drawer").classList.contains("open")) {
    document.body.classList.remove("scroll-locked");
  }
}

function getModalSelection() {
  const opts = getOptionSet(currentProduct);
  const variant = opts.variants[selectedVariantIndex] || opts.variants[0];
  const extras = [...$$("#extraChecks input:checked")].map((cb) => opts.extras[+cb.dataset.exidx]);
  return { variant, extras };
}

function updateModalPrice() {
  const { variant, extras } = getModalSelection();
  const unit = currentProduct.price + variant.price + extras.reduce((s, e) => s + e.price, 0);
  $("#qVal").textContent = qty;
  $("#mPrice").textContent = (unit * qty).toLocaleString("en-PK");
}

$("#variantButtons").addEventListener("click", (e) => {
  const btn = e.target.closest(".seg-btn");
  if (!btn) return;
  selectedVariantIndex = +btn.dataset.vidx;
  $$("#variantButtons .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
  updateModalPrice();
});

$("#extraChecks").addEventListener("change", updateModalPrice);
$("#qPlus").onclick = () => { qty = Math.min(20, qty + 1); updateModalPrice(); };
$("#qMinus").onclick = () => { qty = Math.max(1, qty - 1); updateModalPrice(); };
$("#modalClose").onclick = closeModal;
$("#modalOverlay").addEventListener("click", (e) => { if (e.target.id === "modalOverlay") closeModal(); });

$("#mAdd").onclick = () => {
  const { variant, extras } = getModalSelection();
  const unit = currentProduct.price + variant.price + extras.reduce((s, e) => s + e.price, 0);
  addToCart(currentProduct, variant.name, extras.map((e) => e.name), qty, unit);
  closeModal();
};

// ===== Cart Logic =====
function addToCart(product, variantName, extraNames, quantity, unitPrice) {
  const key = `${product.id}|${variantName}|${[...extraNames].sort().join(",")}`;
  const existing = cart.find((c) => c.key === key);
  if (existing) existing.qty += quantity;
  else cart.push({ key, id: product.id, variant: variantName, extras: extraNames, qty: quantity, unit: unitPrice });

  save();
  renderCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump");
  void badge.offsetWidth;
  badge.classList.add("bump");
  toast(`Added ${quantity} × ${product.name} to order`);
}

function renderCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const sub = cart.reduce((s, c) => s + c.unit * c.qty, 0);
  const del = sub === 0 || sub >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE;

  $("#cartCount").textContent = count;
  $("#cartHeaderTotal").textContent = rs(sub);
  $("#drawerSub").textContent = `${count} ${count === 1 ? "item" : "items"}`;

  // Floating mobile cart bar
  const mcb = $("#mobileCartBar");
  if (mcb) {
    mcb.classList.toggle("hidden", count === 0);
    $("#mcbCount").textContent = count;
    $("#mcbTotal").textContent = rs(sub + del);
  }

  // Free delivery progress
  const pct = Math.min(100, Math.round((sub / FREE_DELIVERY_AT) * 100));
  $("#freeProgress").style.width = `${pct}%`;
  if (sub === 0) {
    $("#freeText").textContent = `Add ${rs(FREE_DELIVERY_AT)} for Free Delivery`;
  } else if (sub >= FREE_DELIVERY_AT) {
    $("#freeText").textContent = "You unlocked Free Delivery!";
  } else {
    $("#freeText").textContent = `Add ${rs(FREE_DELIVERY_AT - sub)} more for Free Delivery`;
  }

  if (!cart.length) {
    $("#cartItems").innerHTML = `<div class="cart-empty">Your order is currently empty.<br/>Select any item from McCafé, Beef, or Wraps to begin.</div>`;
  } else {
    $("#cartItems").innerHTML = cart
      .map((c, i) => {
        const p = PRODUCTS.find((x) => x.id === c.id);
        if (!p) return "";
        const meta = [c.variant, ...(c.extras || [])].filter(Boolean).join(" · ");
        return `
        <div class="cart-item">
          <img src="images/${p.img}" alt="${p.name}" />
          <div>
            <h5>${p.name}</h5>
            ${meta ? `<div class="meta">${meta}</div>` : ""}
            <div class="qty">
              <button data-dec="${i}" aria-label="Decrease">−</button>
              <span>${c.qty}</span>
              <button data-inc="${i}" aria-label="Increase">+</button>
            </div>
          </div>
          <span class="ci-price">${rs(c.unit * c.qty)}</span>
        </div>`;
      })
      .join("");
  }

  $("#subTotal").textContent = rs(sub);
  $("#delivery").textContent = del === 0 && sub > 0 ? "FREE" : rs(del);
  $("#grandTotal").textContent = rs(sub + del);
}

$("#cartItems").addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]");
  const dec = e.target.closest("[data-dec]");
  if (inc) cart[+inc.dataset.inc].qty++;
  if (dec) {
    const i = +dec.dataset.dec;
    cart[i].qty--;
    if (cart[i].qty <= 0) cart.splice(i, 1);
  }
  if (inc || dec) { save(); renderCart(); }
});

function openCart() {
  $("#drawer").classList.add("open");
  $("#cartOverlay").classList.remove("hidden");
  document.body.classList.add("scroll-locked");
}
function closeCart() {
  $("#drawer").classList.remove("open");
  $("#cartOverlay").classList.add("hidden");
  if ($("#modalOverlay").classList.contains("hidden")) {
    document.body.classList.remove("scroll-locked");
  }
}
$("#cartBtn").onclick = openCart;
if ($("#mobileCartBar")) $("#mobileCartBar").onclick = openCart;
$("#drawerClose").onclick = closeCart;
$("#cartOverlay").onclick = closeCart;

// Touch swipe-right to close cart drawer
let touchStartX = 0;
$("#drawer").addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });
$("#drawer").addEventListener("touchend", (e) => {
  if (e.changedTouches[0].clientX - touchStartX > 70) closeCart();
}, { passive: true });

$("#checkout").onclick = () => {
  if (!cart.length) return toast("Your order is empty");
  const total = $("#grandTotal").textContent;
  cart = [];
  save();
  renderCart();
  closeCart();
  toast(`Order confirmed (${total}) — Thank you!`);
};

// ===== Event Bindings =====
document.addEventListener("click", (e) => {
  const secTarget = e.target.closest("[data-section]");
  if (secTarget) {
    e.preventDefault();
    const shouldScroll =
      secTarget.classList.contains("footer-link") ||
      (secTarget.classList.contains("m-tab") && window.scrollY > 240);
    setSection(secTarget.dataset.section, shouldScroll);
  }
});

$("#chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  activeChip = chip.dataset.chip;
  $$("#chips .chip").forEach((c) => c.classList.toggle("active", c === chip));
  renderGrid();
});

$("#grid").addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav]");
  const quickBtn = e.target.closest("[data-quick]");
  const card = e.target.closest(".card");

  if (favBtn) {
    e.stopPropagation();
    const id = +favBtn.dataset.fav;
    favs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    save();
    favBtn.classList.toggle("on");
    toast(favs.includes(id) ? "Saved to favourites" : "Removed from favourites");
    if (activeChip === "fav") renderGrid();
    return;
  }

  if (quickBtn) {
    e.stopPropagation();
    const p = PRODUCTS.find((x) => x.id === +quickBtn.dataset.quick);
    const defaultVariant = getOptionSet(p).variants[0].name;
    addToCart(p, defaultVariant, [], 1, p.price);
    return;
  }

  if (card) openModal(+card.dataset.id);
});

$("#search").addEventListener("input", (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderGrid();
});

$("#sort").addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderGrid();
});

$("#resetFilters").onclick = () => {
  searchTerm = "";
  sortBy = "default";
  activeChip = "all";
  $("#search").value = "";
  $("#sort").value = "default";
  renderChips();
  renderGrid();
};

$("#dealBtn").onclick = () => {
  const cfg = SECTIONS[activeSection];
  cfg.dealIds.forEach((id, i) => {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    cart.push({
      key: `deal-${activeSection}-${id}-${Date.now()}`,
      id,
      variant: "Combo Deal",
      extras: [],
      qty: 1,
      unit: cfg.dealPrices[i],
    });
  });
  save();
  renderCart();
  openCart();
  toast(cfg.dealMsg);
};

// Theme toggle

const themeBtn = $("#themeToggle");
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("mcmenu_dark", dark ? "1" : "0");
}
themeBtn.onclick = () => applyTheme(!document.body.classList.contains("dark"));
applyTheme(localStorage.getItem("mcmenu_dark") === "1");

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); closeCart(); }
});

$("#year").textContent = new Date().getFullYear();

// ===== Init =====
updateCounts();
setSection("mccafe");
renderCart();
