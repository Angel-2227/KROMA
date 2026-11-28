import Nav from './components/Nav'
import Hero from './components/Hero'
import Nosotros from './components/Nosotros'
import Eventos from './components/Eventos'
import Videos from './components/Videos'
import Participar from './components/Participar'
import Productos from './components/Productos'
import Comunidad from './components/Comunidad'
import Cierre from './components/Cierre'

export default function App() {
  return (
    <>
      <a className="salto" href="#contenido">Saltar al contenido</a>
      <Nav />
      <main id="contenido">
        <Hero />
        <Nosotros />
        <Eventos />
        <Videos />
        <Participar />
        <Productos />
        <Comunidad />
        <Cierre />
      </main>
    </>
  )
}
