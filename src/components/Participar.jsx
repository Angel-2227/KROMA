import { MapPin, Brush, Palette, Package, Smile, StickyNote } from 'lucide-react'
import { config } from '../data/config'
import { Flor } from './Decor'

const pasos = [
  [MapPin, 'Llega a la calle', 'Te avisamos el punto exacto por Instagram.'],
  [Brush, 'Elige tu espacio', 'Una parte de la pared es tuya.'],
  [Palette, 'Crea a tu manera', 'Sin talleres ni temática obligatoria.'],
  [Package, 'Materiales incluidos', 'Kroma pone todo lo que necesitas.'],
  [Smile, 'Sin experiencia', 'No necesitas saber pintar.'],
  [StickyNote, 'Pega tu sticker', 'Deja tu marca en la calle.'],
]
const tintes = ['#F8DCE8', '#D6EFFA', '#EAF1C4', '#FBE3C4']

export default function Participar() {
  const e = config.evento
  return (
    <section className="seccion participar" id="participar" aria-labelledby="t-participar">
      <div className="part-izq">
        <h2 id="t-participar" className="titulo-bloque">Cómo participar</h2>
        <ul className="part-lista">
          {pasos.map(([Icono, t, d]) => (
            <li key={t}>
              <span className="icono-circulo"><Icono size={20} strokeWidth={2.2} /></span>
              <div><strong>{t}</strong><span>{d}</span></div>
            </li>
          ))}
        </ul>
        <dl className="part-datos">
          <div><dt>Fecha</dt><dd>{e.fecha}</dd></div>
          <div><dt>Hora</dt><dd>{e.hora}</dd></div>
          <div><dt>Lugar</dt><dd>{e.lugar}. {e.direccion}.</dd></div>
          <div><dt>Duración</dt><dd>{e.duracion}</dd></div>
        </dl>
      </div>
      <div className="part-der">
        <h2 className="titulo-bloque rosa">Metas del evento</h2>
        <div className="metas">
          {config.metas.map((m, i) => (
            <div className="meta" key={m.etiqueta} style={{ background: tintes[i % tintes.length] }}>
              <b>{m.valor}</b>
              <span>{m.etiqueta}</span>
            </div>
          ))}
        </div>
        <Flor color="#BDD257" className="deco part-flor" />
      </div>
    </section>
  )
}
