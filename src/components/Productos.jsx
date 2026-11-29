import { useContenido } from '../contenido/ContenidoContext'
import Foto from './Foto'
import { CuadernoArte, PackStickers, Asterisco } from './Decor'

export default function Productos() {
  const { c } = useContenido()
  return (
    <section className="seccion panel panel-cian" id="productos" aria-labelledby="t-productos">
      <div className="panel-cab">
        <h2 id="t-productos" className="titulo-bloque claro">{c.textos.productos.titulo}</h2>
        <Asterisco color="#fff" className="deco prod-asterisco" />
      </div>
      <div className="prod-grid">
        {c.productos.map((p, i) => (
          <article className="prod-card" key={`${p.id || i}`}>
            <div className="prod-arte">
              <Foto src={p.imagen} alt={p.nombre} className="prod-img">
                {p.tipo === 'cuaderno' ? <CuadernoArte /> : <PackStickers />}
              </Foto>
            </div>
            <h3>{p.nombre}</h3>
            <p>{p.detalle}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
