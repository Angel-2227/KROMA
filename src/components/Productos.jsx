import { useContenido } from '../contenido/ContenidoContext'
import Foto from './Foto'
import { CuadernoArte, PackStickers, Asterisco } from './Decor'
import { E } from '../editor/E'
import { BarraItem, BotonAgregar } from '../editor/Controles'

export default function Productos() {
  const { c } = useContenido()
  return (
    <section className="seccion panel panel-cian" id="productos" aria-labelledby="t-productos">
      <div className="panel-cab">
        <E as="h2" id="t-productos" className="titulo-bloque claro" r={['textos', 'productos', 'titulo']} />
        <Asterisco color="#fff" className="deco prod-asterisco" />
      </div>
      <div className="prod-grid">
        {c.productos.map((p, i) => (
          <article className="prod-card" key={`${p.id || i}`} data-item>
            <BarraItem lista={['productos']} i={i} forma="producto" />
            <div className="prod-arte">
              <Foto r={['productos', i, 'imagen']} aceptar="image/*" src={p.imagen} alt={p.nombre} className="prod-img">
                {p.tipo === 'cuaderno' ? <CuadernoArte /> : <PackStickers />}
              </Foto>
            </div>
            <E as="h3" r={['productos', i, 'nombre']} ph="Nombre" />
            <E as="p" r={['productos', i, 'detalle']} ph="Descripción" />
          </article>
        ))}
        <BotonAgregar lista={['productos']} nuevo={() => ({ id: Math.random().toString(36).slice(2, 8), nombre: 'Nuevo producto', detalle: 'Descripción', tipo: 'otro', imagen: null })}>Añadir producto</BotonAgregar>
      </div>
    </section>
  )
}
