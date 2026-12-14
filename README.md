# Nailara Beauty

Landing page editorial para **Nailara Beauty**, el estudio de maquillaje y peinado de Nataly Osorio en **Pembroke Pines, Florida**, con servicio on-location en Miami y el sur de Florida. Diseñada para convertir visitas en conversaciones de WhatsApp, con una estética de belleza de lujo: marfil, nude, rosa empolvado, dorado sutil y negro cálido.

> “Psicóloga de corazón, maquilladora por pasión.”

---

## Lo que incluye

- Hero editorial con retrato real, badge giratorio y microinteracciones.
- Sección **The Artist** con la historia de Nataly y la cita de marca.
- **Services** con cinco servicios, preview interactivo y enlaces directos a WhatsApp.
- **Look Book** con trabajo real, filtros, masonry y lightbox accesible (teclado, foco y `Esc`).
- **Instagram** curado manualmente: enlaces al perfil oficial, sin API ni embeds de terceros.
- **Booking** que compone un mensaje de WhatsApp con nombre, servicio, fecha, ubicación y notas. No se envía ni almacena nada.
- Botones de WhatsApp, Instagram y ubicación en todo el sitio.
- SEO técnico: metadatos, Open Graph, JSON-LD, sitemap, robots y favicons.
- Responsive mobile-first, animaciones suaves y soporte para `prefers-reduced-motion`.
- Sin backend, base de datos, autenticación ni panel de administración.

### Auditoría local

Última ejecución de Lighthouse (build de producción, móvil):

| Categoría | Puntaje |
| --- | --- |
| Rendimiento | 88 |
| Accesibilidad | 100 |
| Buenas prácticas | 100 |
| SEO | 100 |

Los puntajes pueden variar según red, dispositivo y servicios externos.

---

## Stack

