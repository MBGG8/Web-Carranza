# Estrategia SEO & Marketing Digital — Carranza Sabe de Llantas
**Dominio:** neumaticoschiclayo.pe | **Fecha:** Junio 2025

---

## 1. AUDITORÍA — HALLAZGOS Y CORRECCIONES

| # | Problema detectado | Impacto | Prioridad | Solución aplicada |
|---|---|---|---|---|
| 1 | `<title>` genérico ("Taller Automotriz") | Alto SEO | 🔴 Alta | Títulos únicos y con keywords locales por página |
| 2 | Meta description solo menciona Trujillo | Alto SEO | 🔴 Alta | Descriptions optimizadas con ciudad + servicio + CTA |
| 3 | Sin Open Graph ni Twitter Cards | Alto social | 🔴 Alta | OG + Twitter Cards completos en index.html |
| 4 | Sin Schema.org | Alto SEO | 🔴 Alta | AutoRepair + FAQPage + LocalBusiness implementados |
| 5 | Sin sitemap.xml | Alto indexación | 🔴 Alta | sitemap.xml con imágenes y páginas locales |
| 6 | Sin robots.txt | Medio | 🟡 Media | robots.txt creado con reglas correctas |
| 7 | Sede Natasha: mapa incorrecto | Alto UX | 🔴 Alta | Coordenadas exactas: q=-8.109799,-79.047745 |
| 8 | CSS duplicado en 5 archivos distintos | Alto mantenimiento | 🔴 Alta | Un solo main.css unificado |
| 9 | Bootstrap/FA cargado 3 veces (navbar, pages, components) | Alto performance | 🔴 Alta | Recursos externos solo en index.html |
| 10 | Sin `loading="lazy"` en imágenes | Medio LCP | 🟡 Media | lazy loading en todas las imágenes no críticas |
| 11 | Sin preload del hero.jpg | Alto LCP | 🔴 Alta | `<link rel="preload" as="image">` en head |
| 12 | Google reCAPTCHA v2 cargado dos veces | Medio perf. | 🟡 Media | Una sola carga en index.html con `async defer` |
| 13 | Sin GZIP/compresión en .htaccess | Alto velocidad | 🔴 Alta | mod_deflate + mod_expires en .htaccess |
| 14 | Sin headers de seguridad | Medio | 🟡 Media | X-Frame-Options, X-XSS-Protection, etc. |
| 15 | Alt texts pobres en imágenes | Medio SEO | 🟡 Media | Alt texts descriptivos con keywords |
| 16 | Sin atributos `width` y `height` en imágenes | Medio CLS | 🟡 Media | Añadidos para evitar layout shift |
| 17 | Sin aria-labels en botones e íconos | Alto accesibilidad | 🟡 Media | aria-label + role en todos los elementos interactivos |
| 18 | Sin landing pages locales | Alto SEO local | 🔴 Alta | Páginas por ciudad: Trujillo, Chiclayo, Piura, Lima |
| 19 | title en componentes (hero.html, navbar.html) | Confunde a bots | 🟡 Media | Eliminados de los fragmentos HTML parciales |
| 20 | Año hardcoded en footer | Bajo | 🟢 Baja | `new Date().getFullYear()` dinámico |

---

## 2. ARQUITECTURA REFACTORIZADA

```
WebCarranza/
├── index.html              ← Shell SPA, HEAD único con SEO completo
├── .htaccess               ← GZIP, caché, HTTPS redirect, SPA routing
├── robots.txt
├── sitemap.xml
├── css/
│   └── main.css            ← UN SOLO CSS unificado (antes: 7 archivos)
├── js/
│   └── app.js              ← UN SOLO JS refactorizado (antes: main.js + whatsapp.js)
├── img/                    ← Imágenes del proyecto
├── components/
│   ├── navbar.html
│   ├── hero.html
│   ├── servicios.html      ← Renombrado (antes servicios-component.html)
│   ├── contact-form.html   ← Renombrado (antes contact-component.html)
│   ├── whatsapp-bubble.html
│   └── footer.html
└── pages/
    ├── inicio.html
    ├── nosotros.html
    ├── contacto.html        ← Tabla de sedes completa con columna "Mapa"
    └── ciudades/            ← ✨ NUEVO: Landing pages SEO local
        ├── llantas-trujillo.html
        ├── llantas-chiclayo.html
        ├── llantas-piura.html
        └── llantas-lima.html
```

**Reducción de archivos:** de 7 CSS → 1 | de 2 JS → 1 | componentes renombrados con nombres semánticos.

---

## 3. FIX SEDE NATASHA ALTA – TRUJILLO

**Problema:** Google Maps no reconocía la dirección textual "Urb. Natasha Alta".

