import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, Trash2, Plus, X } from 'lucide-react'
import { useContenido } from '../contenido/ContenidoContext'
import { medios, nuevaPublicacion } from '../contenido/ig'
import Foto from '../components/Foto'
import { Texto, Selector, Casilla, Medio } from './campos'
import './panelcuenta.css'

const PESTANAS = [['cuenta', 'Cuenta'], ['pub', 'Publicaciones'], ['ia', 'Chat con IA']]

// Editor de cuenta: tres pestañas, formularios en columnas y tira de publicaciones.
export default function PanelCuenta({ tab, nombreTab, lista, selId, setSelId, ver, cerrar }) {
  const { c, up } = useContenido()
  const [pest, setPest] = useState(selId ? 'pub' : 'cuenta')
  useEffect(() => { if (selId) setPest('pub') }, [selId])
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
  const anadir = () => { const n = nuevaPublicacion(tab); set('posts', [...posts, n]); setSelId(n.id) }
  const ctx = c.ia?.contexto || ''
  const cargar = async (ev) => {
    const f = ev.target.files?.[0]; ev.target.value = ''
    if (f) up(['ia', 'contexto'], `${ctx ? `${ctx}\n\n` : ''}${await f.text()}`.slice(0, 12000))
  }

  return (
    <aside className="igp" aria-label="Editor de la cuenta de Instagram" onClick={(e) => e.stopPropagation()}>
      <header className="igp-cab">
        <div><strong>Cuenta de Instagram</strong><small>Escribe sobre el teléfono o usa estos ajustes</small></div>
        <button type="button" className="adm-btn adm-primario" onClick={cerrar}>Listo</button>
      </header>
      <nav className="igp-tabs" role="tablist">
        {PESTANAS.map(([k, t]) => <button key={k} type="button" role="tab" aria-selected={pest === k} className={pest === k ? 'on' : ''} onClick={() => setPest(k)}>{t}</button>)}
      </nav>

      <div className="igp-cuerpo">
        {pest === 'cuenta' && (
          <>
            <section className="igp-tarjeta igp-cols">
              <div className="igp-col-avatar"><Medio etiqueta="Foto de perfil" valor={d.avatar} onChange={(v) => set('avatar', v)} aceptar="image/*" /></div>
              <div className="igp-col">
                <Texto etiqueta="Nombre de usuario" valor={(c.config.instagramUsuario || '').replace(/^@/, '')} onChange={(v) => up(['config', 'instagramUsuario'], `@${v.replace(/[^\w.]/g, '').toLowerCase()}`)} placeholder="kroma.co" ayuda="Se ve arriba del perfil, en el pie y en el cierre de la página." />
                <Texto etiqueta="Enlace del Instagram real" valor={c.config.instagramUrl} onChange={(v) => up(['config', 'instagramUrl'], v)} placeholder="https://www.instagram.com/tu_usuario/" />
              </div>
            </section>
            <section className="igp-tarjeta">
              <Casilla etiqueta="Abrir esta cuenta al tocar los botones de Instagram de la página" valor={d.popup !== false} onChange={(v) => set('popup', v)} />
            </section>
          </>
        )}

        {pest === 'pub' && (
          <>
            <section className="igp-tarjeta">
              <div className="igp-titulo"><strong>{nombreTab}</strong><button type="button" className="adm-btn adm-btn-suave" onClick={anadir}><Plus size={15} /> Añadir</button></div>
              <div className="igp-tira">
                {lista.map((x) => (
                  <button key={x.id} type="button" className={x.id === selId ? 'on' : ''} onClick={() => setSelId(x.id)} aria-label="Seleccionar publicación"><Foto src={medios(x)[0]} alt="" /></button>
                ))}
                {!lista.length && <p className="igp-nota">Aún no hay nada en «{nombreTab}». Toca «Añadir».</p>}
              </div>
              <p className="igp-nota">Cambia de pestaña en el teléfono para editar Reels, Reposts o Fijadas.</p>
            </section>

            {!p && <p className="igp-nota igp-centro">Selecciona una publicación para editarla.</p>}
            {p && (
              <>
                <div className="igp-acciones">
                  <button type="button" className="adm-btn adm-btn-suave" onClick={() => ver(p)}><Eye size={15} /> Ver</button>
                  <button type="button" className="adm-btn adm-btn-suave" onClick={() => mover(-1)} aria-label="Mover antes"><ArrowLeft size={15} /></button>
                  <button type="button" className="adm-btn adm-btn-suave" onClick={() => mover(1)} aria-label="Mover después"><ArrowRight size={15} /></button>
                  <button type="button" className="adm-btn adm-btn-suave igp-rojo" onClick={() => { if (window.confirm('¿Eliminar esta publicación?')) { set('posts', posts.filter((x) => x.id !== selId)); setSelId(null) } }}><Trash2 size={15} /> Eliminar</button>
                </div>

                <section className="igp-tarjeta igp-cols">
                  <div className="igp-col">
                    <Selector etiqueta="Tipo" valor={p.tipo || 'publicacion'} onChange={(v) => setP('tipo', v)} opciones={[['publicacion', 'Publicación (foto o video)'], ['reel', 'Reel (solo video)'], ['repost', 'Repost']]} />
                    {p.tipo === 'repost' && <Texto etiqueta="Cuenta original" valor={p.autor} onChange={(v) => setP('autor', v)} placeholder="usuario" />}
                  </div>
                  <div className="igp-col"><Casilla etiqueta="Fijada (aparece en «Fijadas»)" valor={p.fijado} onChange={(v) => setP('fijado', v)} /></div>
                </section>

                <section className="igp-tarjeta">
                  <div className="igp-titulo"><strong>Fotos o videos{ms.length > 1 ? ' (carrusel)' : ''}</strong><button type="button" className="adm-btn adm-btn-suave" onClick={() => setMs([...ms, null])}><Plus size={15} /> Añadir archivo</button></div>
                  <div className="igp-archivos">
                    {ms.map((m, k) => (
                      <div key={k} className="igp-archivo">
                        <Medio etiqueta={`Archivo ${k + 1}`} valor={m} aceptar={p.tipo === 'reel' ? 'video/*' : 'image/*,video/*'} onChange={(v) => setMs(ms.map((x, j) => (j === k ? v : x)))} />
                        <button type="button" className="igp-x" onClick={() => setMs(ms.filter((_, j) => j !== k))} aria-label={`Quitar archivo ${k + 1}`}><X size={14} /></button>
                      </div>
                    ))}
                  </div>
                  {p.tipo === 'reel' && <p className="igp-nota">Videos de Drive: se reproducen con su propio reproductor.</p>}
                </section>

                <section className="igp-tarjeta">
                  <Texto area etiqueta="Descripción" valor={p.descripcion} onChange={(v) => setP('descripcion', v)} />
                  <Texto etiqueta="Fecha (como se verá)" valor={p.fecha} onChange={(v) => setP('fecha', v)} placeholder="30 de julio de 2026" />
                  <div className="igp-nums">
                    <Texto etiqueta="Me gusta" valor={p.likes} onChange={(v) => setP('likes', v)} />
                    <Texto etiqueta="Comentarios" valor={p.comentarios} onChange={(v) => setP('comentarios', v)} />
                    <Texto etiqueta="Reposts" valor={p.reposts} onChange={(v) => setP('reposts', v)} />
                    <Texto etiqueta="Compartidos" valor={p.compartidos} onChange={(v) => setP('compartidos', v)} />
                  </div>
                </section>
              </>
            )}
          </>
        )}

        {pest === 'ia' && (
          <>
            <section className="igp-tarjeta igp-cols">
              <div className="igp-col"><Texto area etiqueta="Mensaje de bienvenida" valor={d.bienvenida} onChange={(v) => set('bienvenida', v)} /></div>
              <div className="igp-col"><Texto area etiqueta="Preguntas sugeridas (una por línea)" valor={(d.sugerencias || []).join('\n')} onChange={(v) => set('sugerencias', v.split('\n'))} /></div>
            </section>
            <section className="igp-tarjeta">
              <Texto area etiqueta="Información del evento para la IA" valor={ctx} onChange={(v) => up(['ia', 'contexto'], v.slice(0, 12000))} ayuda="Fecha, lugar, reglas, materiales, horarios, preguntas frecuentes. La IA solo responde con esto. Publica para aplicarlo." />
              <div className="igp-titulo"><label className="igp-archivo-ia">Cargar archivo (.txt, .md, .csv)<input type="file" accept=".txt,.md,.csv,.json,text/*" onChange={cargar} /></label><small>{ctx.length} / 12000</small></div>
            </section>
          </>
        )}
      </div>
    </aside>
  )
}
