# Hacienda Residencial · Catálogo de rentas en Puebla y Cholula

Catálogo de departamentos y oficinas en renta **directo con el dueño** en la Parte Centro de Puebla y en Cholula.
Hecho con Vite + React + TypeScript + Tailwind CSS + shadcn/ui.

## Cómo correrlo

Necesitas Node 18 o más reciente.

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173 para ver el sitio mientras editas
npm run typecheck # revisa los tipos sin generar nada
npm run build    # genera la versión final en la carpeta dist/
npm run preview  # revisa la versión final antes de publicarla
```

La carpeta `dist/` se puede subir tal cual a cualquier hosting estático; la guía completa para Cloudflare Pages está más abajo.

## Cómo editar tus propiedades

Todo lo que necesitas cambiar vive en un solo archivo: **`src/data/properties.ts`**.

### Tu número de WhatsApp y tu nombre

Al inicio del archivo está el bloque `OWNER`:

```ts
export const OWNER = {
  name: "Alejandro",
  whatsapp: "5212221234567", // 52 (México) + tu número a 10 dígitos, sin "+" ni espacios
  responseTime: "Responde en menos de 1 hora",
  since: 2014,
  brand: "Hacienda Residencial",
}
```

Todos los botones de **Agendar visita por WhatsApp** usan este número y envían un mensaje ya escrito con el nombre y la zona del espacio.

### Precios

En cada propiedad cambia:

- `price` → renta mensual en pesos (sin comas): `14500`
- `deposit` → depósito en garantía
- `maintenance` → mantenimiento mensual (`0` = incluido)
- `includedServices` → servicios incluidos, por ejemplo `["Agua", "Internet 200 Mbps"]`

### Fotos

Cada propiedad tiene un arreglo `photos` con 3 o 4 fotos. La primera es la portada.

- Para fotos de Unsplash: `u("1502672260266-1c1ef2d93688")` (el código que aparece en la URL de la foto).
- Para tus propias fotos: cópialas a la carpeta `public/fotos/` y escribe `"/fotos/mi-departamento-1.jpg"`.

Si alguna foto falla, el sitio muestra un fondo neutro en lugar de una imagen rota.

### Agregar, ocultar o quitar un espacio

- **Agregar:** copia un bloque `{ ... }` completo, cambia el `id` (debe ser único, sin espacios) y edita los datos.
- **Ocultar temporalmente:** pon `available: false`.
- **Quitar:** borra el bloque completo.

Campos principales: `type` (`"departamento"` u `"oficina"`), `zone` (`"centro"` o `"cholula"`), `title`, `neighborhood`,
`badge` (etiqueta opcional sobre la foto), `specs` (recámaras, baños, escritorios, m², cajones), `description` (párrafos),
`amenities`, `nearby` (tiempos a lugares cercanos) y `coords` (para el enlace a Google Maps).

## Publicar en Cloudflare Pages (hacienda-residencial.com)

### 1. Subir el código a GitHub

Crea un repositorio **vacío** en GitHub (sin README) y, desde esta carpeta:

```bash
git init -b main                      # solo si aún no es un repositorio
git add -A
git commit -m "Initial commit: Hacienda Residencial"
git remote add origin git@github.com:TU-USUARIO/hacienda-residencial.git
git push -u origin main
```

(Si prefieres HTTPS: `https://github.com/TU-USUARIO/hacienda-residencial.git`.)

### 2. Crear el proyecto en Cloudflare Pages

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Elige el repositorio y usa estos ajustes:
   - **Framework preset:** Vite (o None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Variable de entorno:** `NODE_VERSION` = `22`
3. **Save and Deploy**. Cada `git push` a `main` publica automáticamente.

`public/_redirects` hace que los enlaces directos (`?espacio=`, `?zona=`, `?tipo=`) funcionen, y `public/_headers` agrega caché larga a `/assets/*`, HTML sin caché y encabezados de seguridad. `wrangler.toml` es **opcional** (solo para desplegar desde la terminal).

### 3. Dominio propio

El dominio ya está en Cloudflare DNS, así que:

1. En el proyecto Pages → **Custom domains** → **Set up a custom domain** → `hacienda-residencial.com`. El DNS y el HTTPS se configuran solos.
2. Agrega también `www.hacienda-residencial.com` como custom domain.
3. **www → sin www:** Dashboard del dominio → **Rules** → **Redirect Rules** → crear regla «Redirect from WWW to root»: si *Hostname* es `www.hacienda-residencial.com`, redirige con **301** a la expresión dinámica `concat("https://hacienda-residencial.com", http.request.uri.path)` conservando la *query string*. (Alternativa: **Bulk Redirects**.)

### 4. Google Search Console

1. Entra a [search.google.com/search-console](https://search.google.com/search-console) → **Agregar propiedad** → «Dominio» → `hacienda-residencial.com`.
2. Verifica con el registro TXT de DNS (si el dominio está en Cloudflare, Google ofrece hacerlo con un clic).
3. En **Sitemaps**, envía `https://hacienda-residencial.com/sitemap.xml`.

### 5. Lista antes de lanzar

- [ ] Número de WhatsApp real (`OWNER.whatsapp` en `src/data/properties.ts`) y nombre del dueño.
- [ ] Correo real en `src/data/site.ts` (hoy: `contacto@hacienda-residencial.com`) y también en las páginas legales.
- [ ] Textos entre corchetes `[ ... ]` de `public/aviso-de-privacidad.html` y `public/terminos-de-renta.html` (nombre legal, domicilio, fecha), revisados por tu asesor legal.
- [ ] `mapsUrl` de cada propiedad (enlace de Google Maps) y coordenadas `location` reales.
- [ ] Fotos, precios, depósitos y descripciones reales de cada propiedad.
- [ ] Preguntas frecuentes revisadas en `src/data/site.ts`.
- [ ] Probar en el celular: WhatsApp, filtros, «Cerca de mí» y el detalle de una propiedad.

## Dónde editar cada cosa

| Qué | Dónde |
| --- | --- |
| Número de WhatsApp, nombre del dueño, nombre de marca | `OWNER` en `src/data/properties.ts` |
| Correo de contacto, dominio, preguntas frecuentes | `src/data/site.ts` (el FAQ también alimenta los datos estructurados de Google) |
| Propiedades, precios y fotos | `src/data/properties.ts` |
| Datos legales (nombre, domicilio, fecha) | busca los textos entre corchetes `[ ... ]` en `public/aviso-de-privacidad.html` y `public/terminos-de-renta.html` |
| Imagen al compartir el enlace | `public/og.png` (1200×630) |

Los datos estructurados (JSON-LD) se generan solos en cada `npm run build` a partir de `src/data/`; no hay que editarlos a mano.

## Detalles útiles

- Los **Favoritos** se guardan en el navegador de cada visitante (no requieren cuenta).
- **Copiar enlace** genera una liga directa al espacio (`?espacio=id`) que abre su ficha automáticamente.
- En computadora la ficha se abre como ventana; en celular, como hoja que se desliza desde abajo.