**Solución aplicada en todos los archivos:**
```
URL embed:  https://www.google.com/maps?q=-8.109799,-79.047745&output=embed
URL enlace: https://www.google.com/maps?q=-8.109799,-79.047745
```

Archivos donde se aplicó:
- `js/app.js` → objeto SEDES id:3
- `pages/contacto.html` → botón mapa Natasha
- `pages/ciudades/llantas-trujillo.html` → mapa embed
- `components/contact-form.html` → se carga vía MapManager

---

## 4. ESTRATEGIA SEO LOCAL — KEYWORDS POR CIUDAD

### 4.1 Trujillo
| Tipo | Keywords objetivo |
|---|---|
| Primario | llantas Trujillo, neumáticos Trujillo, venta de llantas Trujillo |
| Secundario | alineamiento Trujillo, balanceo Trujillo, taller automotriz Trujillo |
| Long-tail | dónde comprar llantas baratas en Trujillo, llantas Michelin Trujillo |
| URL | `/web/llantas-trujillo` |

### 4.2 Chiclayo
| Tipo | Keywords objetivo |
|---|---|
| Primario | llantas Chiclayo, neumáticos Chiclayo, Neumáticos Chiclayo EIRL |
| Secundario | alineamiento Chiclayo, balanceo Chiclayo, taller automotriz Chiclayo |
| Long-tail | comprar llantas Chiclayo, llantas para camioneta Chiclayo |
| URL | `/web/llantas-chiclayo` |

### 4.3 Piura
| URL | `/web/llantas-piura` |
| Keywords | llantas Piura, neumáticos Piura, alineamiento Piura, taller llantas Piura |

### 4.4 Lima
| URL | `/web/llantas-lima` |
| Keywords | llantas Lima, neumáticos Lima, taller automotriz Santa Anita Lima |

### 4.5 Cajamarca y Chimbote (páginas futuras)
| URL | `/web/llantas-cajamarca`, `/web/llantas-chimbote` |
| Acción | Crear cuando se abra sede física |

---

## 5. GOOGLE BUSINESS PROFILE — ACCIONES PRIORITARIAS

1. **Crear/reclamar un perfil por cada sede** (10 perfiles independientes)
2. **Datos obligatorios en cada perfil:**
   - Nombre: "Carranza Sabe de Llantas – [Sede]" (ej: "Carranza – América Sur Trujillo")
   - Categoría principal: **Auto parts store** + **Tire shop**
   - Dirección exacta con PIN en mapa
   - Teléfono de la sede
   - Horario: Lun–Sáb 8:30–18:30
   - URL: apuntar a la landing page de la ciudad
3. **Para Natasha Alta:** usar coordenadas -8.109799, -79.047745 al hacer pin drop
4. **Fotos:** mínimo 10 fotos por perfil (fachada, interior, trabajo en proceso)
5. **Publicaciones semanales:** promociones, novedades de marcas

---

## 6. ROADMAP DE MARKETING DIGITAL — 12 MESES

### TRIMESTRE 1 (Meses 1–3): CIMIENTOS
**Objetivo:** Indexación correcta y base técnica sólida

| Semana | Acción |
|---|---|
| 1 | Subir proyecto optimizado a Hostinger. Verificar subida correcta. |
| 1 | Enviar sitemap.xml a Google Search Console |
| 2 | Crear/reclamar los 10 perfiles en Google Business Profile |
| 2 | Completar 100% de información en cada perfil GBP |
| 3 | Solicitar reseñas a clientes frecuentes (meta: 5 por sede) |
| 3 | Configurar Google Analytics 4 + Search Console |
| 4 | Publicar las 4 landing pages locales (Trujillo, Chiclayo, Piura, Lima) |
| 5–8 | Crear contenido blog: "¿Cómo saber si mis llantas necesitan cambio?" |
| 9–12 | Directorios: Páginas Amarillas, Perú Negocios, Doble V, Kompass Perú |

**KPIs T1:**
- Indexación de 10+ URLs en Google
- 50+ reseñas acumuladas (GBP)
- DA/PA del dominio verificado en Ahrefs/Moz

### TRIMESTRE 2 (Meses 4–6): CONTENIDO Y AUTORIDAD
**Objetivo:** Aparecer en top 10 por keywords locales principales

| Acción | Frecuencia |
|---|---|
| Artículos blog (500–800 palabras) | 2 por mes |
| Publicaciones GBP con foto | 2 por semana por sede |
| Videos cortos en Facebook/Instagram (servicio en acción) | 1 por semana |
| Responder todas las reseñas (positivas y negativas) | Inmediato |
| Link building: notas de prensa en medios regionales | 1 por mes |

