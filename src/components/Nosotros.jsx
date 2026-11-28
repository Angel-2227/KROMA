import { Megaphone, Users, Palette, MapPin, Sparkles } from 'lucide-react'
import { config } from '../data/config'
import Foto from './Foto'
import { EscenaStickers, Flor } from './Decor'

const hacemos = [
  [Megaphone, 'Campañas creativas'],
  [MapPin, 'Eventos en la calle'],
  [Users, 'Co-creación'],
  [Palette, 'Expresión visual'],
  [Sparkles, 'Experiencias culturales'],
]

export default function Nosotros() {
  return (
    <section className="seccion tarjeta-nosotros" id="nosotros" aria-labelledby="t-nosotros">
      <div className="nos-foto">
        <Foto src={config.imagenes?.nosotros} alt="Equipo y trazos de Kroma">
          <EscenaStickers />
        </Foto>
      </div>
      <div className="nos-texto">
        <h2 id="t-nosotros" className="titulo-bloque">Hola, somos <span>Kroma.</span></h2>
        <p className="nos-sub">Empresa creativa, artística y cultural</p>
        <p>
          Hacemos campañas y experiencias donde cualquiera puede expresarse. No imponemos una estética:
          lo que no le parezca «bonito» a todos también cuenta. Esta pared es nuestro proyecto de cierre
          de año, y Kroma sigue después de él.
        </p>
        <p className="firma">{config.equipo.join(' · ')}</p>
        <p className="nos-eslogan">{config.eslogan}</p>
      </div>
      <ul className="nos-lista">
        {hacemos.map(([Icono, t]) => (
          <li key={t}><span className="icono-circulo"><Icono size={20} strokeWidth={2.2} /></span>{t}</li>
        ))}
      </ul>
      <Flor color="#CA2F79" className="deco nos-flor" />
    </section>
  )
}
