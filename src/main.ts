import './style.css';

// ================= TYPES & Interfaces =================
interface Stat {
  value: string;
  unit: string;
  label: string;
  color: string;
}

interface Product {
  image: string;
  ribbon: string;
  title: string;
  titleSize: string;
  subtitle: string;
  body: string;
  italicLine: string;
  accent: string;
  glow: string;
  stats: Stat[];
}

// ================= PRODUCTS DATA =================
const products: Product[] = [
  {
    image: 'assets/prod-original.webp',
    ribbon: 'Original',
    title: 'Big Peat',
    titleSize: '78px',
    subtitle: 'Original &middot; Small Batch Islay',
    body: "Douglas Laing's Big Peat is a feisty Islay character with a sweet side. A small-batch bottling, without colouring or chill-filtration, containing only Islay Malt Whiskies — including Ardbeg, Caol Ila, Bowmore and the elusive Port Ellen, to name but a few.",
    italicLine: 'Raw. Coastal. Unapologetically peated.',
    accent: '#E0A93B',
    glow: 'rgba(224,169,59,0.30)',
    stats: [
      { value: '70', unit: 'cl', label: 'Volume', color: '#46C2A6' },
      { value: '46', unit: '%', label: 'Alcohol', color: '#3AA6D8' },
      { value: '40', unit: 'ppm', label: 'Peat', color: '#E8842B' }
    ]
  },
  {
    image: 'assets/prod-12yo.webp',
    ribbon: 'Aged 12 Years',
    title: '12 Years Old',
    titleSize: '60px',
    subtitle: 'Big Peat &middot; Islay Blended Malt',
    body: 'Archetypally Islay, Big Peat 12 Years Old delivers charred oak, chimney smoke, rock pools and summer tar, running to a long lingering finish with brown sugar, bonfire ashes and a real phenolic quality — it’s the ultimate distillation of Islay.',
    italicLine: 'Bottled without colouring or chill-filtration.',
    accent: '#D9A441',
    glow: 'rgba(217,164,65,0.28)',
    stats: [
      { value: '70', unit: 'cl', label: 'Volume', color: '#46C2A6' },
      { value: '46', unit: '%', label: 'Alcohol', color: '#3AA6D8' },
      { value: '12', unit: 'yr', label: 'Aged', color: '#E8842B' }
    ]
  },
  {
    image: 'assets/prod-anniversary.webp',
    ribbon: 'Limited',
    title: '15th Anniversary',
    titleSize: '46px',
    subtitle: 'Big Peat &middot; Red Wine Cask Matured',
    body: "A Limited Edition bottled to celebrate Big Peat's 15th Anniversary. Our renowned character blends the finest Islay Single Malts, predominantly maturing the spirit in hand-selected Red Wine Casks — released in a bespoke, giftable carton featuring 15 discoverable points about Big Peat, the Isle of Islay and the unique Whisky itself.",
    italicLine: 'Fifteen years of seriously committed smoke.',
    accent: '#A33145',
    glow: 'rgba(163,49,69,0.30)',
    stats: [
      { value: '70', unit: 'cl', label: 'Volume', color: '#46C2A6' },
      { value: '15', unit: 'yr', label: 'Anniversary', color: '#3AA6D8' },
      { value: '40', unit: 'ppm', label: 'Peat', color: '#E8842B' }
    ]
  },
  {
    image: 'assets/prod-xmas.webp',
    ribbon: 'Christmas',
    title: 'Christmas 2023',
    titleSize: '56px',
    subtitle: 'Big Peat &middot; Sherry Cask Finish',
    body: "From the Douglas Laing family to yours, we're proud to present Big Peat's Christmas Edition, finished in sherry casks. This special release truly encapsulates the flavour of Christmas in a bottle. BIG and BOLD... it's the ultimate winter warmer to get you in the festive spirit.",
    italicLine: 'Natural cask strength — a true winter warmer.',
    accent: '#C0392B',
    glow: 'rgba(192,57,43,0.32)',
    stats: [
      { value: '70', unit: 'cl', label: 'Volume', color: '#46C2A6' },
      { value: '54.8', unit: '%', label: 'Alcohol', color: '#3AA6D8' },
      { value: '40', unit: 'ppm', label: 'Peat', color: '#E8842B' }
    ]
  }
];

// ================= DOM STATE =================
let currentIndex = 0;
let isAnimating = false;

// ================= DOM ELEMENT REFERENCES =================
const ribbonEl = document.getElementById('carousel-ribbon');
const titleEl = document.getElementById('carousel-title');
const subtitleEl = document.getElementById('carousel-subtitle');
const bodyEl = document.getElementById('carousel-body');
const italicEl = document.getElementById('carousel-italic');
const statsEl = document.getElementById('carousel-stats');
const bottleImgEl = document.getElementById('carousel-bottle-img') as HTMLImageElement | null;
const bottleGlowEl = document.getElementById('carousel-bottle-glow');
const smokePuffEl = document.getElementById('carousel-smoke-puff');
const dotsContainerEl = document.getElementById('carousel-dots-container');

const prevBtn = document.getElementById('carousel-prev-btn');
const nextBtn = document.getElementById('carousel-next-btn');

// ================= INITIAL RENDER =================
function init() {
  renderProduct(currentIndex, false);
  setupEventListeners();
  setupMobileMenu();
  setupCocktailsScroll();
}