**Temas de contenido sugeridos:**
- "Llantas para la serranía: qué tipo elegir antes de subir a Cajamarca"
- "Diferencia entre alineamiento mecánico y computarizado"
- "Cuánto cuesta cambiar llantas en Trujillo en 2025"
- "Marcas de llantas más vendidas en el norte del Perú"

**KPIs T2:**
- Posición promedio < 20 para "llantas [ciudad]"
- 200+ visitas orgánicas/mes
- CTR de GBP > 5%

### TRIMESTRE 3 (Meses 7–9): ESCALAMIENTO
**Objetivo:** Top 5 en keywords locales, generar 50+ leads/mes

| Acción | Detalle |
|---|---|
| Campañas Google Ads locales | S/ 500–1000/mes, keywords exactas por ciudad |
| Agregar FAQ al sitio | 10 preguntas frecuentes (ya en Schema) |
| WhatsApp Business API | Mensajes automáticos de confirmación |
| Email marketing básico | Capturar emails en formulario, nutrir con tips |
| Crear landing pages adicionales | Cajamarca, Chimbote, Lambayeque |

**KPIs T3:**
- Top 5 para "llantas Trujillo", "neumáticos Chiclayo"
- 500+ visitas orgánicas/mes
- 50+ consultas WhatsApp/mes rastreables

### TRIMESTRE 4 (Meses 10–12): CONSOLIDACIÓN
**Objetivo:** Dominar SEO local, reputación sólida

| Acción | Detalle |
|---|---|
| Programa de fidelización | Tarjeta de puntos por compra |
| Caso de éxito por sede | Publicación con cliente real (con permiso) |
| Reseñas en Trustpilot, Facebook | Meta 200+ reseñas totales |
| Auditoría SEO técnica | Revisar Core Web Vitals en PageSpeed Insights |
| Revisión estrategia | Ajustar según datos de Analytics + Search Console |

**KPIs T4:**
- 1000+ visitas orgánicas/mes
- Tasa de conversión (visita → mensaje WA) > 3%
- Puntuación GBP promedio > 4.5 ⭐

---

## 7. ESTRATEGIA DE RESEÑAS (CRO)

**Protocolo post-servicio:**
1. Al entregar el vehículo, mostrar QR al cliente con enlace directo al perfil GBP
2. Mensaje WhatsApp automático 2 horas después: *"Gracias por elegirnos. ¿Quedaste satisfecho? Nos ayudaría mucho si dejas tu opinión aquí: [link GBP]"*
3. En caso de reseña negativa: responder en < 24h con disculpa y solución concreta
4. Meta mensual: 10 nuevas reseñas por sede

---

## 8. CHECKLIST DE DESPLIEGUE EN HOSTINGER

### Antes de subir:
- [ ] Hacer backup del proyecto actual
- [ ] Verificar que el ZIP contiene todos los archivos

### Subida por FTP / Panel Hostinger:
1. Conectar por FTP (FileZilla) al servidor
2. Navegar hasta `public_html/web/`
3. Subir **todo el contenido** de la carpeta `WebCarranza-optimizado/`
4. Verificar que `.htaccess` se subió (archivos ocultos deben estar visibles en FTP)

### Después de subir:
- [ ] Verificar `https://neumaticoschiclayo.pe/web/` carga correctamente
- [ ] Verificar redirección HTTP → HTTPS
- [ ] Probar navegación SPA (inicio → nosotros → contacto y back button)
- [ ] Verificar mapa de Natasha: debe mostrar coord. -8.109799, -79.047745
- [ ] Probar WhatsApp flotante en móvil
- [ ] Probar formulario de contacto (reCAPTCHA + envío WA)
- [ ] Validar Schema en: https://search.google.com/test/rich-results
- [ ] Enviar sitemap en Google Search Console
- [ ] Correr PageSpeed Insights: https://pagespeed.web.dev/

### Prueba rápida de velocidad esperada:
| Métrica | Antes (estimado) | Después (estimado) |
|---|---|---|
| Performance | ~55 | ~85–92 |
| SEO | ~62 | ~95+ |
| Accessibility | ~70 | ~92+ |
| Best Practices | ~75 | ~90+ |

---

## 9. MEJORAS FUTURAS (BACKLOG)

| Mejora | Impacto | Esfuerzo |
|---|---|---|
| Convertir hero.jpg a WebP | Performance | Bajo |
| Agregar página de servicios detallada por tipo | SEO + CRO | Medio |
| Chat widget propio (sin depender de WA externo) | CRO | Alto |
| Blog con artículos SEO (subfolder /blog/) | SEO contenido | Alto |
| Integrar Google Analytics 4 (gtag.js) | Analytics | Bajo |
| Service Worker para cache offline | Performance | Medio |
| Página de promociones con urgencia | CRO | Medio |

---

*Documento generado como parte de la auditoría y refactorización completa del proyecto WebCarranza.*
