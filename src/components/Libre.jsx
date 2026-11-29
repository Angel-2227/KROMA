import Foto from './Foto'
import { seguro, esExterno } from '../contenido/util'

// Sección libre creada desde el panel: título, texto, imagen/video y un botón.
export default function Libre({ s }) {
  const href = seguro(s.botonUrl)
  return (
    <section className={`seccion panel libre libre-${s.fondo || 'papel'}`} id={`libre-${s.id}`} aria-label={s.titulo}>
      <div className="libre-texto">
        {s.titulo && <h2 className="titulo-bloque">{s.titulo}</h2>}
        {s.texto && <p className="libre-parrafo">{s.texto}</p>}
        {s.botonTexto && href !== '#' && (
          <a className="btn btn-primario" href={href} {...(esExterno(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {s.botonTexto}
          </a>
        )}
      </div>
      {s.media && (
        <div className="libre-media">
          <Foto src={s.media} alt={s.titulo} />
        </div>
      )}
    </section>
  )
}
