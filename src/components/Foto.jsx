import { useState } from 'react'
import { esVideo, medioSeguro } from '../contenido/util'

// Muestra imagen, video (loop, sin sonido) o YouTube («youtube:ID») si existe;
// si no existe o falla, muestra el dibujo de respaldo (children).
export default function Foto({ src, alt = '', className, children }) {
  const [fallo, setFallo] = useState(false)
  const url = medioSeguro(src)
  if (!url || fallo) return children ?? null
  if (url.startsWith('youtube:')) {
    return (
      <iframe
        className={className}
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(url.slice(8))}`}
        title={alt || 'Video'}
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
        style={{ border: 0, width: '100%', height: '100%', aspectRatio: '16 / 9' }}
      />
    )
  }
  if (esVideo(url)) {
    return <video src={url} className={className} autoPlay muted loop playsInline preload="metadata" onError={() => setFallo(true)} aria-label={alt} />
  }
  return <img src={url} alt={alt} className={className} onError={() => setFallo(true)} loading="lazy" />
}
