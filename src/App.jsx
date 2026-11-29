import { lazy, Suspense } from 'react'
import { ContenidoProvider, useContenido } from './contenido/ContenidoContext'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Nosotros from './components/Nosotros'
import Eventos from './components/Eventos'
import Videos from './components/Videos'
import Participar from './components/Participar'
import Productos from './components/Productos'
import Comunidad from './components/Comunidad'
import Cierre from './components/Cierre'
import Libre from './components/Libre'
import Pie from './components/Pie'

const Admin = lazy(() => import('./admin/Admin'))
const SECCIONES = { hero: Hero, nosotros: Nosotros, eventos: Eventos, videos: Videos, participar: Participar, productos: Productos, comunidad: Comunidad, cierre: Cierre }

function Pagina() {
  const { c, adminMontado } = useContenido()
  const { orden, ocultas } = c.secciones
  return (
    <>
      <a className="salto" href="#contenido">Saltar al contenido</a>
      <Nav />
      <main id="contenido">
        {orden.filter((k) => !ocultas.includes(k)).map((k) => {
          if (k.startsWith('extra:')) {
            const ex = c.extras.find((x) => `extra:${x.id}` === k)
            return ex ? <Libre key={k} s={ex} /> : null
          }
          const S = SECCIONES[k]
          return S ? <S key={k} /> : null
        })}
      </main>
      <Pie />
      {adminMontado && (
        <Suspense fallback={null}>
          <Admin />
        </Suspense>
      )}
    </>
  )
}

export default function App() {
  return (
    <ContenidoProvider>
      <Pagina />
    </ContenidoProvider>
  )
}
