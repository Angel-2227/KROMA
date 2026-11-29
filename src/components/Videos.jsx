import { Play } from 'lucide-react'
import { useContenido } from '../contenido/ContenidoContext'
import { esVideo, medioSeguro, idYoutube, idDrive } from '../contenido/util'

const fondos = { magenta: '#F29BC0', cian: '#8FD4F2', lima: '#D9E68F' }

function Reproductor({ v }) {
  const src = medioSeguro(v.src)
  const poster = medioSeguro(v.poster) || undefined
  const id = v.tipo === 'youtube' ? idYoutube(v.src) : null
  const idD = v.tipo === 'drive' ? idDrive(v.src) : null
  if (idD) {
    return <iframe src={`https://drive.google.com/file/d/${idD}/preview`} title={v.titulo} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
  }
  if (id) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`}
        title={v.titulo}
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    )
  }
  if (src && (v.tipo === 'mp4' || esVideo(src))) {
    return <video src={src} poster={poster} controls playsInline preload="metadata" />
  }
  return (
    <div className="vid-vacio">
      <span className="vid-play"><Play size={30} fill="currentColor" /></span>
      <span className="vid-pronto">Video pronto</span>
    </div>
  )
}

export default function Videos() {
  const { c } = useContenido()
  return (
    <section className="seccion" id="videos" aria-labelledby="t-videos">
      <h2 id="t-videos" className="titulo-bloque">{c.textos.videos.titulo}</h2>
      <div className="vid-fila">
        {c.videos.map((v, i) => (
          <figure className="vid-card" key={`${v.id || i}`}>
            <div className="vid-marco" style={{ background: fondos[v.color] || fondos.magenta }}>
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
