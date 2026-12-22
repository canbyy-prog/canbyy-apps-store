const ADMIN_WA = '62881036068737';
const ADMIN_WA_DISPLAY = '0881036068737';
const ADMIN_X_LIST = ['raihning', 'trafftc'];
const NOTIFY_ORDER_URL = 'https://vzinwqhnjyehnjhwuewg.supabase.co/functions/v1/notify-order';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_GPT844rOi0vW7K2rlr6sBQ_0yjEU-Km';
const CART_STORAGE_KEY = 'canbyy_cart_v3';

const PRODUCTS = [
  {
    name: 'Netflix',
    subtitle: 'N3TPL1K • Streaming',
    category: 'Streaming',
    rating: '5,0',
    sold: 371,
    available: true,
    icon: '🎬',
    logo: 'Netflix.webp',
    color: '#ef4444',
    tiers: {
      '1P1U': [
        { label: '1 Hari', price: 5000 },
        { label: '3 Hari', price: 10000 },
        { label: '5 Hari', price: 12000 },
        { label: '7 Hari', price: 15000 },
        { label: '1 Bulan', price: 40000 },
        { label: '2 Bulan', price: 73000 },
        { label: '3 Bulan', price: 110000 }
      ],
      '1P2U': [
        { label: '3 Hari', price: 8000 },
        { label: '5 Hari', price: 10000 },
        { label: '7 Hari', price: 13000 },
        { label: '1 Bulan', price: 28000 },
        { label: '2 Bulan', price: 49000 },
        { label: '3 Bulan', price: 67000 }
      ],
      'Semiprivate': [
        { label: '1 Bulan', price: 47000 },
        { label: '2 Bulan', price: 85000 },
        { label: '3 Bulan', price: 128000 }
      ],
      'Private': [{ label: '1 Bulan', price: 180000 }]
    }
  },
  {
    name: 'HBO Max',
    subtitle: 'HB★ M4X • Streaming',
    category: 'Streaming',
    rating: '4,9',
    sold: 84,
    available: true,
    icon: '📺',
    logo: 'HBOMAX.webp',
    color: '#8b5cf6',
    tiers: {
      'Sharing Std': [
        { label: '1 Hari (3U)', price: 5000 },
        { label: '3 Hari (3U)', price: 8000 },
        { label: '7 Hari (3U)', price: 14000 },
        { label: '1 Bulan (3U)', price: 23000 }
      ],
      'Sharing Ult': [
        { label: '1 Hari (8U)', price: 7000 },
        { label: '3 Hari (8U)', price: 12000 },
        { label: '7 Hari (8U)', price: 18000 },
        { label: '1 Bulan (8U)', price: 35000 },
        { label: '1 Bulan (6U)', price: 40000 }
      ],
      'Private Standart': [{ label: '1 Bulan', price: 75000 }],
      'Private Ultimate': [{ label: '1 Bulan', price: 100000 }]
    }
  },
  {
    name: 'Amazon Prime',
    subtitle: 'AMZ PR!M3 • Streaming',
    category: 'Streaming',
    rating: '4,8',
    sold: 63,
    available: true,
    icon: '🎞️',
    logo: 'PRIME VIDEO.png',
    color: '#3b82f6',
    tiers: {
      'Sharing': [
        { label: '1 Hari (4U)', price: 4000 },
        { label: '3 Hari (4U)', price: 7000 },
        { label: '7 Hari (4U)', price: 12000 },
        { label: '1 Bulan (4U)', price: 15000 },
        { label: '1 Bulan (2U)', price: 20000 }
      ],
      'Private': [{ label: '1 Bulan', price: 30000 }]
    }
  },
  {
    name: 'Quillbot',
    subtitle: 'QV!LLB★T • Produktivitas',
    category: 'Produktivitas',
    rating: '4,9',
    sold: 41,
    available: true,
    icon: '✍️',
    logo: 'Quillbot.jpg',
    color: '#ec4899',
    tiers: {
      'Sharing': [{ label: '1 Bulan', price: 20000 }]
    }
  },
  {
    name: 'Loklok',
    subtitle: 'L★K LOX • Streaming',
    category: 'Streaming',
    rating: '4,9',
    sold: 118,
    available: true,
    icon: '🍿',
    logo: 'LOKLOK.jpg',
    color: '#f97316',
    tiers: {
      'Basic Sharing (4U)': [{ label: '1 Bulan', price: 27000 }],
      'Standard Sharing (5U)': [
        { label: '7 Hari', price: 15000 },
        { label: '1 Bulan', price: 25000 }
      ],
      'Private Basic': [{ label: '1 Bulan', price: 50000 }]
    }
  },
  {
    name: 'Viu',
    subtitle: 'P!U • Streaming',
    category: 'Streaming',
    rating: '5,0',
    sold: 225,
    available: true,
    icon: '💛',
    logo: 'VIU.jpg',
    color: '#eab308',
    tiers: {
      'Private Biasa': [
        { label: '1 Hari', price: 1000 },
        { label: '2 Hari', price: 2000 },
        { label: '3 Hari', price: 3000 },
        { label: '4 Hari', price: 3500 },
        { label: '5 Hari', price: 4000 },
        { label: '7 Hari', price: 6000 },
        { label: '1 Bulan', price: 13000 },
        { label: '2 Bulan', price: 17000 },
        { label: '3 Bulan', price: 19000 },
        { label: '4 Bulan', price: 20000 },
        { label: '5 Bulan', price: 21000 },
        { label: '6 Bulan', price: 22000 },
        { label: '1 Tahun', price: 30000 }
      ],
      'Private Antilimit': [
        { label: '1 Hari', price: 2000 },
        { label: '2 Hari', price: 3000 },
        { label: '3 Hari', price: 4000 },
        { label: '7 Hari', price: 8000 },
        { label: '1 Bulan', price: 15000 },
        { label: '2 Bulan', price: 20000 },
        { label: '3 Bulan', price: 28000 },
        { label: '4 Bulan', price: 35000 },
        { label: '5 Bulan', price: 38000 },
        { label: '6 Bulan', price: 43000 },
        { label: '1 Tahun', price: 55000 }
      ]
    }
  },
  {
    name: 'YouTube',
    subtitle: 'YUTUP • Streaming',
    category: 'Streaming',
    rating: '5,0',
    sold: 194,
    available: true,
    icon: '▶️',
    logo: 'Youtube.jpg',
    color: '#f43f5e',
    tiers: {
      'Famplan': [
        { label: '1 Bulan', price: 8000 },
        { label: '2 Bulan', price: 15000 },
        { label: '3 Bulan', price: 20000 },
        { label: '4 Bulan', price: 25000 },
        { label: '6 Bulan', price: 30000 },
        { label: '1 Bulan (Akun Seller +2K)', price: 10000 }
      ],
      'Indplan': [
        { label: '1 Bulan (No Renew)', price: 20000 },
        { label: '3 Bulan (No Renew)', price: 50000 }
      ],
      'Mixplan': [
        { label: '3 Bulan', price: 30000 },
        { label: '4 Bulan', price: 35000 },
        { label: '5 Bulan', price: 38000 },
        { label: '3 Bulan (Acc Seller +2K)', price: 32000 }
      ]
    }
  },
  {
    name: 'Canva',
    subtitle: 'K@NF4 • Desain',
    category: 'Desain',
    rating: '5,0',
    sold: 275,
    available: true,
    icon: '🎨',
    logo: 'CANVA.webp',
    color: '#a855f7',
    tiers: {
      'Member (Design +1K)': [
        { label: '1 Hari', price: 2000 },
        { label: '2 Hari', price: 3000 },
        { label: '3 Hari', price: 4000 },
        { label: '4 Hari', price: 5000 },
        { label: '7 Hari', price: 6000 }
      ],
      'Renew (Designer +1K)': [
        { label: '1 Bulan', price: 8000 },
        { label: '2 Bulan', price: 10000 },
        { label: '3 Bulan', price: 12000 },
        { label: '4 Bulan', price: 14000 },
        { label: '5 Bulan', price: 15000 },
        { label: '6 Bulan', price: 20000 },
        { label: '1 Tahun (Gar 6 Bln)', price: 30000 }
      ]
    }
  },
  {
    name: 'AppMusk',
    subtitle: 'APPMUSK • iMessage',
    category: 'Produktivitas',
    rating: '4,9',
    sold: 38,
    available: true,
    icon: '💌',
    logo: 'apple music.png',
    color: '#f472b6',
    tiers: {
      'Via iMess': [
        { label: '1 Bulan', price: 20000 },
        { label: '2 Bulan', price: 27000 },
        { label: '3 Bulan', price: 35000 },
        { label: '4 Bulan', price: 50000 }
      ]
    }
  },
  {
    name: 'WeTV',
    subtitle: 'W3TIP1 • Streaming',
    category: 'Streaming',
    rating: '4,9',
    sold: 92,
    available: true,
    icon: '📡',
    logo: 'WeTV.jpg',
    color: '#ec4899',
    tiers: {
      'Sharing': [
        { label: '1 Hari', price: 3000 },
        { label: '3 Hari', price: 6000 },
        { label: '7 Hari', price: 10000 },
        { label: '1 Bulan', price: 15000 },
        { label: '1 Bulan (Anti Limit)', price: 25000 }
      ],
      'Private': [{ label: '1 Bulan', price: 40000 }]
    }
  },
  {
    name: 'Spotify',
    subtitle: 'SPOT! • Musik',
    category: 'Musik',
    rating: '4,9',
    sold: 162,
    available: true,
    icon: '🎧',
    logo: 'Spotify.png',
    color: '#db2777',
    tiers: {
      'Famplan': [
        { label: '1 Hari', price: 5000 },
        { label: '2 Hari', price: 7000 },
        { label: '3 Hari', price: 8000 },
        { label: '5 Hari', price: 10000 },
        { label: '7 Hari', price: 13000 },
        { label: '1 Bulan (Acc Seller)', price: 25000 },
        { label: '1 Bulan (Acc Cust)', price: 30000 }
      ],
      'Indplan': [
        { label: '1 Bulan', price: 35000 },
        { label: '2 Bulan', price: 50000 },
        { label: '3 Bulan', price: 73000 }
      ]
    }
  },
  {
    name: 'CapCut',
    subtitle: 'C4PYUT • Editing',
    category: 'Editing',
    rating: '4,9',
    sold: 208,
    available: true,
    icon: '✂️',
    logo: 'Capcut.png',
    color: '#111827',
    tiers: {
      'Sharing 2U': [
        { label: '1 Hari', price: 8000 },
        { label: '3 Hari', price: 12000 },
        { label: '7 Hari', price: 17000 },
        { label: '1 Bulan', price: 30000 }
      ],
      'Sharing 3U': [
        { label: '1 Hari', price: 6000 },
        { label: '3 Hari', price: 10000 },
        { label: '7 Hari', price: 15000 }
      ],
      'Private': [
        { label: '1 Hari', price: 10000 },
        { label: '3 Hari', price: 15000 },
        { label: '7 Hari', price: 20000 },
        { label: '1 Bulan', price: 50000 }
      ]
    }
  },
  {
    name: 'Disney+',
    subtitle: 'D!ZN!+ Hotstar • Streaming',
    category: 'Streaming',
    rating: '5,0',
    sold: 77,
    available: true,
    icon: '✨',
    logo: 'Disney.png',
    color: '#1d4ed8',
    tiers: {
      'Premium Sharing 6U': [
        { label: '1 Hari', price: 6000 },
        { label: '2 Hari', price: 8000 },
        { label: '3 Hari', price: 9000 },
        { label: '4 Hari', price: 11000 },
        { label: '5 Hari', price: 13000 },
        { label: '6 Hari', price: 16000 },
        { label: '7 Hari', price: 18000 },
        { label: '1 Bulan', price: 30000 },
        { label: '2 Bulan (No Renew)', price: 50000 },
        { label: '3 Bulan (No Renew)', price: 75000 }
      ],
      'Private Plan Standar': [
        { label: '1 Bulan', price: 47000 }
      ],
      'Private Plan Premium': [
        { label: '1 Bulan', price: 115000 },
        { label: '2 Bulan (No Renew)', price: 225000 },
        { label: '3 Bulan (No Renew)', price: 330000 }
      ]
    }
  },
  {
    name: 'Vidio',
    subtitle: 'P!D!O • Streaming',
    category: 'Streaming',
    rating: '4,8',
    sold: 54,
    available: true,
    icon: '📽️',
    logo: 'vidio.png',
    color: '#be185d',
    tiers: {
      'Sharing 2U': [
        { label: '7 Hari', price: 18000 },
        { label: '1 Bulan (All Dev)', price: 35000 },
        { label: '1 Bulan (Mobile)', price: 30000 }
      ],
      'Private': [
        { label: '1 Bulan (All Dev)', price: 50000 },
        { label: '1 Bulan (Mobile)', price: 35000 },
        { label: '1 Bulan (TV)', price: 25000 }
      ]
    }
  },
  {
    name: 'iQIYI',
    subtitle: '!K!Y! • Streaming',
    category: 'Streaming',
    rating: '4,9',
    sold: 69,
    available: true,
    icon: '🎭',
    logo: 'iqiyi.png',
    color: '#db2777',
    tiers: {
      'Sharing Standar': [
        { label: '1 Hari', price: 3000 },
        { label: '3 Hari', price: 5000 },
        { label: '7 Hari', price: 8000 },
        { label: '1 Bulan', price: 15000 }
      ],
      'Sharing Premium': [
        { label: '1 Bulan', price: 17000 },
        { label: '1 Bulan (Anti Limit)', price: 27000 },
        { label: '3 Bulan', price: 33000 }
      ],
      'Private Standar': [{ label: '1 Bulan', price: 40000 }],
      'Private Premium': [{ label: '1 Bulan', price: 50000 }]
    }
  },
  {
    name: 'Claude AI Pro',
    subtitle: 'CL4UD3 • Produktivitas',
    category: 'Produktivitas',
    rating: '5,0',
    sold: 19,
    available: true,
    icon: '🤖',
    logo: 'claude.png',
    color: '#d97706',
    tiers: {
      'Sharing 3U': [
        { label: '1 Hari', price: 33000 },
        { label: '3 Hari', price: 48000 },
        { label: '7 Hari', price: 65000 },
        { label: '1 Bulan', price: 165000 }
      ],
      'Sharing 2U': [
        { label: '1 Hari', price: 38000 },
        { label: '3 Hari', price: 63000 },
        { label: '7 Hari', price: 70000 },
        { label: '1 Bulan', price: 213000 }
      ],
      'Private': [
        { label: '1 Hari', price: 50000 },
        { label: '3 Hari', price: 83000 },
        { label: '7 Hari', price: 165000 }
      ]
    }
  }
];

