import { Send, MapPin, CalendarDays } from 'lucide-react'
import { config } from '../data/config'
import { FlorG, IconoInstagram, Flor, Asterisco } from './Decor'

export default function Cierre() {
  const e = config.evento
  return (
    <>
      <section className="seccion cierre" aria-labelledby="t-cierre">
        <div className="cierre-titulo">
          <h2 id="t-cierre">
            <span>Vamos a</span>
            <span>pintar</span>
            <em className="script">algo tuyo!</em>
          </h2>
        </div>
        <div className="sol" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs><path id="circ-sol" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
            <circle cx="100" cy="100" r="100" fill="#CA2F79" />
            <g className="sol-giro">
              <text fontSize="15" fontWeight="800" fill="#fff" fontFamily="Montserrat, sans-serif">
                <textPath href="#circ-sol" textLength="458" lengthAdjust="spacing">Dale espacio a tu idea · Dale espacio a tu idea ·</textPath>
              </text>
            </g>
            <g transform="translate(100 100) scale(.78)"><FlorG color="#BDD257" /></g>
            <circle cx="100" cy="100" r="13" fill="#0F0F0F" />
          </svg>
        </div>
        <div className="cierre-tarjeta">
          <h3>¿Lista o listo para dejar tu huella?</h3>
          <p>Síguenos en Instagram para ver los videos, enterarte de la fecha y escribirnos.</p>
          <a className="btn btn-primario" href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
            <IconoInstagram size={18} /> Ir a Instagram
          </a>
        </div>
        <ul className="cierre-datos">
          <li><IconoInstagram size={18} /> {config.instagramUsuario}</li>
          <li><MapPin size={18} /> {e.lugar}</li>
          <li><CalendarDays size={18} /> {e.fecha === e.hora ? `Fecha y hora: ${e.fecha.toLowerCase()}` : `${e.fecha}, ${e.hora}`}</li>
          <li><Send size={18} /> Mensajes por Instagram</li>
        </ul>
        <Flor color="#2AB0E6" className="deco cierre-flor" />
        <Asterisco color="#BDD257" className="deco cierre-asterisco" />
      </section>
      <footer className="pie">
        <img src="/logo.png" alt="Kroma" width="84" height="32" />
        <p>
          Kroma es una empresa ficticia creada para Teorías de la Comunicación Visual 1,
          Diseño Gráfico, Universidad Nacional de Colombia.
        </p>
      </footer>
    </>
  )
}
