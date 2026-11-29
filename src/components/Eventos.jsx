import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useContenido } from '../contenido/ContenidoContext'
import { seguro, esExterno } from '../contenido/util'
import Foto from './Foto'
import { Flor, Asterisco } from './Decor'

const tinte = { magenta: '#F29BC0', cian: '#8FD4F2', lima: '#D9E68F' }

function Tarjeta({ e, instagram }) {
  const href = e.enlace ? seguro(e.enlace) : e.destacado ? '#participar' : seguro(instagram)
  return (
    <article className={`ev-card${e.destacado ? ' ev-destacado' : ''}`}>
      <p className="ev-cat">{e.categoria}</p>
      <h3>{e.titulo}</h3>
      <p className="ev-sub">{e.subtitulo}</p>
      <div className="ev-portada" style={{ background: tinte[e.color] || tinte.magenta }}>
        <Foto src={e.imagen} alt={e.titulo} className="ev-img">
          <Flor color="rgba(255,255,255,.65)" className="ev-flor" />
          <Asterisco color="#0F0F0F" className="ev-asterisco" />
        </Foto>
        {e.fecha && <span className="ev-fecha">{e.fecha}</span>}
        <a className="ev-flecha" href={href} aria-label={`${e.titulo}: ver más`} {...(esExterno(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <ArrowUpRight size={20} />
        </a>
      </div>
    </article>
  )
}

export default function Eventos() {
  const { c } = useContenido()
  const t = c.textos.eventos
  const [vista, setVista] = useState('proximos')
  const lista = c.eventos[vista] || []
  return (
    <section className="seccion panel panel-magenta" id="eventos" aria-labelledby="t-eventos">
      <div className="panel-cab">
        <h2 id="t-eventos" className="titulo-bloque claro">{t.titulo}</h2>
        <div className="pildoras" role="tablist" aria-label="Tipo de eventos">
          {[['proximos', t.proximos], ['realizados', t.realizados]].map(([id, txt]) => (
            <button key={id} role="tab" id={`tab-${id}`} aria-selected={vista === id} aria-controls="lista-eventos" onClick={() => setVista(id)}>
              {txt}
            </button>
          ))}
        </div>
      </div>
      <div id="lista-eventos" role="tabpanel" aria-labelledby={`tab-${vista}`} className="ev-grid entra" key={vista}>
        {lista.map((e, i) => <Tarjeta key={`${e.id || i}`} e={e} instagram={c.config.instagramUrl} />)}
        {!lista.length && <p className="ev-vacio">Aún no hay eventos aquí.</p>}
      </div>
    </section>
  )
}