// ================= RENDER DYNAMIC PRODUCTS =================
function renderProduct(index: number, animate: boolean = true) {
  const p = products[index];

  if (!p) return;

  if (animate && bottleImgEl && !isAnimating) {
    isAnimating = true;

    // 1. Fade out active bottle
    bottleImgEl.classList.remove('fade-in');
    bottleImgEl.classList.add('fade-out');

    // 2. Trigger smoke puff wisp transition overlay
    if (smokePuffEl) {
      smokePuffEl.classList.remove('puff-active');
      // Trigger reflow to restart CSS animation
      void smokePuffEl.offsetWidth;
      smokePuffEl.classList.add('puff-active');
    }

    // 3. Update all text & content half-way through the transition
    setTimeout(() => {
      updateContentFields(p);
      updateStats(p.stats);
      updateDots(index);

      if (bottleImgEl) {
        // Change src of bottle
        bottleImgEl.src = p.image;
        bottleImgEl.alt = p.title;

        // Fade back in
        bottleImgEl.classList.remove('fade-out');
        bottleImgEl.classList.add('fade-in');
      }

      // Cleanup animation locks
      setTimeout(() => {
        if (bottleImgEl) bottleImgEl.classList.remove('fade-in');
        isAnimating = false;
      }, 400);

    }, 250);

  } else {
    // Immediate render without animation (used at mount)
    updateContentFields(p);
    updateStats(p.stats);
    updateDots(index);

    if (bottleImgEl) {
      bottleImgEl.src = p.image;
      bottleImgEl.alt = p.title;
    }
  }
}

// ================= SUB-RENDERERS =================
function updateContentFields(p: Product) {
  if (ribbonEl) {
    ribbonEl.textContent = p.ribbon;
    ribbonEl.style.backgroundColor = p.accent;
    if (p.ribbon === 'Christmas' || p.ribbon === 'Limited') {
      ribbonEl.style.color = '#ffffff';
    } else {
      ribbonEl.style.color = '#1a1310';
    }
  }
  if (titleEl) {
    titleEl.textContent = p.title;
    // Set custom typography sizes per product
    titleEl.style.fontSize = p.titleSize;
  }
  if (subtitleEl) {
    subtitleEl.innerHTML = p.subtitle;
  }
  if (bodyEl) {
    bodyEl.textContent = p.body;
  }
  if (italicEl) {
    italicEl.textContent = p.italicLine;
    italicEl.style.color = p.accent;
  }
  if (bottleGlowEl) {
    bottleGlowEl.style.background = p.glow;
  }
}

function updateStats(stats: Stat[]) {
  if (!statsEl) return;

  statsEl.innerHTML = stats.map(s => `
    <div class="stat-item">
      <div class="stat-circle" style="border: 2px solid ${s.color};">
        <span class="stat-value">${s.value}</span>
        <span class="stat-unit" style="color: ${s.color};">${s.unit}</span>
      </div>
      <span class="stat-label" style="color: ${s.color};">${s.label}</span>
    </div>
  `).join('');
}

function updateDots(activeIdx: number) {
  if (!dotsContainerEl) return;

  dotsContainerEl.innerHTML = products.map((_, i) => `
    <button class="dot-btn ${i === activeIdx ? 'active' : ''}" data-idx="${i}" aria-label="Go to product ${i + 1}"></button>
  `).join('');

  // Wire up new dot button click handlers
  const dotBtns = dotsContainerEl.querySelectorAll('.dot-btn');
  dotBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget as HTMLButtonElement;
      const idx = parseInt(target.getAttribute('data-idx') || '0');
      if (idx !== currentIndex) {
        currentIndex = idx;
        renderProduct(currentIndex);
      }
    });
  });
}

// ================= EVENT LISTENERS =================
function setupEventListeners() {
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + products.length) % products.length;
      renderProduct(currentIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % products.length;
      renderProduct(currentIndex);
    });
  }
}

// ================= MOBILE NAVIGATION =================
function setupMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');

  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      navMenu.classList.toggle('mobile-open');
    });

    // Close menu when a link is clicked
    const navItems = navMenu.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        menuBtn.classList.remove('open');
        navMenu.classList.remove('mobile-open');

        // Toggle active link visual style
        navItems.forEach(n => n.classList.remove('active'));
        (e.currentTarget as HTMLElement).classList.add('active');
      });
    });
  }
}

// ================= COCKTAIL SCROLL =================
function setupCocktailsScroll() {
  const container = document.getElementById('cocktail-cards-container');
  const scrollPrevBtn = document.getElementById('cocktail-prev-btn');
  const scrollNextBtn = document.getElementById('cocktail-next-btn');

  if (container && scrollPrevBtn && scrollNextBtn) {
    const getScrollAmount = () => {
      const card = container.querySelector('.cocktail-card') as HTMLElement | null;
      return card ? card.offsetWidth + 16 : 200; // card width + gap
    };

    scrollPrevBtn.addEventListener('click', () => {
      container.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    scrollNextBtn.addEventListener('click', () => {
      container.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });
  }
}

// Start app
document.addEventListener('DOMContentLoaded', init);
// Fallback in case DOMContentLoaded has already fired
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  init();
}
