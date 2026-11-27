"use strict";

const WA_PHONE = "523330723340";
const WA_BASE = "https://wa.me/" + WA_PHONE + "?text=";
const EXACT_ADDRESS = "Filiberto Ruvalcaba Sánchez #503, Col. La Garita, C.P. 45260, Ixtlahuacán del Río, Jalisco, México";

const MENU_ITEMS = [
  {
    id: "burger-parrillera",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras · La Estrella de la Casa",
    name: "Hamburguesa Parrillera",
    badge: "⭐ Más pedida",
    featured: true,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549735/oaivtu53xrfmcaosswa5.jpg",
    desc: "Para verdaderos expertos parrilleros: carne de res al carbón, arrachera marinada, chorizo asado, queso derretido, cebollitas asadas, lechuga fresca y guacamole cremoso.",
    tags: ["Al carbón", "Más pedida", "Arrachera + Chorizo"]
  },
  {
    id: "burger-doble",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras",
    name: "Hamburguesa Doble al Carbón",
    badge: "🔥 Al carbón",
    featured: true,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549730/igeqrqqwrshgngpzfvbg.jpg",
    desc: "Doble dosis de carne jugosa sellada a las brasas con queso cheddar derretido, pan calientito con ajonjolí, jitomate, cebolla y lechuga crujiente.",
    tags: ["Al carbón", "Doble carne", "Queso cheddar"]
  },
  {
    id: "burger-hawaiana",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras",
    name: "Hamburguesa Hawaiana al Carbón",
    badge: "🍍 Al carbón",
    featured: false,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549731/hwclncghfq1rcwexnoeq.jpg",
    desc: "Carne a la parrilla con rodaja de piña asada al carbón, queso gratinado y el balance irresistible entre el toque ahumado y dulce.",
    tags: ["Al carbón", "Piña asada"]
  },
  {
    id: "burger-pollo-crispy",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras",
    name: "Hamburguesa Pollo Crispy + Papas",
    badge: "🍟 Crujiente",
    featured: false,
    fit: "cover",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549740/hthkfxn3sojgfqjshyjp.jpg",
    desc: "Pechuga crujiente recién dorada al momento (Natural, BBQ, Búfalo o Mango Habanero) servida en pan con ajonjolí y papas doradas.",
    tags: ["4 salsas a elegir", "Con papas"]
  },
  {
    id: "tacos-arrachera",
    cat: "tacos",
    catLabel: "Tacos de Arrachera",
    name: "Orden de Tacos de Arrachera al Carbón",
    badge: "🌮 Más pedida",
    featured: true,
    fit: "cover",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549741/xmtrbteuvcivz84jgqw7.jpg",
    desc: "Arrachera suave y jugosa directo de las brasas (también disponibles en diezmillo o chorizo) con cilantro, cebolla, pico de gallo, nopal y cebolla asada.",
    tags: ["Al carbón", "Más pedida", "Nopal asado"]
  },
  {
    id: "gringa-parrillera",
    cat: "tacos",
    catLabel: "Tacos de Arrachera",
    name: "Gringa Parrillera",
    badge: "🧀 Queso fundido",
    featured: false,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795736335/laparrilla_canva/canva_domingo_gringa_parrillera.jpg",
    desc: "Tortilla de harina doradita al carbón rellena de queso gratinado y abundante carne de arrachera, diezmillo o chorizo recién salida de la parrilla.",
    tags: ["Al carbón", "Queso gratinado"]
  },
  {
    id: "burrito-parrilla",
    cat: "tacos",
    catLabel: "Tacos de Arrachera",
    name: "Burrito a la Parrilla",
    badge: "🌯 Al carbón",
    featured: false,
    fit: "cover",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549726/dwwndaog2uqtspzguc8x.jpg",
    desc: "Tortilla de harina sellada al calor de la plancha con frijoles refritos y tu corte favorito al carbón (arrachera, diezmillo o chorizo).",
    tags: ["Sellado al comal", "Frijoles y carne"]
  },
  {
    id: "boneless-orden",
    cat: "boneless",
    catLabel: "Boneless",
    name: "Boneless Crujientes (Orden o Media)",
    badge: "🍗 Para compartir",
    featured: false,
    fit: "cover",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549739/yasdg9jlqcwq7zrwi8j9.jpg",
    desc: "Trozos de pechuga jugosa bañados al momento en salsa Búfalo, Mango Habanero, BBQ o Naturales, acompañados de bastones frescos de apio y zanahoria.",
    tags: ["Para compartir", "Búfalo", "Mango Habanero", "BBQ"]
  },
  {
    id: "parrillada-3-carnes",
    cat: "parrilladas",
    catLabel: "Parrilladas (3 Carnes)",
    name: "Parrillada de 3 Carnes (1, 2 o 4 personas)",
    badge: "🔥 Para compartir",
    featured: true,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795714999/laparrilla_canva/canva_sabado_parrillada.jpg",
    desc: "Combinación estelar de arrachera, diezmillo y chorizo al carbón con quesadillas, tortillas hechas a mano, nopales, cebollitas, chile jalapeño asado, frijoles y salsas.",
    tags: ["Al carbón", "Para compartir", "3 Carnes"]
  },
  {
    id: "noche-parrillada",
    cat: "parrilladas",
    catLabel: "Parrilladas (3 Carnes)",
    name: "Noche de Parrillada Familiar",
    badge: "👨‍👩‍👧‍👦 Para compartir",
    featured: false,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549728/kjgmbt8clkx9zzmkfpwq.jpg",
    desc: "Arma la mesa alrededor del auténtico olor al carbón: cortes humeantes, quesadillas doraditas y guarniciones asadas listas para compartir.",
    tags: ["Al carbón", "Para compartir", "Ambiente familiar"]
  }
];

