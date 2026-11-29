import { useContenido } from '../contenido/ContenidoContext'
import { medios } from '../contenido/ig'
import { Texto, Selector, Casilla, Medio } from './campos'

// Panel de «Cuenta de Instagram»: lo que no se edita directamente sobre el teléfono.
export default function PanelCuenta({ tab, nombreTab, lista, selId, setSelId, ver, cerrar }) {
  const { c, up } = useContenido()
  const d = c.instagram || {}
  const posts = d.posts || []
  const i = posts.findIndex((p) => p.id === selId)
  const p = posts[i]
  const set = (k, v) => up(['instagram', k], v)
  const setP = (k, v) => up(['instagram', 'posts', i, k], v)
  const ms = p ? medios(p) : []
  const setMs = (n) => up(['instagram', 'posts', i], { ...p, medios: n, media: undefined })
  const mover = (dir) => {
    const otro = lista[lista.findIndex((x) => x.id === selId) + dir]
    if (!otro) return
    const j = posts.findIndex((x) => x.id === otro.id)
    const n = [...posts]; [n[i], n[j]] = [n[j], n[i]]; set('posts', n)
  }
  const ctx = c.ia?.contexto || ''
  const cargar = async (ev) => {
    const f = ev.target.files?.[0]; ev.target.value = ''
    if (f) up(['ia', 'contexto'], `${ctx ? `${ctx}\n\n` : ''}${await f.text()}`.slice(0, 12000))
  }
  return (
    <aside className="ig-panel" aria-label="Editor de la cuenta de Instagram" onClick={(e) => e.stopPropagation()}>
      <header><strong>Cuenta de Instagram</strong><button type="button" className="adm-btn adm-primario" onClick={cerrar}>Listo</button></header>
      <p className="ig-ayuda">Toca el nombre, la biografía y los números del teléfono para escribir. Toca una publicación para editarla o «+» para añadir.</p>

      <details open>
        <summary>Cuenta</summary>
        <Texto etiqueta="Nombre de usuario" valor={(c.config.instagramUsuario || '').replace(/^@/, '')} onChange={(v) => up(['config', 'instagramUsuario'], `@${v.replace(/[^\w.]/g, '').toLowerCase()}`)} placeholder="kroma.co" ayuda="Es el que se ve arriba del perfil y en el pie de la página." />
        <Texto etiqueta="Enlace del Instagram real" valor={c.config.instagramUrl} onChange={(v) => up(['config', 'instagramUrl'], v)} placeholder="https://www.instagram.com/tu_usuario/" />
        <Medio etiqueta="Foto de perfil" valor={d.avatar} onChange={(v) => set('avatar', v)} aceptar="image/*" />
        <Casilla etiqueta="Abrir esta cuenta al tocar los botones de Instagram de la página" valor={d.popup !== false} onChange={(v) => set('popup', v)} />
      </details>

      <details open>
        <summary>{p ? `Publicación seleccionada (${nombreTab})` : `Publicaciones: ${nombreTab}`}</summary>
        {!p && <p className="ig-ayuda">Toca una publicación de la cuadrícula para editarla.</p>}
        {p && (
          <>
            <div className="adm-fila">
              <button type="button" className="adm-btn adm-btn-suave" onClick={() => ver(p)}>Ver como publicación</button>
              <button type="button" className="adm-btn adm-btn-suave" onClick={() => mover(-1)} aria-label="Mover antes">←</button>
              <button type="button" className="adm-btn adm-btn-suave" onClick={() => mover(1)} aria-label="Mover después">→</button>
              <button type="button" className="adm-btn adm-btn-suave" onClick={() => { if (window.confirm('¿Eliminar esta publicación?')) { set('posts', posts.filter((x) => x.id !== selId)); setSelId(null) } }}>Eliminar</button>
            </div>
            <Selector etiqueta="Tipo" valor={p.tipo || 'publicacion'} onChange={(v) => setP('tipo', v)} opciones={[['publicacion', 'Publicación (foto o video)'], ['reel', 'Reel (solo video)'], ['repost', 'Repost']]} />
            <Casilla etiqueta="Fijada (aparece en «Fijadas»)" valor={p.fijado} onChange={(v) => setP('fijado', v)} />
            {p.tipo === 'repost' && <Texto etiqueta="Cuenta original" valor={p.autor} onChange={(v) => setP('autor', v)} placeholder="usuario" />}
            <strong>Fotos o videos {ms.length > 1 ? '(carrusel)' : ''}</strong>
            {ms.map((m, k) => (
              <div key={k}>
                <Medio etiqueta={`Archivo ${k + 1}`} valor={m} aceptar={p.tipo === 'reel' ? 'video/*' : 'image/*,video/*'} onChange={(v) => setMs(ms.map((x, j) => (j === k ? v : x)))} ayuda={p.tipo === 'reel' ? 'Videos de Drive: se reproducen con su reproductor.' : undefined} />
                <button type="button" className="adm-btn adm-btn-suave" onClick={() => setMs(ms.filter((_, j) => j !== k))}>Quitar archivo {k + 1}</button>
              </div>
            ))}
            <button type="button" className="adm-btn adm-btn-suave" onClick={() => setMs([...ms, null])}>Añadir foto o video</button>
            <Texto area etiqueta="Descripción" valor={p.descripcion} onChange={(v) => setP('descripcion', v)} />
            <Texto etiqueta="Fecha (como se verá)" valor={p.fecha} onChange={(v) => setP('fecha', v)} placeholder="30 de julio de 2026" />
            <Texto etiqueta="Me gusta" valor={p.likes} onChange={(v) => setP('likes', v)} />
            <Texto etiqueta="Comentarios" valor={p.comentarios} onChange={(v) => setP('comentarios', v)} />
            <Texto etiqueta="Reposts" valor={p.reposts} onChange={(v) => setP('reposts', v)} />
            <Texto etiqueta="Compartidos" valor={p.compartidos} onChange={(v) => setP('compartidos', v)} />
          </>
        )}
      </details>

      <details>
        <summary>Chat con IA (mensajes)</summary>
        <Texto area etiqueta="Mensaje de bienvenida" valor={d.bienvenida} onChange={(v) => set('bienvenida', v)} />
        <Texto area etiqueta="Preguntas sugeridas (una por línea)" valor={(d.sugerencias || []).join('\n')} onChange={(v) => set('sugerencias', v.split('\n'))} />
        <Texto area etiqueta="Información del evento para la IA" valor={ctx} onChange={(v) => up(['ia', 'contexto'], v.slice(0, 12000))} ayuda="Fecha, lugar, reglas, materiales, horarios, preguntas frecuentes. La IA solo responde con esto. Publica para aplicarlo." />
        <label className="adm-campo"><span>O carga un archivo (.txt, .md, .csv)</span><input type="file" accept=".txt,.md,.csv,.json,text/*" onChange={cargar} /></label>
        <small>{ctx.length} / 12000 caracteres</small>
      </details>
    </aside>
  )
}
