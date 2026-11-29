// Fusión de contenido y saneo de enlaces/medios que vienen del panel.
const esObjeto = (x) => x && typeof x === 'object' && !Array.isArray(x)

export function fusionar(base, extra) {
  if (!esObjeto(base) || !esObjeto(extra)) return extra === undefined ? base : extra
  const salida = { ...base }
  for (const k of Object.keys(extra)) salida[k] = k in base ? fusionar(base[k], extra[k]) : extra[k]
  return salida
}

export function setIn(obj, ruta, valor) {
  if (!ruta.length) return valor
  const [k, ...resto] = ruta
  const copia = Array.isArray(obj) ? [...obj] : { ...obj }
  copia[k] = setIn(obj?.[k], resto, valor)
  return copia
}

// Solo https, rutas del propio sitio, anclas y mailto.
export const seguro = (url) => (typeof url === 'string' && /^(https?:\/\/|\/(?!\/)|#|mailto:)/i.test(url.trim()) ? url.trim() : '#')
export const esExterno = (url) => /^https?:\/\//i.test(url || '')
export const medioSeguro = (src) =>
  typeof src === 'string' && /^(https:\/\/|\/(?!\/)|youtube:)/i.test(src.trim()) ? src.trim() : null
export const esVideo = (src) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src || '')

// Acepta el id o cualquier enlace de YouTube y devuelve el id de 11 caracteres.
export function idYoutube(texto) {
  const t = String(texto || '').trim()
  const m = t.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)
  if (m) return m[1]
  return /^[\w-]{11}$/.test(t) ? t : null
}
