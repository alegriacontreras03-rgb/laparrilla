"use strict";

const WA_PHONE = "523330723340";
const WA_BASE = "https://wa.me/" + WA_PHONE + "?text=";

const MENU_ITEMS = [
  {
    id: "burger-parrillera",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras",
    name: "Hamburguesa Parrillera",
    badge: "⭐ Atracción principal",
    featured: true,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549735/oaivtu53xrfmcaosswa5.jpg",
    desc: "Para verdaderos expertos parrilleros: carne de res al carbón, arrachera marinada, chorizo asado, queso derretido, cebollitas asadas, lechuga fresca y guacamole cremoso.",
    tags: ["Al carbón", "Arrachera + Chorizo", "Guacamole"]
  },
  {
    id: "burger-doble",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras",
    name: "Hamburguesa Doble al Carbón",
    badge: "🔥 Doble carne",
    featured: true,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549730/igeqrqqwrshgngpzfvbg.jpg",
    desc: "Doble dosis de carne jugosa sellada a las brasas con queso cheddar derretido, pan calientito con ajonjolí, jitomate, cebolla y lechuga crujiente.",
    tags: ["Doble carne", "Queso cheddar", "Sabor ahumado"]
  },
  {
    id: "burger-hawaiana",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras",
    name: "Hamburguesa Hawaiana al Carbón",
    badge: "🍍 Piña asada",
    featured: false,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549731/hwclncghfq1rcwexnoeq.jpg",
    desc: "Carne a la parrilla con rodaja de piña asada al carbón, queso gratinado y el balance irresistible entre el toque ahumado y dulce.",
    tags: ["Piña a las brasas", "Queso gratinado"]
  },
  {
    id: "burger-pollo-crispy",
    cat: "hamburguesas",
    catLabel: "Hamburguesas Parrilleras",
    name: "Hamburguesa Pollo Crispy + Papas",
    badge: "🍟 Con papas",
    featured: false,
    fit: "cover",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549740/hthkfxn3sojgfqjshyjp.jpg",
    desc: "Pechuga crujiente recién dorada al momento (Natural, BBQ, Búfalo o Mango Habanero) servida en pan con ajonjolí y papas doradas.",
    tags: ["Crujiente", "4 salsas a elegir", "Papas"]
  },
  {
    id: "tacos-arrachera",
    cat: "tacos",
    catLabel: "Tacos de Arrachera",
    name: "Orden de Tacos de Arrachera al Carbón",
    badge: "🌮 Al carbón",
    featured: true,
    fit: "cover",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549741/xmtrbteuvcivz84jgqw7.jpg",
    desc: "Arrachera suave y jugosa directo de las brasas (también disponibles en diezmillo o chorizo) con cilantro, cebolla, pico de gallo, nopal y cebolla asada.",
    tags: ["Arrachera", "Diezmillo o Chorizo", "Nopal asado"]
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
    tags: ["Tortilla doradita", "Queso gratinado"]
  },
  {
    id: "burrito-parrilla",
    cat: "tacos",
    catLabel: "Tacos de Arrachera",
    name: "Burrito a la Parrilla",
    badge: "🌯 Bien servido",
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
    badge: "🍗 4 Salsas",
    featured: false,
    fit: "cover",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549739/yasdg9jlqcwq7zrwi8j9.jpg",
    desc: "Trozos de pechuga jugosa bañados al momento en salsa Búfalo, Mango Habanero, BBQ o Naturales, acompañados de bastones frescos de apio y zanahoria.",
    tags: ["Búfalo", "Mango Habanero", "BBQ", "Naturales"]
  },
  {
    id: "parrillada-3-carnes",
    cat: "parrilladas",
    catLabel: "Parrilladas (3 Carnes)",
    name: "Parrillada de 3 Carnes (1, 2 o 4 personas)",
    badge: "🔥 3 Carnes al Carbón",
    featured: true,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795714999/laparrilla_canva/canva_sabado_parrillada.jpg",
    desc: "Combinación estelar de arrachera, diezmillo y chorizo al carbón con quesadillas, tortillas hechas a mano, nopales, cebollitas, chile jalapeño asado, frijoles y salsas.",
    tags: ["Arrachera + Diezmillo + Chorizo", "Tortillas a mano", "Para compartir"]
  },
  {
    id: "noche-parrillada",
    cat: "parrilladas",
    catLabel: "Parrilladas (3 Carnes)",
    name: "Noche de Parrillada Familiar",
    badge: "👨‍👩‍👧‍👦 Familiar",
    featured: false,
    fit: "contain",
    img: "https://res.cloudinary.com/sgn99usk/image/upload/w_900,q_auto,f_auto/v1795549728/kjgmbt8clkx9zzmkfpwq.jpg",
    desc: "Arma la mesa alrededor del auténtico olor al carbón: cortes humeantes, quesadillas doraditas y guarniciones asadas listas para compartir.",
    tags: ["Cortes al carbón", "Quesadillas", "Ambiente familiar"]
  }
];

