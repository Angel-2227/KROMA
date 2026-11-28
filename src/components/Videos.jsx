import { Play } from 'lucide-react'
import { videos } from '../data/videos'

const fondos = { magenta: '#F29BC0', cian: '#8FD4F2', lima: '#D9E68F' }

function Reproductor({ v }) {
  if (v.tipo === 'mp4' && v.src) {
    return <video src={v.src} poster={v.poster || undefined} controls playsInline preload="metadata" />
  }
  if (v.tipo === 'youtube' && v.src) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${v.src}`}
        title={v.titulo}
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    )
  }
  return (
    <div className="vid-vacio">
      <span className="vid-play"><Play size={30} fill="currentColor" /></span>
      <span className="vid-pronto">Video pronto</span>
    </div>
  )
}

export default function Videos() {
  return (
    <section className="seccion" id="videos" aria-labelledby="t-videos">
      <h2 id="t-videos" className="titulo-bloque">Mira antes de llegar</h2>
      <div className="vid-fila">
        {videos.map((v) => (
          <figure className="vid-card" key={v.id}>
            <div className="vid-marco" style={{ background: fondos[v.color] }}>
              <Reproductor v={v} />
            </div>
            <figcaption>
              <strong>{v.titulo}</strong>
              <span>{v.detalle}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
