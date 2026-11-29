# KROMA — Landing «Esta pared también es tuya»

Vite + React. Lista para GitHub y Cloudflare Pages.

## Correr en tu computador
```bash
npm install
npm run dev
```
Las Pages Functions (comentarios con IA y panel de admin) se prueban con:
```bash
cp .dev.vars.example .dev.vars   # pega GROQ_API_KEY, ADMIN_USERS y SESSION_SECRET
npm run pages:dev                # http://localhost:8788 con KV y R2 simulados
```
Sin llave, la página muestra comentarios de respaldo (`src/data/comentarios.js`).

## Panel de administración (oculto)
**Entrar:** baja al pie de la página y toca **tres veces seguidas el logo pequeño**. Aparece el login; después, el panel.
**Qué se puede hacer:** ordenar, ocultar y añadir secciones libres · editar todos los textos · eventos próximos y realizados · productos · videos (subir MP4 o pegar YouTube) · foto/video del inicio y de «nosotros» · comentarios (IA, manuales o mezcla) · Instagram, fecha, hora, lugar y metas · biblioteca de archivos subidos. «Vista previa» muestra los cambios sin publicar; «Publicar» los guarda; «Deshacer último» vuelve a la versión anterior.

**Cómo funciona:** el contenido por defecto vive en `src/data/*` y `src/contenido/defaults.js`. Lo que edites en el panel se guarda en **Cloudflare KV** y se superpone a esos valores. Los archivos subidos van a **Cloudflare R2** y se sirven en `/media/...`.

### Configuración en Cloudflare (una sola vez)
1. **KV:** Storage & databases → KV → Create namespace (`kroma-contenido`).
2. **R2:** Storage & databases → R2 → Create bucket (`kroma-medios`). R2 pide tarjeta, pero el plan gratuito (10 GB) alcanza de sobra.
3. En tu proyecto de Pages → Settings → **Bindings** → añade:
   - KV namespace: variable `CONTENT` → el namespace del paso 1.
   - R2 bucket: variable `MEDIA` → el bucket del paso 2.
4. Settings → **Variables and secrets** (tipo *Secret*): `ADMIN_USERS`, `SESSION_SECRET` y `GROQ_API_KEY`. Los valores de las cuentas están en el archivo privado `CLAVES-KROMA-PRIVADO.txt`, que **no** debe subirse a GitHub.
5. Vuelve a desplegar (Deployments → Retry) para que tome los cambios.

Sin KV/R2 la página funciona igual con el contenido por defecto; solo el panel avisará que falta configurar.

### Notas
- Videos: máximo **95 MB** por archivo (límite de las Pages Functions). Para más, comprime con HandBrake o pega un enlace de YouTube.
- Las sesiones duran 12 horas. Para cambiar una clave, edita `ADMIN_USERS` en Cloudflare y vuelve a desplegar.
- La seguridad es del lado del servidor: contraseñas solo en variables secretas, cookie firmada `HttpOnly`/`SameSite=Strict`, y todas las escrituras exigen sesión.
- Quien conozca el gesto de los tres toques solo verá el login: sin cuenta no puede cambiar nada.

## Qué editar sin el panel (opcional)
| Archivo | Contenido |
|---|---|
| `src/data/config.js` | Instagram, fecha, hora, lugar, metas |
| `src/data/eventos.js`, `productos.js`, `videos.js`, `comentarios.js` | Valores iniciales |
| `src/contenido/defaults.js` | Todos los textos iniciales |

## Despliegue
Repo en GitHub → Cloudflare Pages. Build command `npm run build`, output `dist`. La carpeta `functions/` se despliega sola.

## Pendientes del brief
Fecha, hora y dirección · usuario real de Instagram · fotos y videos reales · eventos realizados · arte de productos.
