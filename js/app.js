/* =====================================================
   CARRANZA SABE DE LLANTAS – app.js
   SPA Router refactorizado. Vanilla JS puro.
   Principios: Single Responsibility, DRY, Cache-first.
   ===================================================== */

'use strict';

/* =====================================================
   1. CONFIGURACIÓN CENTRAL
   ===================================================== */
const CONFIG = {
  basePath:    '/web',
  whatsapp:    '51943189207',
  recaptchaKey:'6Ldj7FosAAAAAIUfcSu24yB6b5pW2Vn33iYpiY_l',
};

/* =====================================================
   2. DATOS DE SEDES (Fuente única de verdad)
      Natasha: coordenadas exactas (-8.109799, -79.047745)
   ===================================================== */
const SEDES = {
  1:  { city:'trujillo',  name:'América Sur', phone:'943 189 207', wa:'51943189207',
        addr:'Av. América Sur N° 823, Trujillo',
        mapUrl:'https://www.google.com/maps?q=-8.1091,-79.0484&output=embed',
        mapsLink:'https://www.google.com/maps?q=-8.1091,-79.0484' },

  2:  { city:'trujillo',  name:'Vallejo', phone:'960 809 933', wa:'51960809933',
        addr:'Av. César Vallejo Mz 4 Lt 6 – Urb. La Rinconada, Trujillo',
        mapUrl:'https://www.google.com/maps?q=Av+Cesar+Vallejo+Mz4+Lt6+La+Rinconada+Trujillo+Peru&output=embed',
        mapsLink:'https://www.google.com/maps/search/Av+Cesar+Vallejo+Mz4+Lt6+La+Rinconada+Trujillo+Peru' },

  /* ★ SEDE NATASHA — Coordenadas exactas proporcionadas */
  3:  { city:'trujillo',  name:'Natasha Alta', phone:'999 893 038', wa:'51999893038',
        addr:'Urb. Natasha Alta – Av. América Oeste, Trujillo',
        mapUrl:'https://www.google.com/maps?q=-8.109799,-79.047745&output=embed',
        mapsLink:'https://www.google.com/maps?q=-8.109799,-79.047745' },

  4:  { city:'chiclayo',  name:'Leguía', phone:'979 914 151', wa:'51979914151',
        addr:'Av. Augusto B. Leguía 1170 – José Leonardo Ortiz, Chiclayo',
        mapUrl:'https://www.google.com/maps?q=Av+Augusto+B+Leguia+1170+Jose+Leonardo+Ortiz+Chiclayo+Peru&output=embed',
        mapsLink:'https://www.google.com/maps/search/Av+Augusto+B+Leguia+1170+JLO+Chiclayo' },

  5:  { city:'chiclayo',  name:'Panamericana', phone:'948 585 819', wa:'51948585819',
        addr:'Av. Leguía y Autopista Chiclayo',
        mapUrl:'https://www.google.com/maps?q=Av+Leguia+Autopista+Chiclayo+Peru&output=embed',
        mapsLink:'https://www.google.com/maps/search/Av+Leguia+Autopista+Chiclayo+Peru' },

  6:  { city:'chiclayo',  name:'Grau', phone:'998 160 894', wa:'51998160894',
        addr:'Av. Miguel Grau 1188 – Urb. Café Perú, Chiclayo',
        mapUrl:'https://www.google.com/maps?q=Av+Miguel+Grau+1188+Cafe+Peru+Chiclayo&output=embed',
        mapsLink:'https://www.google.com/maps/search/Av+Miguel+Grau+1188+Chiclayo+Peru' },

  7:  { city:'piura',     name:'Sánchez Cerro', phone:'998 160 894', wa:'51998160894',
        addr:'Prol. Sánchez Cerro Mz L Lt 01, Piura',
        mapUrl:'https://www.google.com/maps?q=Prolongacion+Sanchez+Cerro+Mz+L+Lt+01+Piura+Peru&output=embed',
        mapsLink:'https://www.google.com/maps/search/Prolongacion+Sanchez+Cerro+Piura+Peru' },

  8:  { city:'piura',     name:'Tienda Grau', phone:'999 893 018', wa:'51999893018',
        addr:'Av. Grau 1871 – Urb. Magisterial, Piura',
        mapUrl:'https://www.google.com/maps?q=Av+Grau+1871+Magisterial+Piura+Peru&output=embed',
        mapsLink:'https://www.google.com/maps/search/Av+Grau+1871+Piura+Peru' },

  9:  { city:'lima',      name:'Santa Anita', phone:'996 780 629', wa:'51996780629',
        addr:'Res. Santa Anita Mz C-7 Lt 14, Lima',
        mapUrl:'https://www.google.com/maps?q=Residencial+Santa+Anita+Mz+C7+Lt+14+Lima+Peru&output=embed',
        mapsLink:'https://www.google.com/maps/search/Residencial+Santa+Anita+Lima+Peru' },

  10: { city:'lima',      name:'Naciones Unidas', phone:'952 231 650', wa:'51952231650',
        addr:'Calle Naciones Unidas 1455 – Cercado, Lima',
        mapUrl:'https://www.google.com/maps?q=Calle+Naciones+Unidas+1455+Cercado+Lima+Peru&output=embed',
        mapsLink:'https://www.google.com/maps/search/Calle+Naciones+Unidas+1455+Lima+Peru' },
};

