import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { config } from '../data/config'
import { proximos, realizados } from '../data/eventos'
import Foto from './Foto'
import { Flor, Asterisco } from './Decor'

const tinte = { magenta: '#F29BC0', cian: '#8FD4F2', lima: '#D9E68F' }

function Tarjeta({ e }) {
  const href = e.destacado ? '#participar' : config.instagramUrl
  const externo = !e.destacado
  return (
    <article className={`ev-card${e.destacado ? ' ev-destacado' : ''}`}>
      <p className="ev-cat">{e.categoria}</p>
      <h3>{e.titulo}</h3>
      <p className="ev-sub">{e.subtitulo}</p>
      <div className="ev-portada" style={{ background: tinte[e.color] }}>
        <Foto src={e.imagen} alt={e.titulo} className="ev-img">
          <Flor color="rgba(255,255,255,.65)" className="ev-flor" />
          <Asterisco color="#0F0F0F" className="ev-asterisco" />
        </Foto>
        <span className="ev-fecha">{e.fecha}</span>
        <a
          className="ev-flecha"
          href={href}
          aria-label={`${e.titulo}: ${e.destacado ? 'cómo participar' : 'ver en Instagram'}`}
          {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <ArrowUpRight size={20} />
        </a>
      </div>
    </article>
  )
}

export default function Eventos() {
  const [vista, setVista] = useState('proximos')
  const lista = vista === 'proximos' ? proximos : realizados
  return (
    <section className="seccion panel panel-magenta" id="eventos" aria-labelledby="t-eventos">
      <div className="panel-cab">
        <h2 id="t-eventos" className="titulo-bloque claro">Eventos</h2>
        <div className="pildoras" role="tablist" aria-label="Tipo de eventos">
          {[['proximos', 'Próximos'], ['realizados', 'Realizados']].map(([id, t]) => (
            <button key={id} role="tab" id={`tab-${id}`} aria-selected={vista === id} aria-controls="lista-eventos" onClick={() => setVista(id)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div id="lista-eventos" role="tabpanel" aria-labelledby={`tab-${vista}`} className="ev-grid entra" key={vista}>
        {lista.map((e) => <Tarjeta key={e.id} e={e} />)}
      </div>
    </section>
  )
}
