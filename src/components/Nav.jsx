import { config } from '../data/config'
import { IconoInstagram } from './Decor'

const enlaces = [
  ['Nosotros', '#nosotros'],
  ['Eventos', '#eventos'],
  ['Videos', '#videos'],
  ['Participar', '#participar'],
  ['Comunidad', '#comunidad'],
]

export default function Nav() {
  return (
    <nav className="nav" aria-label="Principal">
      <a href="#inicio" className="nav-logo" aria-label="Kroma, inicio">
        <img src="/logo.png" alt="Kroma" width="100" height="38" />
      </a>
      <ul className="nav-links">
        {enlaces.map(([t, h]) => (
          <li key={h}><a href={h}>{t}</a></li>
        ))}
      </ul>
      <a className="btn btn-primario btn-chico" href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
        <IconoInstagram size={16} /> Sigue a Kroma
      </a>
    </nav>
  )
}
