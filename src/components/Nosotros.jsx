import { Megaphone, Users, Palette, MapPin, Sparkles } from 'lucide-react'
import { useContenido } from '../contenido/ContenidoContext'
import Foto from './Foto'
import { EscenaStickers, Flor } from './Decor'

const ICONOS = [Megaphone, MapPin, Users, Palette, Sparkles]

export default function Nosotros() {
  const { c } = useContenido()
  const t = c.textos.nosotros
  return (
    <section className="seccion tarjeta-nosotros" id="nosotros" aria-labelledby="t-nosotros">
      <div className="nos-foto">
        <Foto src={c.config.imagenes?.nosotros} alt="Equipo y trazos de Kroma">
          <EscenaStickers />
        </Foto>
      </div>
      <div className="nos-texto">
        <h2 id="t-nosotros" className="titulo-bloque">{t.titulo}</h2>
        <p className="nos-sub">{t.subtitulo}</p>
        <p className="libre-parrafo">{t.parrafo}</p>
        <p className="firma">{t.firma}</p>
        <p className="nos-eslogan">{t.eslogan}</p>
      </div>
      <ul className="nos-lista">
        {t.lista.filter(Boolean).map((txt, i) => {
          const Icono = ICONOS[i % ICONOS.length]
          return <li key={`${txt}-${i}`}><span className="icono-circulo"><Icono size={20} strokeWidth={2.2} /></span>{txt}</li>
        })}
      </ul>
      <Flor color="#CA2F79" className="deco nos-flor" />
    </section>
  )
}
