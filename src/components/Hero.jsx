import { motion, useReducedMotion } from 'framer-motion'
import { config } from '../data/config'
import Foto from './Foto'
import { EscenaPared, Flor, Asterisco, Garabato, IconoInstagram } from './Decor'

export default function Hero() {
  const reducir = useReducedMotion()
  const contenedor = { hidden: {}, visible: { transition: { staggerChildren: reducir ? 0 : 0.12, delayChildren: 0.1 } } }
  const linea = reducir
    ? { hidden: { y: 0 }, visible: { y: 0 } }
    : { hidden: { y: '110%' }, visible: { y: 0, transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] } } }
  const arco = reducir
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : { hidden: { y: 60, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.9, delay: 0.35, ease: [0.2, 0.8, 0.2, 1] } } }

  return (
    <header className="hero" id="inicio">
      <Flor color="#F29BC0" className="deco hero-flor" />
      <Asterisco color="#CA2F79" className="deco hero-asterisco" />
      <div className="hero-bola" aria-hidden="true" />

      <div className="hero-texto">
        <p className="hero-presenta">Kroma presenta</p>
        <motion.h1 className="hero-titulo" variants={contenedor} initial="hidden" animate="visible">
          <span className="linea"><motion.span variants={linea}>Esta pared</motion.span></span>
          <span className="linea"><motion.span variants={linea}>también</motion.span></span>
          <span className="linea linea-script">
            <motion.span variants={linea}>es <em className="script">tuya</em></motion.span>
          </span>
        </motion.h1>
        <p className="hero-sub">
          Una calle cerca de la Javeriana, en Bogotá, para pintar y pegar stickers entre todos.
          No necesitas experiencia. Los materiales los ponemos nosotros.
        </p>
        <div className="hero-botones">
          <a className="btn btn-primario" href="#participar">Quiero participar</a>
          <a className="btn-texto" href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
            <IconoInstagram size={18} /> Ver en Instagram
          </a>
        </div>
      </div>

      <motion.div className="hero-visual" variants={arco} initial="hidden" animate="visible">
        <div className="hero-arco">
          <Foto src={config.imagenes?.hero} alt="Pared intervenida por la comunidad" className="hero-foto">
            <EscenaPared />
          </Foto>
        </div>
        <div className="hero-sello" aria-hidden="true">
          <span>{config.subtitulo}</span>
        </div>
        <Garabato color="#CA2F79" className="deco hero-garabato" />
      </motion.div>
    </header>
  )
}