const state = PRODUCTS.map((p) => {
  const firstTier = Object.keys(p.tiers)[0];
  return { tier: firstTier, durationIdx: 0 };
});

let activeCategory = 'all';

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (_) {}
}

let cart = loadCart();

const catalogEl = document.getElementById('catalog');
const catalogMetaEl = document.getElementById('catalog-meta');
const categoryFiltersEl = document.getElementById('category-filters');
const searchInput = document.getElementById('search-input');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const qrisAmountEl = document.getElementById('qris-amount');
const checkoutBtn = document.getElementById('checkout-wa');

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function normalizeWaNumber(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('62')) return '0' + digits.slice(2);
  return digits;
}

function formatXUsername(raw) {
  const clean = String(raw || '').trim().replace(/^@+/, '');
  return clean ? `@${clean}` : '-';
}

function getBuyerInput(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function syncOptionalXInput() {
  const xInput = document.getElementById('buyer-x') || document.getElementById('buyerX');
  if (!xInput) return;
  xInput.required = false;
  xInput.removeAttribute('required');
  if (!xInput.placeholder || !xInput.placeholder.toLowerCase().includes('opsional')) {
    xInput.placeholder = '@username_kamu (opsional)';
  }
  const label = xInput.closest('label') || document.querySelector(`label[for="${xInput.id}"]`);
  if (label && !label.textContent.toLowerCase().includes('opsional')) {
    const textNode = Array.from(label.childNodes).find(
      (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
    );
    if (textNode) {
      textNode.textContent = 'Username X (opsional)';
    }
  }
}

function renderWaFallback(waUrl) {
  let box = document.getElementById('wa-fallback-box');
  if (!box && checkoutBtn && checkoutBtn.parentElement) {
    box = document.createElement('div');
    box.id = 'wa-fallback-box';
    box.style.marginTop = '10px';
    box.style.textAlign = 'center';
    checkoutBtn.insertAdjacentElement('afterend', box);
  }
  if (!box) return;
  box.innerHTML = `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:10px 14px;border-radius:12px;background:#db2777;color:#fff;font-weight:700;text-decoration:none;font-size:13px;">Buka WhatsApp Manual</a>`;
}

function renderPaymentFooter() {
  if (document.getElementById('payment-footer')) return;

  const xLinksHtml = ADMIN_X_LIST
    .map((handle) => {
      const clean = String(handle || '').replace(/^@+/, '');
      return `<a href="https://x.com/${clean}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;padding:6px 10px;border-radius:999px;background:#ffffff;border:1px solid #fbcfe8;color:#9d174d;font-size:12px;font-weight:700;text-decoration:none;">X: @${clean}</a>`;
    })
    .join('');

  const footer = document.createElement('footer');
  footer.id = 'payment-footer';
  footer.style.cssText =
    'margin-top:10px;padding:10px 12px;border-radius:14px;background:#fff5fa;border:1px solid #f5c2dc;text-align:center;';
  footer.innerHTML = `
    <div style="font-size:11px;font-weight:700;color:#83546d;margin-bottom:6px;">Bingung pas bayar? Co-pilot admin standby ya 🍓</div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
      <a href="https://wa.me/${ADMIN_WA}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;padding:6px 10px;border-radius:999px;background:#ffffff;border:1px solid #fbcfe8;color:#9d174d;font-size:12px;font-weight:700;text-decoration:none;">WA: ${ADMIN_WA_DISPLAY}</a>
      ${xLinksHtml}
    </div>
  `;

  if (checkoutBtn) {
    checkoutBtn.insertAdjacentElement('afterend', footer);
  } else {
    const host = document.querySelector('.drawer-foot') || document.querySelector('.qris-box');
    if (host) host.appendChild(footer);
  }
}

function renderFloatingBubbles() {
  if (document.getElementById('floating-contact')) return;

  const wrap = document.createElement('div');
  wrap.id = 'floating-contact';
  wrap.innerHTML = `
    <a class="float-bubble bubble-x" href="https://x.com/raihning" target="_blank" rel="noopener noreferrer" aria-label="X @raihning">
      <span class="bubble-icon">𝕏</span>
      <span class="bubble-label">@raihning</span>
    </a>
    <a class="float-bubble bubble-x" href="https://x.com/trafftc" target="_blank" rel="noopener noreferrer" aria-label="X @trafftc">
      <span class="bubble-icon">𝕏</span>
      <span class="bubble-label">@trafftc</span>
    </a>
    <a class="float-bubble bubble-wa" href="https://wa.me/${ADMIN_WA}" target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp">
      <span class="bubble-icon">💬</span>
      <span class="bubble-label">Chat WA</span>
    </a>
  `;
  document.body.appendChild(wrap);
}

function renderCatalog() {
  if (!catalogEl) return;
  const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
  catalogEl.innerHTML = '';

  let visibleCount = 0;

  PRODUCTS.forEach((product, idx) => {
    const matchCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.subtitle.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    if (!matchCategory || !matchQuery) return;
    visibleCount += 1;

    const current = state[idx];
    const tierNames = Object.keys(product.tiers);
    const durations = product.tiers[current.tier];
    const selectedDuration = durations[current.durationIdx] || durations[0];

    const isAvailable = product.available !== false;
    const stockBadge = isAvailable
      ? `<span class="badge badge-stock">Available</span>`
      : `<span class="badge badge-out">HABIS</span>`;
    const soldBadge = `<span class="badge badge-sold">★ ${product.rating} • ${product.sold} terjual</span>`;

    const pillsHtml = tierNames
      .map(
        (t) =>
          `<button type="button" class="tier-pill ${
            t === current.tier ? 'active' : ''
          }" data-tier="${t.replace(/"/g, '&quot;')}" onclick="selectTier(${idx}, '${t.replace(/'/g, "\\'")}')">${t}</button>`
      )
      .join('');

    const optionsHtml = durations
      .map(
        (d, dIdx) =>
          `<option value="${dIdx}" ${
            dIdx === current.durationIdx ? 'selected' : ''
          }>${d.label} — ${formatRupiah(d.price)}</option>`
      )
      .join('');

    const logoSrc = product.logo ? encodeURI(product.logo) : '';
    const iconHtml = logoSrc
      ? `<img src="${logoSrc}" alt="${product.name}" class="app-logo-img" decoding="sync" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${product.icon}'}))" />`
      : `<span>${product.icon}</span>`;

    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.productIdx = String(idx);
    card.innerHTML = `
      <div class="card-head">
        <div class="app-icon" style="background:${product.color}">${iconHtml}</div>
        <div class="card-title">
          <h3>${product.name}</h3>
          <p>${product.subtitle}</p>
        </div>
      </div>

      <div class="card-badges">
        ${soldBadge}
        ${stockBadge}
      </div>

      <div>
        <span class="field-label">Pilih Paket / Tipe:</span>
        <div class="tier-pills">${pillsHtml}</div>
      </div>

      <div>
        <label class="field-label" for="dur-${idx}">Pilih Durasi:</label>
        <select id="dur-${idx}" class="duration-select" onchange="selectDuration(${idx}, this.value)">
          ${optionsHtml}
        </select>
      </div>

      <div class="card-foot">
        <div>
          <div class="price-label">Harga</div>
          <div class="price-value">${formatRupiah(selectedDuration.price)}</div>
        </div>
        <button type="button" class="btn-add" ${!isAvailable ? 'disabled' : ''} onclick="addToCart(${idx})">${
      !isAvailable ? 'HABIS' : '+ Tambah'
    }</button>
      </div>
    `;
    catalogEl.appendChild(card);
  });

  if (catalogMetaEl) {
    const labelCat = activeCategory === 'all' ? 'semua etalase' : activeCategory;
    catalogMetaEl.textContent =
      visibleCount > 0
        ? `Lagi mejeng ${visibleCount} apps di ${labelCat} ✨`
        : `Yah, belum nemu yang cocok buat "${query || labelCat}" 🥺`;
  }
}

function updateCardUI(productIdx) {
  const product = PRODUCTS[productIdx];
  const card = catalogEl ? catalogEl.querySelector(`[data-product-idx="${productIdx}"]`) : null;
  if (!product || !card) {
    renderCatalog();
    return;
  }

  const current = state[productIdx];
  const durations = product.tiers[current.tier];
  const selectedDuration = durations[current.durationIdx] || durations[0];

  card.querySelectorAll('.tier-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tier === current.tier);
  });

  const selectEl = card.querySelector('.duration-select');
  if (selectEl) {
    selectEl.innerHTML = durations
      .map(
        (d, dIdx) =>
          `<option value="${dIdx}" ${
            dIdx === current.durationIdx ? 'selected' : ''
          }>${d.label} — ${formatRupiah(d.price)}</option>`
      )
      .join('');
    selectEl.value = String(current.durationIdx);
  }

  const priceEl = card.querySelector('.price-value');
  if (priceEl) {
    priceEl.textContent = formatRupiah(selectedDuration.price);
  }
}

function selectTier(productIdx, tierName) {
  state[productIdx].tier = tierName;
  state[productIdx].durationIdx = 0;
  updateCardUI(productIdx);
}

function selectDuration(productIdx, durationIdx) {
  state[productIdx].durationIdx = Number(durationIdx);
  updateCardUI(productIdx);
}

function addToCart(productIdx) {
  const product = PRODUCTS[productIdx];
  if (!product || product.available === false) return;

  const current = state[productIdx];
  const duration = product.tiers[current.tier][current.durationIdx];

  cart.push({
    name: product.name,
    detail: `${current.tier} • ${duration.label}`,
    price: duration.price
  });
  saveCart();
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  if (cartCountEl) cartCountEl.textContent = cart.length;
  if (cartItemsEl) {
    cartItemsEl.innerHTML = '';
    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `
        <div>
          <strong>${item.name}</strong><br />
          <small>${item.detail} • ${formatRupiah(item.price)}</small>
        </div>
        <button type="button" onclick="removeFromCart(${index})" style="background:none;border:none;color:#db2777;font-weight:bold;cursor:pointer;">✕</button>
      `;
      cartItemsEl.appendChild(li);
    });
  }

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const formatted = formatRupiah(total);
  if (cartTotalEl) cartTotalEl.textContent = formatted;
  if (qrisAmountEl) qrisAmountEl.textContent = formatted;
}