let activeCategory = "all";
let deliveryMode = "A domicilio";
const cart = new Map();

function escapeHtml(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}

// ===== 1. ESTADO EN VIVO (AMERICA/MEXICO_CITY) =====
function updateLiveStatus() {
  const badge = document.getElementById("liveStatusBadge");
  const textEl = document.getElementById("liveStatusText");
  if (!badge || !textEl) return;

  let weekday = "";
  let hour = 0;
  let minute = 0;
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Mexico_City",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(now);
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    weekday = map.weekday || "";
    hour = Number(map.hour) % 24;
    minute = Number(map.minute) || 0;
  } catch {
    const d = new Date();
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    weekday = names[d.getDay()];
    hour = d.getHours();
    minute = d.getMinutes();
  }

  const totalMin = hour * 60 + minute;
  const isWeekendDay = weekday === "Fri" || weekday === "Sat" || weekday === "Sun";
  const isOpenNow = isWeekendDay && totalMin >= 18 * 60 && totalMin < 23 * 60 + 30;

  if (isOpenNow) {
    badge.classList.add("is-open");
    textEl.textContent = "🔥 Abierto ahora en La Garita · hasta 11:30 PM";
  } else if (isWeekendDay && totalMin < 18 * 60) {
    badge.classList.remove("is-open");
    textEl.textContent = "⏳ Abrimos hoy por la tarde (6:00 PM) · Servicio a domicilio";
  } else {
    badge.classList.remove("is-open");
    textEl.textContent = "⏳ Abrimos este viernes por la tarde · 6:00 PM";
  }
}

