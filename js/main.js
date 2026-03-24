// ===============================================
// ARCHIVO: /js/main.js
// SPA – CARRANZA SABE DE LLANTAS
// HISTORY ROUTER (Soporte para subcarpeta /web/)
// ===============================================

/* =================================================
   0. CONFIGURACIÓN INICIAL (IMPORTANTE)
================================================= */
// Define aquí tu subcarpeta. Si lo mueves a la raíz en el futuro, déjalo vacío "".
const BASE_PATH = "";

const CACHE = {
  pages: new Map(),
  components: new Map(),
};

/* =================================================
   1. RUTAS
================================================= */
const ROUTES = {
  inicio: "inicio",
  nosotros: "nosotros",
  sedes: "sedes",
  contacto: "contacto",
};

/* =================================================
   2. UTILIDADES DE RUTA (ADAPTADO A /WEB/)
================================================= */

const getRoute = () => {
  // Obtenemos la ruta completa: "/web/nosotros" o "/web/"
  let path = location.pathname.toLowerCase();

  // Quitamos la base "/web" para analizar solo la sección
  if (BASE_PATH && path.startsWith(BASE_PATH)) {
    path = path.replace(BASE_PATH, "");
  }

  // Limpieza de slashes extra (ej: "//" -> "/")
  path = path.replace(/^\/+/, "").replace(/\/+$/, "");

  // Si está vacío o es index.html, es inicio
  if (path === "" || path === "index.html") return "inicio";

  // Verificamos si la ruta coincide con nuestras secciones
  const knownRoutes = Object.keys(ROUTES);
  for (const route of knownRoutes) {
    if (path.includes(route)) {
      return route;
    }
  }

  return "inicio";
};

const navigateTo = (routeUrl) => {
  // Aseguramos que la URL tenga la base "/web"
  const fullPath = routeUrl.startsWith(BASE_PATH)
    ? routeUrl
    : `${BASE_PATH}/${routeUrl.replace(/^\/+/, "")}`;

  // Evitar recarga si ya estamos ahí
  if (location.pathname === fullPath) return;

  window.history.pushState(null, null, fullPath);
  handleRouteChange();
};

/* =================================================
   3. CARGA DE RECURSOS (CON BASE_PATH)
================================================= */

const fetchHtml = async (relativePath, type) => {
  // Construimos la ruta absoluta usando la BASE
  // Ej: "/web" + "/pages/inicio.html"
  const fullUrl = `${BASE_PATH}${relativePath}`;

  const cacheMap = type === "page" ? CACHE.pages : CACHE.components;

  if (cacheMap.has(fullUrl)) {
    return cacheMap.get(fullUrl);
  }

  const res = await fetch(fullUrl);
  if (!res.ok) throw new Error(`Error loading ${fullUrl} (${res.status})`);

  const html = await res.text();
  cacheMap.set(fullUrl, html);
  return html;
};

const loadComponent = async (name, targetId) => {
  try {
    const html = await fetchHtml(`/components/${name}.html`, "component");
    const target = document.getElementById(targetId);
    if (target) target.innerHTML = html;
  } catch (err) {
    console.warn(`[Component Skipped] ${name}`, err);
  }
};

/* =================================================
   4. SEO DINÁMICO
================================================= */
const updateSEO = (page) => {
  document.title = `Carranza | ${page.charAt(0).toUpperCase() + page.slice(1)}`;
};

/* =================================================
   5. ROUTER PRINCIPAL
================================================= */
const handleRouteChange = async () => {
  const app = document.getElementById("app");
  let route = getRoute();

  if (!ROUTES[route]) route = "inicio";

  const pageName = ROUTES[route];
  const path = `/pages/${pageName}.html`;

  try {
    const pageHtml = await fetchHtml(path, "page");
    app.innerHTML = pageHtml;

    updateSEO(pageName);
    window.scrollTo(0, 0);
    updateActiveLink(route);

    // Componentes específicos de inicio
    if (pageName === "inicio") {
      await Promise.all([
        loadComponent("hero", "hero-container"),
        loadComponent("servicios-component", "servicios-container"),
        loadComponent("contact-component", "contacto-component-container"),
      ]);

      initMapLogic();
      setTimeout(renderRecaptcha, 100);
    }
  } catch (err) {
    console.error("Router Error:", err);
    app.innerHTML = `<div style="text-align:center; padding:50px;">
      <h1>404</h1>
      <p>No pudimos cargar la sección.</p>
      <a href="${BASE_PATH}/" class="nav-link-custom">Volver al inicio</a>
    </div>`;
  }
};