/* =====================================================
   3. CACHÉ DE RECURSOS
   ===================================================== */
const Cache = {
  pages:      new Map(),
  components: new Map(),

  async fetch(path, type) {
    const map = type === 'page' ? this.pages : this.components;
    if (map.has(path)) return map.get(path);
    const res = await fetch(path);
    if (!res.ok) throw new Error(`HTTP ${res.status} – ${path}`);
    const html = await res.text();
    map.set(path, html);
    return html;
  }
};

/* =====================================================
   4. ROUTER
   ===================================================== */
const ROUTES = ['inicio', 'nosotros', 'contacto'];

const Router = {
  getRoute() {
    let path = location.pathname.toLowerCase();
    if (path.startsWith(CONFIG.basePath)) {
      path = path.slice(CONFIG.basePath.length);
    }
    path = path.replace(/^\/+|\/+$/g, '');
    if (!path || path === 'index.html') return 'inicio';
    return ROUTES.find(r => path.includes(r)) || 'inicio';
  },

  navigate(route) {
    const clean = route.replace(/^\/+/, '');
    const target = clean ? `${CONFIG.basePath}/${clean}` : `${CONFIG.basePath}/`;
    if (location.pathname === target) return;
    history.pushState(null, '', target);
    this.handle();
  },

  updateMeta(route) {
    const metas = {
      inicio:   { title: 'Carranza | Llantas y Servicios Automotrices – Sabe de Llantas', desc: 'Venta de llantas, alineamiento y balanceo en Trujillo, Chiclayo, Piura y Lima. Más de 20 años de experiencia. ¡Cotiza ahora!' },
      nosotros: { title: 'Nosotros | Carranza Sabe de Llantas – 20 Años de Experiencia',  desc: 'Conoce la historia de Carranza, empresa líder en neumáticos en el norte del Perú con 10 sedes a nivel nacional.' },
      contacto: { title: 'Contacto y Sedes | Carranza Sabe de Llantas – Trujillo, Chiclayo, Piura, Lima', desc: 'Encuentra nuestras 10 sedes en Trujillo, Chiclayo, Piura y Lima. Horario: Lun–Sáb 8:30 am – 6:30 pm.' },
    };
    const m = metas[route] || metas.inicio;
    document.title = m.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', m.desc);
  },

  async handle() {
    const app   = document.getElementById('app');
    const route = this.getRoute();

    app.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-danger" role="status"></div></div>';

    try {
      const html = await Cache.fetch(`${CONFIG.basePath}/pages/${route}.html`, 'page');
      app.innerHTML = html;
      this.updateMeta(route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Nav.setActive(route);
      Bootstrap.initTooltips();

      if (route === 'inicio') {
        await Promise.all([
          Components.load('hero',               'hero-container'),
          Components.load('servicios',          'servicios-container'),
          Components.load('contact-form',       'contacto-component-container'),
        ]);
        MapManager.init();
        Recaptcha.render();
      }
    } catch (err) {
      console.error('[Router]', err);
      app.innerHTML = `
        <div class="text-center py-5">
          <h1 class="display-1 text-danger">404</h1>
          <p class="lead">No pudimos cargar esta sección.</p>
          <a href="${CONFIG.basePath}/" class="btn-rojo">← Volver al inicio</a>
        </div>`;
    }
  }
};

/* =====================================================
   5. COMPONENTES
   ===================================================== */
const Components = {
  async load(name, targetId) {
    try {
      const html   = await Cache.fetch(`${CONFIG.basePath}/components/${name}.html`, 'component');
      const target = document.getElementById(targetId);
      if (target) target.innerHTML = html;
    } catch (e) {
      console.warn(`[Component] ${name}:`, e);
    }
  }
};

/* =====================================================
   6. NAVBAR
   ===================================================== */
const Nav = {
  setActive(route) {
    document.querySelectorAll('.nav-link-custom').forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href') || '';
      const suffix = route === 'inicio' ? '' : route;
      if (route === 'inicio' && (href === `${CONFIG.basePath}/` || href.endsWith('/inicio'))) {
        link.classList.add('active');
      } else if (suffix && href.endsWith(suffix)) {
        link.classList.add('active');
      }
    });
  }
};

