import { MapPin, Brush, Palette, Package, Smile, StickyNote } from 'lucide-react'
import { useContenido } from '../contenido/ContenidoContext'
import { Flor } from './Decor'

const ICONOS = [MapPin, Brush, Palette, Package, Smile, StickyNote]
const tintes = ['#F8DCE8', '#D6EFFA', '#EAF1C4', '#FBE3C4']

export default function Participar() {
  const { c } = useContenido()
  const t = c.textos.participar
  const e = c.config.evento
  return (
    <section className="seccion participar" id="participar" aria-labelledby="t-participar">
      <div className="part-izq">
        <h2 id="t-participar" className="titulo-bloque">{t.titulo}</h2>
        <ul className="part-lista">
          {t.pasos.map((p, i) => {
            const Icono = ICONOS[i % ICONOS.length]
            return (
              <li key={`${p.titulo}-${i}`}>
                <span className="icono-circulo"><Icono size={20} strokeWidth={2.2} /></span>
                <div><strong>{p.titulo}</strong><span>{p.detalle}</span></div>
              </li>
            )
          })}
        </ul>
        <dl className="part-datos">
          <div><dt>Fecha</dt><dd>{e.fecha}</dd></div>
          <div><dt>Hora</dt><dd>{e.hora}</dd></div>
          <div><dt>Lugar</dt><dd>{e.lugar}. {e.direccion}.</dd></div>
          <div><dt>Duración</dt><dd>{e.duracion}</dd></div>
        </dl>
      </div>
      <div className="part-der">
        <h2 className="titulo-bloque rosa">{t.tituloMetas}</h2>
        <div className="metas">
          {c.config.metas.map((m, i) => (
            <div className="meta" key={`${m.etiqueta}-${i}`} style={{ background: tintes[i % tintes.length] }}>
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
