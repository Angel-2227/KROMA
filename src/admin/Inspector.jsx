import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useContenido } from '../contenido/ContenidoContext'
import { getIn } from '../contenido/util'
import { Texto, Selector, Casilla, Medio } from './campos'
import { Comentarios, Datos, COLORES, FONDOS } from './pestanas'

const TIPOS_DIBUJO = [['cuaderno', 'Cuaderno'], ['stickers', 'Stickers'], ['otro', 'Stickers (genérico)']]

function FormaEvento({ it, set }) {
  return (
    <>
      <Medio etiqueta="Foto o video de portada" valor={it.imagen} onChange={(v) => set('imagen', v)} />
      <Selector etiqueta="Color de la tarjeta" valor={it.color} onChange={(v) => set('color', v)} opciones={COLORES} />
      <Texto etiqueta="Enlace de la flecha (opcional)" valor={it.enlace} onChange={(v) => set('enlace', v)} placeholder="https://… (vacío: Instagram o «Cómo participar»)" />
      <Casilla etiqueta="Tarjeta grande (destacado)" valor={it.destacado} onChange={(v) => set('destacado', v)} />
    </>
  )
}

function FormaProducto({ it, set }) {
  return (
    <>
      <Medio etiqueta="Foto del producto" valor={it.imagen} onChange={(v) => set('imagen', v)} aceptar="image/*" ayuda="Sin foto se muestra un dibujo." />
      <Selector etiqueta="Dibujo si no hay foto" valor={it.tipo} onChange={(v) => set('tipo', v)} opciones={TIPOS_DIBUJO} />
    </>
  )
}

function FormaVideo({ it, set }) {
  const tipo = it.tipo || 'drive'
  return (
    <>
      <Selector etiqueta="Dónde está el video" valor={tipo} onChange={(v) => set('tipo', v)} opciones={[['drive', 'Google Drive (enlace)'], ['youtube', 'YouTube (enlace o id)'], ['mp4', 'Enlace directo a un MP4']]} />
      {tipo === 'drive' && <Texto etiqueta="Enlace de Google Drive" valor={it.src} onChange={(v) => set('src', v)} placeholder="https://drive.google.com/file/d/…/view" ayuda="En Drive: Compartir → Acceso general → «Cualquier persona con el enlace» (Lector)." />}
      {tipo === 'youtube' && <Texto etiqueta="Enlace o id de YouTube" valor={it.src} onChange={(v) => set('src', v)} placeholder="https://youtu.be/…" />}
      {tipo === 'mp4' && (
        <>
          <Medio etiqueta="Video (enlace https)" valor={it.src} onChange={(v) => set('src', v)} aceptar="video/*" ayuda="Debe ser un enlace directo a un archivo de video." />
          <Medio etiqueta="Imagen de portada (opcional)" valor={it.poster} onChange={(v) => set('poster', v)} aceptar="image/*" />
        </>
      )}
      <Selector etiqueta="Color de fondo" valor={it.color} onChange={(v) => set('color', v)} opciones={COLORES} />
    </>
  )
}

function FormaExtra({ it, set }) {
  return (
    <>
      <Medio etiqueta="Imagen o video" valor={it.media} onChange={(v) => set('media', v)} />
      <Texto etiqueta="Enlace del botón" valor={it.botonUrl} onChange={(v) => set('botonUrl', v)} placeholder="https://…" ayuda="El texto del botón se escribe directamente en la página." />
      <Selector etiqueta="Color de fondo" valor={it.fondo} onChange={(v) => set('fondo', v)} opciones={FONDOS} />
    </>
  )
}

const FORMAS = {
  evento: ['Evento', FormaEvento],
  producto: ['Producto', FormaProducto],
  video: ['Video', FormaVideo],
  extra: ['Sección libre', FormaExtra],
}

export default function Inspector() {
  const { c, up, sel, setSel } = useContenido()
  const item = sel?.tipo === 'item' ? getIn(c, sel.r) : null
  const perdido = sel?.tipo === 'item' && !item
  useEffect(() => { if (perdido) setSel(null) }, [perdido, setSel])
  if (!sel || perdido) return null

  let titulo = ''
  let cuerpo = null
  if (sel.tipo === 'medio') {
    titulo = sel.etiqueta || 'Foto o video'
    cuerpo = <Medio etiqueta="Enlace" valor={getIn(c, sel.r)} onChange={(v) => up(sel.r, v)} aceptar={sel.aceptar} />
  } else if (sel.tipo === 'item') {
    const [nombre, Forma] = FORMAS[sel.forma]
    titulo = nombre
    cuerpo = <Forma it={item} set={(k, v) => up([...sel.r, k], v)} />
  } else if (sel.forma === 'datos') {
    titulo = 'Datos del evento, Instagram y metas'
    cuerpo = <Datos c={c} up={up} />
  } else if (sel.forma === 'comentarios') {
    titulo = 'Comentarios'
    cuerpo = (
      <>
        <Texto etiqueta="Texto del campo de comentario" valor={c.textos.comunidad.placeholder} onChange={(v) => up(['textos', 'comunidad', 'placeholder'], v)} />
        <Comentarios c={c} up={up} />
      </>
    )
  }
  return (
    <aside className="ed-ui adm-inspector" aria-label={`Opciones: ${titulo}`}>
      <header>
        <strong>{titulo}</strong>
        <button type="button" className="adm-icono" onClick={() => setSel(null)} aria-label="Cerrar"><X size={16} /></button>
      </header>
      <div className="adm-cuerpo">{cuerpo}</div>
    </aside>
  )
}