if (categoryFiltersEl) {
  categoryFiltersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-chip');
    if (!btn) return;
    activeCategory = btn.dataset.category || 'all';
    categoryFiltersEl.querySelectorAll('.cat-chip').forEach((chip) => {
      chip.classList.toggle('active', chip === btn);
    });
    renderCatalog();
  });
}

if (searchInput) searchInput.addEventListener('input', renderCatalog);

const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
if (openCartBtn && cartDrawer) {
  openCartBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('hidden');
    syncOptionalXInput();
    renderPaymentFooter();
  });
}
if (closeCartBtn && cartDrawer) {
  closeCartBtn.addEventListener('click', () => cartDrawer.classList.add('hidden'));
}

if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('Keranjang masih kosong nih!');
      return;
    }

    const customerName = getBuyerInput('buyer-name') || getBuyerInput('buyerName');
    const customerWaRaw = getBuyerInput('buyer-wa') || getBuyerInput('buyerWa');
    const customerWa = normalizeWaNumber(customerWaRaw);
    const customerX = formatXUsername(getBuyerInput('buyer-x') || getBuyerInput('buyerX'));

    if (!customerName) {
      alert('Isi nama kamu dulu ya sebelum lanjut pembayaran!');
      return;
    }

    if (customerWa.length < 10) {
      alert('Isi nomor WA yang valid dulu ya (contoh: 08xxxxxxxxxx)!');
      return;
    }

    const paidConfirmEl = document.getElementById('paid-confirm');
    if (paidConfirmEl && !paidConfirmEl.checked) {
      alert('Centang dulu kalau kamu sudah scan & bayar QRIS ya!');
      return;
    }

    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const tanggalStr = `${dd}/${mm}/${yyyy} ${days[now.getDay()]}`;

    const apps = cart.map((item) => item.name).join(', ');
    const durations = cart.map((item) => `${item.name}: ${item.detail}`).join(' | ');
    const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

    const message = [
      'છㅤ ..   𝐏𝐀𝐘𝐌𝐄𝐍𝐓 𝐁𝐈𝐋𝐋𝐒    ♡     𓏽',
      '𓎮 kak ! aku udah jajan lewat web nih !  ★',
      '',
      '𓄲 🌸 little fairy is ready to pack your order  𓎮  ★ jangan lupa untuk send bukti pembayaran yaa ! 🎀 ᰢ ᪤ 🐰',
      '════════════════════════════════',
      `ㅤ${tanggalStr}`,
      '',
      ` ⁞  ෆ  ⏤◞  nama     ㅤㅤ : ㅤ${customerName}`,
      ` ⁞  ෆ  ⏤◞  nomor waㅤ  : ㅤ${customerWa}`,
      ` ⁞  ෆ  ⏤◞  username X  : ㅤ${customerX}`,
      ` ⁞  ෆ  ⏤◞  aplikasi  ㅤㅤ : ㅤ${apps}`,
      ` ⁞  ෆ  ⏤◞  durasi   ㅤㅤ  : ㅤ${durations}`,
      ' ⁞  ෆ  ⏤◞  method    ㅤ  : ㅤQRIS',
      ` ⁞  ෆ  ⏤◞  total   ㅤ  ㅤ   : ㅤ${formatRupiah(total)}`,
      '——————————————————————————————————————',
      "ⓘ ݃  💌  don't forget to send proof of payment ⬫ യ 🍧 ✩ thank you for shopping ♡︬ ⸝⸝  🍓 💬",
      '',
      'ㅤ   ── ✧ with love, canbyy  ──'
    ].join('\n');

    const waUrl = `https://api.whatsapp.com/send?phone=${ADMIN_WA}&text=${encodeURIComponent(message)}`;

    try {
      fetch(NOTIFY_ORDER_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          items: apps,
          durations,
          payment_method: 'QRIS',
          total_amount: total,
          customer_name: customerName,
          customer_wa: customerWa,
          customer_x: customerX,
          bill_text: message,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch (_) {}

    renderWaFallback(waUrl);

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = waUrl;
      return;
    }

    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = waUrl;
    }
  });
}

syncOptionalXInput();
renderCatalog();
updateCartUI();
renderPaymentFooter();
renderFloatingBubbles();
