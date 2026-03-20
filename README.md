## App Torneos – React desde cero

Este proyecto ahora está configurado como una **SPA en React + Vite**, partiendo desde cero.

### Scripts disponibles

- `npm run dev`: levanta el servidor de desarrollo en `http://localhost:5173`
- `npm run build`: genera la build de producción
- `npm run preview`: sirve la build generada para probar producción en local

### Estructura básica

- `index.html`: punto de entrada HTML
- `src/main.tsx`: monta React en el DOM
- `src/App.tsx`: componente raíz de la aplicación

### Primeros pasos

1. Instala dependencias:

   ```bash
   npm install
   ```

2. Arranca el entorno de desarrollo:

   ```bash
   npm run dev
   ```

3. Abre `src/App.tsx` y empieza a crear tu lógica de torneos, equipos, partidos, etc.

### Instalar como app (PWA) en el móvil o PC

La build de producción incluye **manifest + service worker** (Vite PWA). En el navegador:

- **Chrome / Edge (Android o escritorio):** menú ⋮ → **Instalar aplicación** / **Instalar App Torneos**.
- **Safari (iPhone):** compartir → **Añadir a la pantalla de inicio**.

Requisito: la app debe servirse por **HTTPS** (en local, `npm run preview` también sirve para probar).

### Publicar en un dominio con GitHub

1. Crea un repositorio en GitHub y sube el código (`git init`, `git remote add`, `git push`).
2. En **Vercel**, **Netlify** o **Cloudflare Pages**:
   - Conecta el repositorio.
   - **Build command:** `npm run build`
   - **Output / Publish directory:** `dist`
3. Asocia tu dominio en el panel del hosting (DNS: CNAME o A según indiquen).

> **Nota:** La instalación PWA requiere **HTTPS** en producción; los hosts anteriores lo dan por defecto.

### Probar la PWA en local

```bash
npm run build
npm run preview
```

Abre la URL que muestre (p. ej. `http://localhost:4173`) y busca la opción de instalar en el navegador.