/* =====================================================
   7. MAPA DE SEDES
   ===================================================== */
const MapManager = {
  currentCity: 'trujillo',

  init() {
    const firstBtn = document.querySelector('#cityButtons button');
    if (firstBtn) this.changeCity('trujillo', firstBtn);
  },

  changeCity(city, btn) {
    this.currentCity = city;
    document.querySelectorAll('#cityButtons button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const container = document.getElementById('branchButtons');
    if (!container) return;
    container.innerHTML = '';

    const sedesCity = Object.entries(SEDES).filter(([, s]) => s.city === city);
    sedesCity.forEach(([id, s], i) => {
      const button = document.createElement('button');
      button.textContent = s.name;
      button.addEventListener('click', () => this.changeSede(id, button));
      if (i === 0) button.classList.add('active');
      container.appendChild(button);
    });

    if (sedesCity.length) this.changeSede(sedesCity[0][0], container.children[0]);
  },

  changeSede(id, btn) {
    const sede   = SEDES[id];
    const frame  = document.getElementById('mapFrame');
    const info   = document.getElementById('branchInfo');
    if (!frame || !info || !sede) return;

    // Coordenadas exactas para Natasha, URL estándar para las demás
    frame.src = sede.mapUrl;

    document.querySelectorAll('#branchButtons button').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    info.innerHTML = `
      <strong>${sede.name}</strong><br>
      📍 ${sede.addr}<br>
      📞 <a href="tel:+${sede.wa}" style="color:var(--c-rojo)">${sede.phone}</a><br>
      ⏰ Lun–Sáb 8:30 am – 6:30 pm<br>
      <a href="${sede.mapsLink}" target="_blank" rel="noopener" class="map-link">
        <i class="bi bi-map-fill"></i> Ver en Google Maps
      </a>`;
  }
};

// Exponer globalmente para los onclick inline del HTML
window.changeCity = (city, btn) => MapManager.changeCity(city, btn);

/* =====================================================
   8. WHATSAPP PANEL
   ===================================================== */
const WaPanel = {
  toggle(forceClose = false) {
    const panel    = document.getElementById('waPanel');
    const toggleBtn= document.getElementById('waToggle');
    const icon     = document.getElementById('waIcon');
    if (!panel) return;

    const isOpen = panel.classList.contains('active');
    if (forceClose || isOpen) {
      panel.classList.remove('active');
      toggleBtn?.classList.remove('opened');
      if (icon) icon.className = 'fa-brands fa-whatsapp';
    } else {
      panel.classList.add('active');
      toggleBtn?.classList.add('opened');
      if (icon) icon.className = 'fa-solid fa-xmark';
    }
  },

  toggleCity(cityId) {
    const content = document.getElementById(cityId);
    const header  = document.querySelector(`.wa-city[data-target="${cityId}"]`);
    if (!content || !header) return;

    const isVisible = content.style.display === 'block';
    document.querySelectorAll('.wa-sedes').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.wa-city').forEach(el => el.classList.remove('open'));

    if (!isVisible) {
      content.style.display = 'block';
      header.classList.add('open');
    }
  }
};

/* =====================================================
   9. FORMULARIO WHATSAPP
   ===================================================== */
const ContactForm = {
  handle(e) {
    e.preventDefault();

    if (typeof grecaptcha === 'undefined') {
      alert('❌ Google reCAPTCHA no cargó. Recarga la página.');
      return;
    }
    if (!grecaptcha.getResponse()) {
      alert('❌ Por favor, verifica que no eres un robot.');
      return;
    }

    const get = id => document.getElementById(id)?.value.trim() || '';
    const nombre   = get('input-nombre');
    const apellido = get('input-apellido');
    const email    = get('input-email');
    const asunto   = get('input-asunto') || 'Consulta Web';
    const mensaje  = get('input-mensaje');

    const text = encodeURIComponent(
      `*CONTACTO WEB 🚀*\n` +
      `---------------------------\n` +
      `👤 *De:* ${nombre} ${apellido}\n` +
      `📧 *Email:* ${email}\n` +
      `📌 *Asunto:* ${asunto}\n` +
      `---------------------------\n` +
      `📝 *Mensaje:*\n${mensaje}`
    );

    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${text}`, '_blank');
  }
};

/* =====================================================
   10. RECAPTCHA
   ===================================================== */
const Recaptcha = {
  render() {
    const el = document.getElementById('recaptcha-element');
    if (!el || typeof grecaptcha === 'undefined') {
      setTimeout(() => this.render(), 300);
      return;
    }
    try {
      el.innerHTML = '';
      grecaptcha.render('recaptcha-element', { sitekey: CONFIG.recaptchaKey });
    } catch (e) { /* ya renderizado */ }
  }
};

/* =====================================================
   11. BOOTSTRAP HELPERS
   ===================================================== */
const Bootstrap = {
  initTooltips() {
    if (!window.bootstrap) return;

    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
      new window.bootstrap.Tooltip(el);
    });
  }
};

/* =====================================================
   12. DELEGACIÓN DE EVENTOS (UN SOLO LISTENER)
   ===================================================== */
document.addEventListener('click', e => {
  // Navegación SPA
  const navLink = e.target.closest('.nav-link-custom');
  if (navLink) {
    e.preventDefault();
    const href  = navLink.getAttribute('href') || '';
    const route = href.replace(CONFIG.basePath, '').replace(/^\/+/, '');
    Router.navigate(route);
    // Cerrar menú móvil Bootstrap
    const navbarCollapse = document.querySelector('.navbar-collapse.show');
    if (navbarCollapse) {
      const bsCollapse = window.bootstrap?.Collapse.getInstance(navbarCollapse);
      bsCollapse?.hide();
    }
    return;
  }

  // WhatsApp Toggle
  if (e.target.closest('#waToggle')) {
    WaPanel.toggle();
    return;
  }

  // WhatsApp Ciudad acordeón
  const cityHeader = e.target.closest('.wa-city');
  if (cityHeader) {
    WaPanel.toggleCity(cityHeader.dataset.target);
    return;
  }

  // Cerrar panel WA al clickear fuera
  const panel = document.getElementById('waPanel');
  if (panel?.classList.contains('active') &&
      !panel.contains(e.target) &&
      !document.getElementById('waToggle')?.contains(e.target)) {
    WaPanel.toggle(true);
  }
});

// Formulario WhatsApp
document.addEventListener('submit', e => {
  if (e.target?.id === 'whatsapp-form') ContactForm.handle(e);
});

/* =====================================================
   13. BOOTSTRAP: popstate
   ===================================================== */
window.addEventListener('popstate', () => Router.handle());

/* =====================================================
   14. INICIALIZACIÓN
   ===================================================== */
async function initApp() {
  await Promise.all([
    Components.load('navbar',           'navbar-container'),
    Components.load('footer',           'footer-container'),
    Components.load('whatsapp-bubble',  'whatsapp-container'),
  ]);
  Router.handle();
}

document.addEventListener('DOMContentLoaded', initApp);
