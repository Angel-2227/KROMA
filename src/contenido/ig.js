import { Grid3x3, Clapperboard, Repeat2, Pin } from 'lucide-react'

export const TABS = [['publicacion', Grid3x3, 'Publicaciones'], ['reel', Clapperboard, 'Reels'], ['repost', Repeat2, 'Reposts'], ['fijadas', Pin, 'Fijadas']]
export const medios = (p) => p.medios || (p.media ? [p.media] : [])
export const num = (x) => parseInt(String(x ?? '').replace(/\D/g, ''), 10) || 0
export const fmt = (n) => n.toLocaleString('es-CO')
// Publicaciones: las fijadas primero. Reels y reposts por su tipo. Fijadas: todo lo fijado.
export function filtrar(posts, t) {
  if (t === 'fijadas') return posts.filter((p) => p.fijado)
  const l = posts.filter((p) => (p.tipo || 'publicacion') === t)
  return t === 'publicacion' ? [...l.filter((p) => p.fijado), ...l.filter((p) => !p.fijado)] : l
}
export const nuevaPublicacion = (tab) => ({
  id: Math.random().toString(36).slice(2, 8), tipo: tab === 'fijadas' ? 'publicacion' : tab, fijado: tab === 'fijadas',
  medios: [], descripcion: '', fecha: '', likes: '0', comentarios: '0', reposts: '0', compartidos: '0', autor: '',
})