/* =================================================
   6. NAVBAR ACTIVE LINK
================================================= */
const updateActiveLink = (route) => {
  const links = document.querySelectorAll(".nav-link-custom");
  links.forEach((l) => l.classList.remove("active"));

  // Construimos el href que buscamos (ej: "/web/nosotros")
  const targetSuffix = route === "inicio" ? "" : route;

  for (const link of links) {
    const href = link.getAttribute("href");
    // Verificamos si el href termina con la ruta actual
    if (
      href &&
      (href.endsWith(`/${targetSuffix}`) || href.endsWith(`/${targetSuffix}/`))
    ) {
      link.classList.add("active");
    }
    // Caso especial para inicio "/"
    if (
      route === "inicio" &&
      (href === BASE_PATH || href === `${BASE_PATH}/`)
    ) {
      link.classList.add("active");
    }
  }
};

/* =================================================
   7, 8, 9. LÓGICA DE NEGOCIO (CAPTCHA, MAPAS, WA)
================================================= */

// --- CAPTCHA ---
let captchaAnswer = 0;
const generateCaptcha = () => {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  captchaAnswer = a + b;
  const label = document.getElementById("captcha-label");
  const input = document.getElementById("captcha-input");
  if (label) label.textContent = `¿Cuánto es ${a} + ${b}?`;
  if (input) input.value = "";
};
const initCaptchaLogic = () => generateCaptcha();