let activeCategory = "all";
let serviceMode = "Para recoger";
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

// ===== 1. ESTADO EN VIVO (HORA LOCAL MEXICO_CITY) =====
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
    textEl.textContent = "🔥 Abierto ahora · Hoy hasta 11:30 PM";
  } else if (isWeekendDay && totalMin < 18 * 60) {
    badge.classList.remove("is-open");
    textEl.textContent = "⏳ Abrimos hoy a las 6:00 PM · Viernes a Domingo";
  } else if (weekday === "Fri" || weekday === "Sat") {
    badge.classList.remove("is-open");
    textEl.textContent = "⏳ Abrimos mañana a las 6:00 PM";
  } else {
    badge.classList.remove("is-open");
    textEl.textContent = "⏳ Abrimos este viernes a las 6:00 PM";
  }
}

// ===== 2. RENDER DEL MENÚ CON FILTROS =====
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const list = activeCategory === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.cat === activeCategory);

  grid.innerHTML = list.map((item) => {
    const qty = cart.get(item.id) || 0;
    const fitClass = item.fit === "contain" ? "fit-contain" : "fit-cover";
    const actionHtml = qty > 0
      ? `<div class="stepper">
           <button type="button" class="stepper-btn" data-dec="${escapeHtml(item.id)}" aria-label="Quitar uno de ${escapeHtml(item.name)}">−</button>
           <span class="stepper-qty">${qty} en tu pedido</span>
           <button type="button" class="stepper-btn" data-inc="${escapeHtml(item.id)}" aria-label="Agregar otro ${escapeHtml(item.name)}">+</button>
         </div>`
      : `<button type="button" class="btn btn-primary btn-block" data-inc="${escapeHtml(item.id)}">➕ Agregar al pedido</button>`;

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
        <div class="dish-footer">${actionHtml}</div>
      </article>`;
  }).join("");
}

// ===== 3. ARMADOR RÁPIDO DE PEDIDO Y WHATSAPP =====
function buildWhatsAppMessage() {
  const noteInput = document.getElementById("orderNoteInput");
  const note = noteInput ? noteInput.value.trim() : "";
  const lines = [];

  if (cart.size === 0) {
    lines.push("🔥 ¡Hola La Parrilla! Vi su menú en línea y quiero hacer un pedido.");
    lines.push("Modalidad: " + serviceMode);
    if (note) lines.push("Notas: " + note);
    lines.push("¿Me apoyan con disponibilidad y tiempo estimado? 🙌");
    return lines.join("\n");
  }

  lines.push("🔥 ¡Hola La Parrilla! Quiero pedir lo siguiente:");
  MENU_ITEMS.forEach((item) => {
    const qty = cart.get(item.id) || 0;
    if (qty > 0) {
      lines.push("• " + qty + "x " + item.name);
    }
  });
  lines.push("Modalidad: " + serviceMode);
  if (note) lines.push("Notas: " + note);
  lines.push("¿Me confirman tiempo estimado y total? 🙌");
  return lines.join("\n");
}

function renderOrderBuilder() {
  const listEl = document.getElementById("orderItemsList");
  const clearBtn = document.getElementById("clearOrderBtn");
  const previewEl = document.getElementById("waMessagePreview");
  const sendBtn = document.getElementById("sendOrderWaBtn");
  const floatingBar = document.getElementById("floatingOrderBar");
  const floatingCount = document.getElementById("floatingCount");
  const floatingDetail = document.getElementById("floatingDetail");
  const floatingWaBtn = document.getElementById("floatingWaBtn");

  let totalQty = 0;
  const selectedRows = [];
  MENU_ITEMS.forEach((item) => {
    const qty = cart.get(item.id) || 0;
    if (qty > 0) {
      totalQty += qty;
      selectedRows.push({ item, qty });
    }
  });

  if (listEl) {
    if (selectedRows.length === 0) {
      listEl.innerHTML = '<p class="order-empty">Toca <strong>➕ Agregar</strong> en cualquier platillo de arriba para armar tu pedido al instante.</p>';
    } else {
      listEl.innerHTML = selectedRows.map(({ item, qty }) => `
        <div class="order-row">
          <span class="order-row-name">${qty}x ${escapeHtml(item.name)}</span>
          <div class="order-row-controls">
            <button type="button" class="mini-qty-btn" data-dec="${escapeHtml(item.id)}" aria-label="Restar ${escapeHtml(item.name)}">−</button>
            <button type="button" class="mini-qty-btn" data-inc="${escapeHtml(item.id)}" aria-label="Sumar ${escapeHtml(item.name)}">+</button>
          </div>
        </div>`).join("");
    }
  }

  if (clearBtn) clearBtn.hidden = totalQty === 0;

  const message = buildWhatsAppMessage();
  const waHref = WA_BASE + encodeURIComponent(message);
  if (previewEl) previewEl.textContent = message;
  if (sendBtn) sendBtn.href = waHref;
  if (floatingWaBtn) floatingWaBtn.href = waHref;

  if (floatingBar) {
    floatingBar.hidden = totalQty === 0;
    if (totalQty > 0) {
      if (floatingCount) {
        floatingCount.textContent = totalQty + (totalQty === 1 ? " platillo" : " platillos") + " · " + serviceMode;
      }
      if (floatingDetail) {
        floatingDetail.textContent = selectedRows.map((r) => r.qty + "x " + r.item.name).join(" + ");
      }
    }
  }
}

function updateItemQty(id, delta) {
  const current = cart.get(id) || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    cart.delete(id);
  } else {
    cart.set(id, next);
  }
  renderMenu();
  renderOrderBuilder();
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

// ===== 5. COPIA DE CHIPS DE RESEÑA =====
async function copyPhrase(phrase, btn) {
  let ok = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(phrase);
      ok = true;
    }
  } catch {
    ok = false;
  }
  if (!ok) {
    try {
      const ta = document.createElement("textarea");
      ta.value = phrase;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      ok = true;
    } catch {
      ok = false;
    }
  }

  document.querySelectorAll(".review-chip").forEach((c) => c.classList.remove("copied"));
  if (btn) btn.classList.add("copied");
  showToast(ok ? "✓ Reseña copiada. ¡Toca 'Calificar en Google Maps' y pégala!" : "Selecciona la frase para copiarla");
}

// ===== EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updateLiveStatus();
  setInterval(updateLiveStatus, 60000);

  renderMenu();
  renderOrderBuilder();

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

  const menuGrid = document.getElementById("menuGrid");
  if (menuGrid) {
    menuGrid.addEventListener("click", (e) => {
      const incBtn = e.target.closest("[data-inc]");
      if (incBtn) {
        updateItemQty(incBtn.dataset.inc, 1);
        showToast("🔥 Agregado a tu pedido");
        return;
      }
      const decBtn = e.target.closest("[data-dec]");
      if (decBtn) {
        updateItemQty(decBtn.dataset.dec, -1);
        return;
      }
      const zoomEl = e.target.closest("[data-zoom]");
      if (zoomEl) {
        openLightbox(zoomEl.dataset.zoom);
      }
    });
  }

  const heroQuickAdd = document.getElementById("heroQuickAddBtn");
  if (heroQuickAdd) {
    heroQuickAdd.addEventListener("click", () => {
      updateItemQty("burger-parrillera", 1);
      showToast("🍔 Hamburguesa Parrillera agregada a tu pedido");
    });
  }

  const orderItemsList = document.getElementById("orderItemsList");
  if (orderItemsList) {
    orderItemsList.addEventListener("click", (e) => {
      const incBtn = e.target.closest("[data-inc]");
      if (incBtn) { updateItemQty(incBtn.dataset.inc, 1); return; }
      const decBtn = e.target.closest("[data-dec]");
      if (decBtn) { updateItemQty(decBtn.dataset.dec, -1); }
    });
  }

  const clearBtn = document.getElementById("clearOrderBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.clear();
      renderMenu();
      renderOrderBuilder();
      showToast("Pedido vaciado");
    });
  }

  const modeToggle = document.getElementById("serviceModeToggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-service]");
      if (!btn) return;
      serviceMode = btn.dataset.service;
      modeToggle.querySelectorAll("[data-service]").forEach((b) => b.classList.toggle("active", b === btn));
      renderOrderBuilder();
    });
  }

  const noteInput = document.getElementById("orderNoteInput");
  if (noteInput) {
    noteInput.addEventListener("input", renderOrderBuilder);
  }

  const reviewChips = document.getElementById("reviewChips");
  if (reviewChips) {
    reviewChips.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-phrase]");
      if (!btn) return;
      copyPhrase(btn.dataset.phrase, btn);
    });
  }

  const closeLb = document.getElementById("closeLightboxBtn");
  if (closeLb) closeLb.addEventListener("click", closeLightbox);
  const lbModal = document.getElementById("lightboxModal");
  if (lbModal) {
    lbModal.addEventListener("click", (e) => {
      if (e.target === lbModal) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});
