# KROMA — Landing «Esta pared también es tuya»

Vite + React. Lista para GitHub y Cloudflare Pages.

## Correr en tu computador
```bash
npm install
npm run dev
```
Los comentarios con IA solo funcionan con las Pages Functions. Para probarlos en local:
```bash
cp .dev.vars.example .dev.vars   # pega tu GROQ_API_KEY
npm run build
npx wrangler pages dev dist
```
Sin llave, la página muestra comentarios de respaldo (`src/data/comentarios.js`).

## Qué editar (sin tocar componentes)
| Archivo | Contenido |
|---|---|
| `src/data/config.js` | Instagram (usuario y URL), fecha, hora, lugar, metas, fotos de hero y nosotros |
| `src/data/eventos.js` | Eventos próximos y realizados (hoy están como «Por definir») |
| `src/data/productos.js` | Cuaderno y stickers |
| `src/data/videos.js` | Videos: `mp4` en `public/videos/` o `youtube` con el id |
| `src/data/comentarios.js` | Comentarios de respaldo |

Fotos: guárdalas en `public/img/` y escribe la ruta, por ejemplo `/img/hero.jpg`. Si no hay foto, se ve el dibujo de respaldo.
`public/logo.png` es el logo con fondo transparente (sacado del PNG original); si tienen el SVG, reemplácenlo.

## Despliegue en Cloudflare Pages
1. Sube el repo a GitHub.
2. En Cloudflare: Workers & Pages → Create → Pages → conectar el repo.
3. Build command: `npm run build` · Output directory: `dist`.
4. En Settings → Variables and secrets agrega `GROQ_API_KEY` (como secreto).
   Opcional: `GROQ_MODEL`. Por defecto usa `openai/gpt-oss-20b`, porque `llama-3.1-8b-instant` fue retirado el 16 de agosto de 2026.
5. La carpeta `functions/` se despliega sola: `GET /api/comentarios`.

## Pendientes del brief
Fecha, hora y dirección · usuario real de Instagram · fotos y videos reales · eventos realizados · arte de productos.