// --- MAPAS (BRANCHES) ---
const BRANCHES = {
  1: {
    city: "trujillo",
    name: "América Sur",
    map: "https://www.google.com/maps?q=Av%20America%20Sur%20823%20Trujillo&output=embed",
    html: `<strong>Sede América Sur</strong><br>Av. América Sur N° 823, Trujillo<br>📞 943 189 207<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  2: {
    city: "trujillo",
    name: "Vallejo",
    map: "https://www.google.com/maps?q=Av%20Cesar%20Vallejo%20La%20Rinconada%20Trujillo&output=embed",
    html: `<strong>Sede Vallejo</strong><br>Av. César Vallejo Mz 4 Lt 6 – Urb. La Rinconada<br>📞 960 809 933<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  3: {
    city: "trujillo",
    name: "Natasha",
    map: "https://www.google.com/maps?q=Urb%20Natasha%20Alta%20Trujillo&output=embed",
    html: `<strong>Sede Natasha</strong><br>Urb. Natasha Alta – Av. América Oeste<br>📞 960 809 933<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  4: {
    city: "chiclayo",
    name: "Leguía",
    map: "https://www.google.com/maps?q=Av%20Augusto%20B%20Leguia%201170%20Chiclayo&output=embed",
    html: `<strong>Sede Leguía</strong><br>Av. Augusto B. Leguía 1170 – José Leonardo Ortiz<br>📞 979 914 151<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  5: {
    city: "chiclayo",
    name: "Panamericana",
    map: "https://www.google.com/maps?q=Av%20Leguia%20Autopista%20Chiclayo&output=embed",
    html: `<strong>Sede Panamericana</strong><br>Av. Leguía y Autopista Chiclayo<br>📞 948 585 819<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  6: {
    city: "chiclayo",
    name: "Grau",
    map: "https://www.google.com/maps?q=Av%20Miguel%20Grau%201188%20Chiclayo&output=embed",
    html: `<strong>Sede Grau</strong><br>Av. Miguel Grau 1188 – Urb. Café Perú<br>📞 998 160 894<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  7: {
    city: "piura",
    name: "Sánchez Cerro",
    map: "https://www.google.com/maps?q=Prolongacion%20Sanchez%20Cerro%20Piura&output=embed",
    html: `<strong>Sede Sánchez Cerro</strong><br>Prol. Sánchez Cerro Mz L Lt 01<br>📞 998 160 894<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  8: {
    city: "piura",
    name: "Tienda Grau",
    map: "https://www.google.com/maps?q=Av%20Grau%201871%20Piura&output=embed",
    html: `<strong>Sede Tienda Grau</strong><br>Av. Grau 1871 – Urb. Magisterial<br>📞 999 893 018<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  9: {
    city: "lima",
    name: "Santa Anita",
    map: "https://www.google.com/maps?q=Santa%20Anita%20Lima&output=embed",
    html: `<strong>Sede Santa Anita</strong><br>Res. Santa Anita Mz C-7 Lt 14<br>📞 996 780 629<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
  10: {
    city: "lima",
    name: "Naciones Unidas",
    map: "https://www.google.com/maps?q=Calle%20Naciones%20Unidas%201455%20Lima&output=embed",
    html: `<strong>Sede Naciones Unidas</strong><br>Calle Naciones Unidas 1455 – Cercado<br>📞 952 231 650<br>⏰ Lun–Sáb 8:30 am – 6:30 pm`,
  },
};

window.changeMap = (id, btn) => {
  const map = document.getElementById("mapFrame");
  const info = document.getElementById("branchInfo");
  if (!map || !info) return;
  map.src = BRANCHES[id].map;
  info.innerHTML = BRANCHES[id].html;
  document
    .querySelectorAll("#branchButtons button")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
};

window.changeCity = (city, btn) => {
  document
    .querySelectorAll("#cityButtons button")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const container = document.getElementById("branchButtons");
  container.innerHTML = "";
  const branches = Object.entries(BRANCHES).filter(([, b]) => b.city === city);
  branches.forEach(([id, b], i) => {
    const button = document.createElement("button");
    button.textContent = b.name;
    button.onclick = () => changeMap(id, button);
    if (i === 0) button.classList.add("active");
    container.appendChild(button);
  });
  if (branches.length) changeMap(branches[0][0], container.children[0]);
};

const initMapLogic = () => {
  const btn = document.querySelector("#cityButtons button");
  if (btn) changeCity("trujillo", btn);
};

// --- WHATSAPP FORM ---
document.addEventListener("submit", function (e) {
  if (e.target && e.target.id === "whatsapp-form") {
    e.preventDefault();
    const phoneNumber = "51943189207";
    if (typeof grecaptcha === "undefined") {
      alert("❌ Error: Seguridad de Google no cargada.");
      return;
    }
    const recaptchaResponse = grecaptcha.getResponse();
    if (recaptchaResponse.length === 0) {
      alert("❌ Verifica que no eres un robot.");
      return;
    }
    const nombre = document.getElementById("input-nombre").value.trim();
    const apellido = document.getElementById("input-apellido").value.trim();
    const email = document.getElementById("input-email").value.trim();
    const asunto =
      document.getElementById("input-asunto").value.trim() || "Consulta Web";
    const mensaje = document.getElementById("input-mensaje").value.trim();
    const waMessage = `*CONTACTO WEB* 🚀%0A---------------------------%0A👤 *De:* ${nombre} ${apellido}%0A📧 *Email:* ${email}%0A📌 *Asunto:* ${asunto}%0A---------------------------%0A📝 *Mensaje:*%0A${mensaje}`;
    window.open(`https://wa.me/${phoneNumber}?text=${waMessage}`, "_blank");
  }
});

/* =================================================
   10. INICIALIZACIÓN Y EVENTOS GLOBALES
================================================= */

const initApp = async () => {
  // Carga inicial
  await Promise.all([
    loadComponent("navbar", "navbar-container"),
    loadComponent("footer", "footer"),
    loadComponent("whatsapp-bubble", "whatsapp-container"),
  ]);

  window.addEventListener("popstate", handleRouteChange);
  handleRouteChange();
};

document.addEventListener("DOMContentLoaded", initApp);

// Delegación de eventos (Navegación + WhatsApp)
document.addEventListener("click", function (e) {
  // 1. NAVEGACIÓN
  const link = e.target.closest(".nav-link-custom");
  if (link) {
    e.preventDefault();
    const href = link.getAttribute("href");

    // Si el href ya incluye /web/, lo usamos tal cual
    // Si es una ruta relativa (ej: "nosotros"), navigateTo se encarga

    // Extraemos la parte final de la ruta para pasarlo a navigateTo
    let route = href.replace(BASE_PATH, "").replace(/^\/+/, "");
    navigateTo(route);
    return;
  }

  // 2. WHATSAPP PANEL
  const waPanel = document.getElementById("waPanel");
  const waToggle = document.getElementById("waToggle");
  const waIcon = document.getElementById("waIcon");

  if (!waPanel || !waToggle) return;

  if (e.target.closest("#waToggle")) {
    const isOpen = waPanel.classList.contains("active");
    waPanel.classList.toggle("active");
    waToggle.classList.toggle("opened");
    if (waIcon)
      waIcon.className = isOpen ? "fa-brands fa-whatsapp" : "fa-solid fa-xmark";
    return;
  }

  const cityHeader = e.target.closest(".wa-city");
  if (cityHeader) {
    const targetId = cityHeader.getAttribute("data-target");
    const targetContent = document.getElementById(targetId);
    const isVisible = targetContent.style.display === "block";
    document
      .querySelectorAll(".wa-sedes")
      .forEach((el) => (el.style.display = "none"));
    document
      .querySelectorAll(".wa-city")
      .forEach((el) => el.classList.remove("open"));
    if (!isVisible) {
      targetContent.style.display = "block";
      cityHeader.classList.add("open");
    }
    return;
  }

  if (
    waPanel.classList.contains("active") &&
    !waPanel.contains(e.target) &&
    !waToggle.contains(e.target)
  ) {
    waPanel.classList.remove("active");
    waToggle.classList.remove("opened");
    if (waIcon) waIcon.className = "fa-brands fa-whatsapp";
  }
});

const renderRecaptcha = () => {
  const container = document.getElementById("recaptcha-element");
  if (container && typeof grecaptcha !== "undefined") {
    container.innerHTML = "";
    grecaptcha.render("recaptcha-element", {
      sitekey: "6Ldj7FosAAAAAIUfcSu24yB6b5pW2Vn33iYpiY_l",
    });
  }
};
