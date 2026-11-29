import { useRef, useState } from 'react'
import { ArrowUp, ArrowDown, Trash2, Upload, X, Plus } from 'lucide-react'
import { subir } from './api'
import { esVideo, medioSeguro } from '../contenido/util'

export function Texto({ etiqueta, valor, onChange, area, ayuda, placeholder }) {
  const comun = { value: valor ?? '', placeholder, onChange: (e) => onChange(e.target.value) }
  return (
    <label className="adm-campo">
      <span>{etiqueta}</span>
      {area ? <textarea rows={4} {...comun} /> : <input type="text" {...comun} />}
      {ayuda && <small>{ayuda}</small>}
    </label>
  )
}

export function Selector({ etiqueta, valor, onChange, opciones }) {
  return (
    <label className="adm-campo">
      <span>{etiqueta}</span>
      <select value={valor ?? ''} onChange={(e) => onChange(e.target.value)}>
        {opciones.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  )
}

export function Casilla({ etiqueta, valor, onChange }) {
  return (
    <label className="adm-casilla">
      <input type="checkbox" checked={!!valor} onChange={(e) => onChange(e.target.checked)} />
      <span>{etiqueta}</span>
    </label>
  )
}

export function Medio({ etiqueta, valor, onChange, aceptar = 'image/*,video/*', ayuda }) {
  const entrada = useRef(null)
  const [progreso, setProgreso] = useState(null)
  const [error, setError] = useState('')
  const url = medioSeguro(valor)

  async function elegir(e) {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setError('')
    setProgreso(0)
    try {
      const r = await subir(f, setProgreso)
      onChange(r.url)
    } catch (err) {
      setError(err.message)
    } finally {
      setProgreso(null)
    }
  }

  return (
    <div className="adm-campo">
      <span>{etiqueta}</span>
      <div className="adm-medio">
        {url && (
          <div className="adm-miniatura">
            {url.startsWith('youtube:') ? <small>YouTube</small> : esVideo(url) ? <video src={url} muted playsInline preload="metadata" /> : <img src={url} alt="" />}
          </div>
        )}
        <div className="adm-medio-ctrl">
          <input type="text" value={valor ?? ''} placeholder="/media/… o https://…" onChange={(e) => onChange(e.target.value || null)} />
          <div className="adm-fila">
            <button type="button" className="adm-btn" onClick={() => entrada.current?.click()} disabled={progreso !== null}>
              <Upload size={16} /> {progreso !== null ? `Subiendo ${progreso}%` : 'Subir archivo'}
            </button>
            {valor && <button type="button" className="adm-btn adm-btn-suave" onClick={() => onChange(null)}><X size={16} /> Quitar</button>}
          </div>
          <input ref={entrada} type="file" accept={aceptar} hidden onChange={elegir} />
          {progreso !== null && <div className="adm-barra"><i style={{ width: `${progreso}%` }} /></div>}
          {error && <p className="adm-error" role="alert">{error}</p>}
          {ayuda && <small>{ayuda}</small>}
        </div>
      </div>
    </div>
  )
}

export function Lista({ items, onChange, nuevo, titulo, children, agregar = 'Añadir' }) {
  const mover = (i, d) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const copia = [...items]
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
    onChange(copia)
  }
  return (
    <div className="adm-lista">
      {items.map((it, i) => (
        <div className="adm-item" key={it.id || i}>
          <header>
            <strong>{titulo(it, i)}</strong>
            <div className="adm-fila">
              <button type="button" className="adm-icono" onClick={() => mover(i, -1)} aria-label="Subir" disabled={i === 0}><ArrowUp size={16} /></button>
              <button type="button" className="adm-icono" onClick={() => mover(i, 1)} aria-label="Bajar" disabled={i === items.length - 1}><ArrowDown size={16} /></button>
              <button type="button" className="adm-icono adm-peligro" onClick={() => window.confirm('¿Eliminar este elemento?') && onChange(items.filter((_, j) => j !== i))} aria-label="Eliminar"><Trash2 size={16} /></button>
            </div>
          </header>
          <div className="adm-cuerpo">
            {children(it, (k, v) => onChange(items.map((x, j) => (j === i ? { ...x, [k]: v } : x))), i)}
          </div>
        </div>
      ))}
      <button type="button" className="adm-btn" onClick={() => onChange([...items, nuevo()])}><Plus size={16} /> {agregar}</button>
    </div>
  )
}