// ===== 2. RENDER DEL MENÚ CON BOTONES - 0 + =====
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const list = activeCategory === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.cat === activeCategory);

  grid.innerHTML = list.map((item) => {
    const qty = cart.get(item.id) || 0;
    const fitClass = item.fit === "contain" ? "fit-contain" : "fit-cover";

    return `
      <article class="dish-card ${item.featured ? "is-featured" : ""} ${qty > 0 ? "in-order" : ""}">
        <div class="dish-media" data-zoom="${escapeHtml(item.id)}">
          <img class="${fitClass}" src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)} en La Parrilla Ixtlahuacán del Río" loading="lazy" />
          <span class="dish-badge">${escapeHtml(item.badge)}</span>
          <span class="dish-zoom-hint">🔍 Ver foto</span>
        </div>
        <div class="dish-body">
          <span class="dish-cat">${escapeHtml(item.catLabel)}</span>
          <h3 class="dish-title">${escapeHtml(item.name)}</h3>
          <p class="dish-desc">${escapeHtml(item.desc)}</p>
          <div class="dish-tags">
            ${item.tags.map((t) => `<span class="dish-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="dish-footer">
          <div class="qty-stepper" aria-label="Cantidad para ${escapeHtml(item.name)}">
            <button type="button" class="qty-btn" data-dec="${escapeHtml(item.id)}" ${qty === 0 ? "disabled" : ""} aria-label="Restar ${escapeHtml(item.name)}">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn is-plus" data-inc="${escapeHtml(item.id)}" aria-label="Agregar ${escapeHtml(item.name)}">+</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

// ===== 3. CARRITO FLOTANTE Y DRAWER WHATSAPP =====
function buildWhatsAppMessage() {
  const addrInput = document.getElementById("deliveryAddressInput");
  const noteInput = document.getElementById("orderNoteInput");
  const address = addrInput ? addrInput.value.trim() : "";
  const note = noteInput ? noteInput.value.trim() : "";
  const lines = [];

  if (cart.size === 0) {
    lines.push("🔥 ¡Hola La Parrilla! Quiero hacer un pedido.");
  } else {
    lines.push("🔥 ¡Hola La Parrilla! Quiero hacer este pedido:");
    MENU_ITEMS.forEach((item) => {
      const qty = cart.get(item.id) || 0;
      if (qty > 0) lines.push("• " + qty + "x " + item.name);
    });
  }

  lines.push("Modalidad: " + (deliveryMode === "A domicilio" ? "🛵 A domicilio" : "🥡 Para recoger en Col. La Garita"));
  if (deliveryMode === "A domicilio" && address) {
    lines.push("Dirección / Referencia: " + address);
  }
  if (note) {
    lines.push("Notas: " + note);
  }
  lines.push("¿Me confirman tiempo estimado y total? 🙌");
  return lines.join("\n");
}

function renderCartUI() {
  let totalQty = 0;
  const rows = [];
  MENU_ITEMS.forEach((item) => {
    const qty = cart.get(item.id) || 0;
    if (qty > 0) {
      totalQty += qty;
      rows.push({ item, qty });
    }
  });

  // Header badge
  const headerCount = document.getElementById("headerCartCount");
  const headerBtn = document.getElementById("headerCartBtn");
  if (headerCount) headerCount.textContent = String(totalQty);
  if (headerBtn) headerBtn.classList.toggle("has-items", totalQty > 0);

  // Floating bottom bar
  const floatingBar = document.getElementById("floatingCartBar");
  const floatingCount = document.getElementById("floatingCount");
  const floatingDetail = document.getElementById("floatingDetail");
  if (floatingBar) {
    floatingBar.hidden = totalQty === 0;
    if (totalQty > 0) {
      if (floatingCount) floatingCount.textContent = totalQty + (totalQty === 1 ? " platillo" : " platillos");
      if (floatingDetail) floatingDetail.textContent = rows.map((r) => r.qty + "x " + r.item.name).join(" + ");
    }
  }

  // Drawer items
  const drawerList = document.getElementById("drawerItemsList");
  if (drawerList) {
    if (rows.length === 0) {
      drawerList.innerHTML = '<p class="drawer-empty">Aún no agregas platillos. Toca <strong>+</strong> en el menú para armar tu pedido.</p>';
    } else {
      drawerList.innerHTML = rows.map(({ item, qty }) => `
        <div class="order-row">
          <span class="order-row-name">${qty}x ${escapeHtml(item.name)}</span>
          <div class="order-row-controls">
            <button type="button" class="mini-qty-btn" data-dec="${escapeHtml(item.id)}" aria-label="Restar ${escapeHtml(item.name)}">−</button>
            <button type="button" class="mini-qty-btn" data-inc="${escapeHtml(item.id)}" aria-label="Sumar ${escapeHtml(item.name)}">+</button>
          </div>
        </div>`).join("");
    }
  }

  // Toggle address field for delivery mode
  const addrGroup = document.getElementById("deliveryAddressGroup");
  if (addrGroup) addrGroup.hidden = deliveryMode !== "A domicilio";

  // WhatsApp preview & href
  const msg = buildWhatsAppMessage();
  const previewEl = document.getElementById("waMessagePreview");
  const sendBtn = document.getElementById("sendOrderWaBtn");
  if (previewEl) previewEl.textContent = msg;
  if (sendBtn) sendBtn.href = WA_BASE + encodeURIComponent(msg);
}

function updateItemQty(id, delta) {
  const next = Math.max(0, (cart.get(id) || 0) + delta);
  if (next === 0) cart.delete(id);
  else cart.set(id, next);
  renderMenu();
  renderCartUI();
}

function openCartDrawer() {
  const modal = document.getElementById("cartDrawerModal");
  if (!modal) return;
  renderCartUI();
  modal.hidden = false;
}

function closeCartDrawer() {
  const modal = document.getElementById("cartDrawerModal");
  if (modal) modal.hidden = true;
}

// ===== 4. LIGHTBOX DE FOTO COMPLETA =====
function openLightbox(id) {
  const item = MENU_ITEMS.find((x) => x.id === id);
  const modal = document.getElementById("lightboxModal");
  if (!item || !modal) return;
  document.getElementById("lightboxTitle").textContent = item.name;
  const img = document.getElementById("lightboxImg");
  img.src = item.img;
  img.alt = item.name;
  document.getElementById("lightboxDesc").textContent = item.desc;
  modal.hidden = false;
}

function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (modal) modal.hidden = true;
}

// ===== EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updateLiveStatus();
  setInterval(updateLiveStatus, 60000);

  renderMenu();
  renderCartUI();

  // Category filters
  const filters = document.getElementById("menuFilters");
  if (filters) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      filters.querySelectorAll("[data-cat]").forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", isActive ? "true" : "false");
      });
      renderMenu();
    });
  }

  // Menu cards stepper & zoom
  const menuGrid = document.getElementById("menuGrid");
  if (menuGrid) {
    menuGrid.addEventListener("click", (e) => {
      const incBtn = e.target.closest("[data-inc]");
      if (incBtn) {
        updateItemQty(incBtn.dataset.inc, 1);
        showToast("🛒 Agregado a Tu Pedido");
        return;
      }
      const decBtn = e.target.closest("[data-dec]");
      if (decBtn) {
        updateItemQty(decBtn.dataset.dec, -1);
        return;
      }
      const zoomEl = e.target.closest("[data-zoom]");
      if (zoomEl) openLightbox(zoomEl.dataset.zoom);
    });
  }

  // Hero quick add
  const heroQuickAdd = document.getElementById("heroQuickAddBtn");
  if (heroQuickAdd) {
    heroQuickAdd.addEventListener("click", () => {
      updateItemQty("burger-parrillera", 1);
      showToast("🍔 Hamburguesa Parrillera agregada a Tu Pedido");
    });
  }

  // Open / close cart drawer
  const openDrawerBtn = document.getElementById("openCartDrawerBtn");
  const headerCartBtn = document.getElementById("headerCartBtn");
  const closeDrawerBtn = document.getElementById("closeCartDrawerBtn");
  const drawerModal = document.getElementById("cartDrawerModal");
  if (openDrawerBtn) openDrawerBtn.addEventListener("click", openCartDrawer);
  if (headerCartBtn) headerCartBtn.addEventListener("click", openCartDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeCartDrawer);
  if (drawerModal) {
    drawerModal.addEventListener("click", (e) => {
      if (e.target === drawerModal) closeCartDrawer();
    });
  }

  // Drawer item controls
  const drawerItemsList = document.getElementById("drawerItemsList");
  if (drawerItemsList) {
    drawerItemsList.addEventListener("click", (e) => {
      const incBtn = e.target.closest("[data-inc]");
      if (incBtn) { updateItemQty(incBtn.dataset.inc, 1); return; }
      const decBtn = e.target.closest("[data-dec]");
      if (decBtn) updateItemQty(decBtn.dataset.dec, -1);
    });
  }

  const clearCartBtn = document.getElementById("clearCartBtn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.clear();
      renderMenu();
      renderCartUI();
      showToast("Carrito vaciado");
    });
  }

  // Delivery vs pickup mode toggle
  const modeToggle = document.getElementById("deliveryModeToggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mode]");
      if (!btn) return;
      deliveryMode = btn.dataset.mode;
      modeToggle.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCartUI();
    });
  }

  const addrInput = document.getElementById("deliveryAddressInput");
  if (addrInput) addrInput.addEventListener("input", renderCartUI);
  const noteInput = document.getElementById("orderNoteInput");
  if (noteInput) noteInput.addEventListener("input", renderCartUI);

  // Copy address button
  const copyAddrBtn = document.getElementById("copyAddressBtn");
  if (copyAddrBtn) {
    copyAddrBtn.addEventListener("click", async () => {
      const ok = await copyTextToClipboard(EXACT_ADDRESS);
      showToast(ok ? "📋 Dirección copiada al portapapeles" : "No se pudo copiar la dirección");
    });
  }

  // Review suggestion chips
  const reviewChips = document.getElementById("reviewChips");
  if (reviewChips) {
    reviewChips.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-phrase]");
      if (!btn) return;
      const ok = await copyTextToClipboard(btn.dataset.phrase);
      reviewChips.querySelectorAll(".review-chip").forEach((c) => c.classList.remove("copied"));
      btn.classList.add("copied");
      showToast(ok ? "✓ Reseña copiada. ¡Toca 'Dejar 5★ en Google Maps' y pégala!" : "Selecciona la frase para copiarla");
    });
  }

  // Lightbox close
  const closeLb = document.getElementById("closeLightboxBtn");
  if (closeLb) closeLb.addEventListener("click", closeLightbox);
  const lbModal = document.getElementById("lightboxModal");
  if (lbModal) {
    lbModal.addEventListener("click", (e) => {
      if (e.target === lbModal) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeCartDrawer();
    }
  });
});