- [Vite 8](https://vite.dev/) + React 19 + TypeScript
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/)
- [Lucide](https://lucide.dev/)
- [Fontsource](https://fontsource.org/) — Italiana, Cormorant Garamond y Jost, autoalojadas
- [Sharp](https://sharp.pixelplumbing.com/) para el pipeline de imágenes

---

## Desarrollo local

Requiere **Node.js 20.19+ o 22.12+** (recomendado: Node 22 LTS).

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

### Scripts

```bash
npm run dev      # servidor de desarrollo
npm run build    # typecheck + build de producción en dist/
npm run preview  # sirve dist/ localmente
npm run images   # regenera WebP, OG image e iconos desde media-source/
```

En Windows PowerShell, si `npm` está bloqueado por la política de ejecución, usa `npm.cmd`.

---

## Estructura del proyecto

```text
nailara-beauty/
├── .github/workflows/deploy.yml   # despliegue automático a GitHub Pages
├── public/
│   ├── images/optimized/          # imágenes WebP finales (sí se versionan)
│   ├── og-image.jpg
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── scripts/optimize-images.mjs    # pipeline Sharp
├── src/
│   ├── components/                # Header, Hero, About, Services, Portfolio…
│   ├── data/                      # contenido editable
│   ├── lib/                       # helpers de WhatsApp e imágenes
│   └── styles/index.css           # sistema de diseño
├── index.html                     # SEO, JSON-LD, preload
├── tailwind.config.js
└── vite.config.ts
```

---

## Editar contenido

### Datos de marca y contacto

`src/data/site.ts`

- Nombre, fundadora, ciudad y cita.
- `phoneDisplay`, `phoneRaw` y `phoneTel` para WhatsApp y `tel:`.
- `instagramHandle` e `instagramUrl`.
- Navegación principal.
- `domain` (actualizar al publicar).

### Servicios

`src/data/services.ts`. Cada servicio tiene título, descripción, nota e imagen. **No hay precios inventados**: todas las tarjetas abren WhatsApp con un mensaje de consulta de disponibilidad y cotización.

### Portafolio

`src/data/portfolio.ts`. Cada elemento incluye título, categoría, caption, layout e imagen. Para añadir un look:

1. Genera las versiones WebP en `public/images/optimized/` con el prefijo que elijas, por ejemplo `work-new-640.webp` y `work-new-1000.webp`.
2. Añade el objeto al array `portfolio` con `base: "work-new"`, los anchos y las dimensiones reales.
3. Escribe un `alt` descriptivo.

### Galería de Instagram

`src/data/instagram.ts`. La integración es **manual y curada**, sin API ni backend:

- Sustituye las imágenes por capturas o recortes de publicaciones reales.
- Actualiza `label`, `alt` y `url` (puedes enlazar a un post concreto).
- El número de seguidores es una instantánea; actualízalo cuando cambie.

No se recomienda hotlinking a Instagram: las URLs caducan y añaden dependencia externa.

### SEO y dominio

El dominio configurado es **`https://yaocfoic.github.io/nailara-beauty/`**. Si cambias de dominio, actualízalo en:

- `index.html` → canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD.
- `public/robots.txt` → línea `Sitemap:`.
- `public/sitemap.xml` → `<loc>` y `lastmod`.
- `src/data/site.ts` → `domain`.
- `scripts/optimize-images.mjs` → texto del dominio dentro de la OG image.

Si cambia la OG image, ejecuta `npm run images` (necesita `media-source/`).

---

## Imágenes

Las imágenes originales viven en `media-source/` y **no se versionan** (está en `.gitignore`): son material de trabajo y pueden contener originales de clientas. Las versiones optimizadas sí se commitean en `public/images/optimized/`, así que un clon limpio puede compilar sin los originales.

```bash
npm run images
```

El script:

- Recorta y redimensiona a WebP con Sharp.
- Genera `og-image.jpg` de 1200 × 630.
- Genera `favicon.svg`, `icon-192.png`, `icon-512.png` y `apple-touch-icon.png`.

Para regenerar imágenes necesitas la carpeta `media-source/` con la estructura que espera `scripts/optimize-images.mjs` (por ejemplo `instagram/editorial-liner-hi.jpg` y `profile/nataly.jpg`).

Antes de publicar, confirma con la clienta que tiene permiso para usar cada fotografía de clientas en la web.

---

## Publicación gratuita

El proyecto está preparado para dos destinos sin costo:

### Opción recomendada: Vercel

1. Crea un repositorio en GitHub llamado `nailara-beauty`.
2. Desde esta carpeta:

   ```bash
   git init
   git add .
   git commit -m "feat: Nailara Beauty landing page"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/nailara-beauty.git
   git push -u origin main
   ```

3. Entra en [vercel.com/new](https://vercel.com/new), importa el repositorio y deja la configuración detectada:
   - Framework: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Variables de entorno: ninguna
4. Cada push a `main` publica una nueva versión.
5. Si migras a Vercel, actualiza los archivos SEO con la URL que te asigne Vercel (o tu dominio propio).

> En Vercel el sitio se sirve desde la raíz (`/`). `vite.config.ts` ya lo contempla.

### GitHub Pages (publicado)

**URL pública:** `https://yaocfoic.github.io/nailara-beauty/`

El workflow `.github/workflows/deploy.yml` compila y publica automáticamente en cada push a `main`.

1. Repositorio **público** llamado `nailara-beauty`.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Haz push a `main` o ejecuta el workflow manualmente desde **Actions**.

Importante:

- `vite.config.ts` usa `base: "/nailara-beauty/"` cuando detecta GitHub Actions. Si el repositorio tiene otro nombre, actualiza esa ruta.
- La carpeta `public/.nojekyll` ya está incluida.
- Mantén canonical, OG, sitemap y robots sincronizados con la URL de GitHub Pages.

### Dominio propio

1. Configura el dominio en Vercel o en GitHub Pages.
2. Cambia `base` a `"/"` en `vite.config.ts` si usas GitHub Pages con dominio propio.
3. Añade un `public/CNAME` con el dominio (solo GitHub Pages).
4. Actualiza todas las URLs SEO y la OG image como se explica arriba.

---

## Checklist antes de publicar

- [ ] Verificar que el dominio publicado esté sincronizado en `index.html`, `robots.txt`, `sitemap.xml`, `site.ts` y la OG image.
- [ ] Verificar WhatsApp `+1 305 870 3933` e Instagram `@nailara_beauty`.
- [ ] Confirmar la ubicación: base en **Pembroke Pines, FL**, servicio on-location en Miami y alrededores.
- [ ] Confirmar que las fotos y captions son trabajo real y cuentan con permiso.
- [ ] Revisar la cita exacta: “Psicóloga de corazón, maquilladora por pasión.”
- [ ] Actualizar seguidores y ubicación si cambiaron.
- [ ] Ejecutar `npm run build` y probar `npm run preview`.
- [ ] Probar el formulario en móvil y escritorio: debe abrir WhatsApp con el mensaje compuesto.
- [ ] Probar el lightbox con teclado (`Tab`, flechas, `Esc`).
- [ ] Confirmar que los enlaces sociales abren en pestaña nueva.
- [ ] Ejecutar Lighthouse y revisar que no haya regresiones.

---

## Notas de implementación

- **Reserva solo por WhatsApp.** El formulario no hace `fetch`, no guarda datos y no requiere backend. Si el navegador bloquea la pestaña, se muestra un enlace directo de respaldo.
- **Instagram sin API.** La galería es una selección manual de imágenes reales que enlaza al perfil oficial.
- **Sin precios.** Cada servicio se cotiza de forma personal según fecha, ubicación y alcance.
- **Accesibilidad.** Navegación por teclado, foco visible, etiquetas coherentes, contraste AA, lightbox con foco atrapado y respeto por movimiento reducido.
- **Rendimiento.** Imágenes WebP con `srcset`, carga diferida fuera del hero, fuentes autoalojadas y preload de la imagen principal.

---

## Derechos

Contenido, marca e imágenes de Nailara Beauty. El código puede reutilizarse como base con autorización. Las fotografías de clientas no deben reutilizarse fuera de este proyecto sin permiso.
