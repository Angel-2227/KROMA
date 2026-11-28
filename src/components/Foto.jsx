import { useState } from 'react'

// Muestra la imagen si existe; si no, muestra el dibujo de respaldo (children).
export default function Foto({ src, alt = '', className, children }) {
  const [fallo, setFallo] = useState(false)
  if (!src || fallo) return children ?? null
  return <img src={src} alt={alt} className={className} onError={() => setFallo(true)} loading="lazy" />
}
