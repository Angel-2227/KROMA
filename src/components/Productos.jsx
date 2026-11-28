import { productos } from '../data/productos'
import Foto from './Foto'
import { CuadernoArte, PackStickers, Asterisco } from './Decor'

export default function Productos() {
  return (
    <section className="seccion panel panel-cian" id="productos" aria-labelledby="t-productos">
      <div className="panel-cab">
        <h2 id="t-productos" className="titulo-bloque claro">Productos</h2>
        <Asterisco color="#fff" className="deco prod-asterisco" />
      </div>
      <div className="prod-grid">
        {productos.map((p) => (
          <article className="prod-card" key={p.id}>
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
