import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowLeft, X, ChevronDown, ChevronRight, UserPlus, SendHorizontal, ExternalLink, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Star, Users, BellOff, ShieldOff, UserMinus, Check, Pin, Repeat2, Clapperboard, Plus } from 'lucide-react'
import { useContenido } from '../contenido/ContenidoContext'
import { getIn, seguro } from '../contenido/util'
import { TABS, medios, num, fmt, filtrar, nuevaPublicacion } from '../contenido/ig'
import Foto from './Foto'

const PanelCuenta = lazy(() => import('../admin/PanelCuenta'))

const Avatar = ({ src, size }) => (
  <span className="ig-av" style={{ width: size, height: size }}>
    <Foto src={src} alt=""><img src="/logo.png" alt="" style={{ objectFit: 'contain', padding: '12%' }} /></Foto>
  </span>
)

// Texto editable directamente sobre el teléfono (solo en el editor).
function IGE({ r, as: Tag = 'span', multi }) {
  const { c, up, editando } = useContenido()
  const v = getIn(c, r) ?? ''
  if (!editando) return <Tag>{v}</Tag>
  return (
    <Tag className="ig-ed" key={v} contentEditable suppressContentEditableWarning spellCheck={false}
      onBlur={(e) => { const t = (multi ? e.currentTarget.innerText : e.currentTarget.textContent).trim(); if (t !== v) up(r, t) }}
      onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter' && !multi) { e.preventDefault(); e.currentTarget.blur() } }}>{v}</Tag>
  )
}

const Hoja = ({ titulo, onClose, children }) => (
  <div className="ig-hoja-fondo" onClick={onClose}>
    <div className="ig-hoja" onClick={(e) => e.stopPropagation()}>
      <span className="ig-asa" />{titulo && <strong className="ig-hoja-t">{titulo}</strong>}{children}
    </div>
  </div>
)

function Post({ p, d, usuario }) {
  const [like, setLike] = useState(false), [guard, setGuard] = useState(false), [rep, setRep] = useState(false)
  const [verCom, setVerCom] = useState(false), [coms, setComs] = useState([]), [txt, setTxt] = useState('')
  const [mas, setMas] = useState(false), [idx, setIdx] = useState(0), [aviso, setAviso] = useState('')
  const ms = medios(p)
  const repost = p.tipo === 'repost'
  const autor = repost ? (p.autor || 'cuenta').replace(/^@/, '') : usuario
  const desc = p.descripcion || ''
  const largo = desc.length > 110
  const compartir = async () => {
    try {
      if (navigator.share) await navigator.share({ title: d.nombre, url: location.href })
      else { await navigator.clipboard.writeText(location.href); setAviso('Enlace copiado'); setTimeout(() => setAviso(''), 1800) }
    } catch {}
  }
  return (
    <article className="ig-pub" id={`ig-${p.id}`}>
      <header className="ig-pub-cab">
        <Avatar src={repost ? null : d.avatar} size={32} />
        <div><strong>{autor}</strong>{repost && <small>Repost</small>}</div>
        <MoreHorizontal size={22} />
      </header>
      <div className="ig-car" onScroll={(e) => setIdx(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {ms.length ? ms.map((m, i) => <div key={i} className="ig-slide"><Foto src={m} alt="" /></div>) : <div className="ig-slide" />}
      </div>
      {ms.length > 1 && <div className="ig-dots">{ms.map((_, i) => <i key={i} className={i === idx ? 'on' : ''} />)}</div>}
      <div className="ig-acc">
        <button type="button" className={like ? 'on' : ''} onClick={() => setLike(!like)} aria-pressed={like} aria-label="Me gusta"><Heart size={24} fill={like ? 'currentColor' : 'none'} /> {fmt(num(p.likes) + (like ? 1 : 0))}</button>
        <button type="button" onClick={() => setVerCom(true)} aria-label="Comentarios"><MessageCircle size={24} /> {fmt(num(p.comentarios) + coms.length)}</button>
        <button type="button" className={rep ? 'on' : ''} onClick={() => setRep(!rep)} aria-pressed={rep} aria-label="Repostear"><Repeat2 size={24} /> {fmt(num(p.reposts) + (rep ? 1 : 0))}</button>
        <button type="button" onClick={compartir} aria-label="Compartir"><Send size={22} /> {fmt(num(p.compartidos))}</button>
        <button type="button" className={`der${guard ? ' on' : ''}`} onClick={() => setGuard(!guard)} aria-pressed={guard} aria-label="Guardar"><Bookmark size={24} fill={guard ? 'currentColor' : 'none'} /></button>
      </div>
      {aviso && <p className="ig-fecha">{aviso}</p>}
      {desc && <p className="ig-cap"><strong>{autor}</strong> {mas || !largo ? desc : `${desc.slice(0, 110)}… `}{largo && !mas && <button type="button" onClick={() => setMas(true)}>más</button>}</p>}
      {p.fecha && <p className="ig-fecha">{p.fecha}</p>}
      {verCom && (
        <Hoja titulo="Comentarios" onClose={() => setVerCom(false)}>
          <div className="ig-coms">
            {!coms.length && <p className="ig-vacio">Aún no hay comentarios. ¡Escribe el primero!</p>}
            {coms.map((x, i) => <p key={i}><strong>tú</strong> {x}</p>)}
          </div>
          <form className="ig-escribe" onSubmit={(e) => { e.preventDefault(); if (txt.trim()) { setComs([...coms, txt.trim().slice(0, 300)]); setTxt('') } }}>
            <input value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Añade un comentario…" maxLength={300} aria-label="Comentario" />
            <button type="submit" disabled={!txt.trim()} aria-label="Publicar comentario"><SendHorizontal size={22} /></button>
          </form>
        </Hoja>
      )}
    </article>
  )
}

function Visor({ v, d, usuario, volver }) {
  const ref = useRef(null)
  useEffect(() => { ref.current?.querySelector(`#ig-${v.id}`)?.scrollIntoView({ block: 'start' }) }, [])
  return (
    <>
      <div className="ig-cab">
        <button type="button" className="ig-ic" onClick={volver} aria-label="Volver"><ArrowLeft size={24} /></button>
        <strong>{v.titulo}</strong>
      </div>
      <div className="ig-cuerpo" ref={ref}>{v.items.map((p) => <Post key={p.id} p={p} d={d} usuario={usuario} />)}</div>
    </>
  )
}

function Chat({ d, usuario, volver, verPerfil }) {
  const [msgs, setMsgs] = useState([{ rol: 'bot', texto: d.bienvenida || '¡Hola! ¿En qué te ayudo?' }])
  const [txt, setTxt] = useState('')
  const [espera, setEspera] = useState(false)
  const fin = useRef(null)
  useEffect(() => { fin.current?.scrollIntoView({ block: 'end' }) }, [msgs, espera])
  async function enviar(t = txt) {
    t = t.trim().slice(0, 500)
    if (!t || espera) return
    const hist = [...msgs, { rol: 'yo', texto: t }]
    setMsgs(hist); setTxt(''); setEspera(true)
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mensajes: hist.slice(-10) }) })
      const j = await r.json().catch(() => null)
      if (!r.ok || !j?.respuesta) throw new Error()
      setMsgs([...hist, { rol: 'bot', texto: j.respuesta }])
    } catch {
      setMsgs([...hist, { rol: 'bot', texto: 'Ahora mismo no puedo responder. Escríbenos por el Instagram real y te contestamos.' }])
    } finally { setEspera(false) }
  }
  return (
    <>
      <div className="ig-cab">
        <button type="button" className="ig-ic" onClick={volver} aria-label="Volver al perfil"><ArrowLeft size={24} /></button>
        <Avatar src={d.avatar} size={32} /><strong>{usuario}</strong>
      </div>
      <div className="ig-cuerpo">
        <div className="ig-intro">
          <Avatar src={d.avatar} size={84} /><strong>{usuario}</strong>
          <span>{d.seguidores} seguidores · {d.publicaciones} publicaciones</span>
          <button type="button" className="ig-boton" style={{ flex: 'none', padding: '8px 18px' }} onClick={verPerfil}>Ver perfil</button>
        </div>
        <div className="ig-msgs">
          {msgs.map((m, i) => <div key={i} className={`ig-m ${m.rol}`}>{m.texto}</div>)}
          {espera && <div className="ig-m bot" aria-live="polite">Escribiendo…</div>}
          <div ref={fin} />
        </div>
        {msgs.length === 1 && <div className="ig-sug">{(d.sugerencias || []).filter(Boolean).map((s) => <button key={s} type="button" onClick={() => enviar(s)}>{s}</button>)}</div>}
      </div>
      <form className="ig-escribe" onSubmit={(e) => { e.preventDefault(); enviar() }}>
        <input value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Enviar mensaje…" maxLength={500} aria-label="Mensaje" />
        <button type="submit" disabled={!txt.trim() || espera} aria-label="Enviar"><SendHorizontal size={22} /></button>
      </form>
    </>
  )
}

// Réplica de Instagram (sin login): perfil, pestañas, visor con scroll, menú «Siguiendo» y chat con IA.
// En el editor se convierte en el editor de la cuenta: se edita sobre el teléfono y en el panel de al lado.
export default function InstagramPopup() {
  const { c, up, ig, setIg, cerrarIG, editando } = useContenido()
  const d = c.instagram || {}
  const usuario = (c.config.instagramUsuario || '').replace(/^@/, '') || 'kroma'
  const [tab, setTab] = useState('publicacion')
  const [visor, setVisor] = useState(null)
  const [selId, setSelId] = useState(null)
  const [menu, setMenu] = useState(false)
  const [seg, setSeg] = useState({ sigue: true, mejores: false, fav: false, silencio: false, restringido: false })
  useEffect(() => {
    if (!ig.abierto) return undefined
    const k = (e) => e.key === 'Escape' && !e.target.isContentEditable && cerrarIG()
    document.addEventListener('keydown', k)
    const o = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = o }
  }, [ig.abierto])
  if (!ig.abierto) return null
  const posts = d.posts || []
  const lista = filtrar(posts, tab)
  const nombreTab = TABS.find((t) => t[0] === tab)[2]
  const vista = (v) => { setVisor(null); setIg({ abierto: true, vista: v }) }
  const alternar = (k) => setSeg((s) => ({ ...s, [k]: !s[k] }))
  const ops = [
    [Users, seg.mejores ? 'Quitar de mejores amigos' : 'Añadir a mejores amigos', 'mejores'],
    [Star, seg.fav ? 'Quitar de favoritos' : 'Añadir a favoritos', 'fav'],
    [BellOff, seg.silencio ? 'Silenciada' : 'Silenciar', 'silencio'],
    [ShieldOff, seg.restringido ? 'Restringida' : 'Restringir', 'restringido'],
  ]
  const enPerfil = ig.vista === 'perfil' && !visor
  return (
    <div className={`ig-fondo ed-ui${editando ? ' ig-edit' : ''}`} role="dialog" aria-modal="true" aria-label="Instagram" onClick={(e) => e.target === e.currentTarget && cerrarIG()}>
      <div className="ig-tel">
        <div style={{ display: enPerfil ? 'contents' : 'none' }}>
          <div className="ig-cab">
            <button type="button" className="ig-ic" onClick={cerrarIG} aria-label="Cerrar"><X size={24} /></button>
            <strong>{usuario}</strong>
          </div>
          <div className="ig-cuerpo">
            <div className="ig-perfil">
              <Avatar src={d.avatar} size={72} />
              <div className="ig-stats">
                <span><b><IGE r={['instagram', 'publicaciones']} /></b>publicaciones</span>
                <span><b><IGE r={['instagram', 'seguidores']} /></b>seguidores</span>
                <span><b><IGE r={['instagram', 'siguiendo']} /></b>seguidos</span>
              </div>
            </div>
            <div className="ig-bio"><strong><IGE r={['instagram', 'nombre']} /></strong><IGE r={['instagram', 'bio']} as="div" multi /></div>
            <div className="ig-botones">
              <button type="button" className={`ig-boton${seg.sigue ? '' : ' azul'}`} onClick={() => (seg.sigue ? setMenu(true) : setSeg({ ...seg, sigue: true }))}>
                {seg.sigue ? <>Siguiendo <ChevronDown size={14} style={{ verticalAlign: '-2px' }} /></> : 'Seguir'}
              </button>
              <button type="button" className="ig-boton" onClick={() => vista('chat')}>Mensaje</button>
              <button type="button" className="ig-boton" style={{ flex: '0 0 44px' }} aria-label="Sugerir cuentas"><UserPlus size={18} /></button>
            </div>
            <div className="ig-tabs" role="tablist">
              {TABS.map(([k, Icono, nombre]) => (
                <button key={k} type="button" role="tab" aria-selected={tab === k} aria-label={nombre} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><Icono size={24} /></button>
              ))}
            </div>
            <div className="ig-grid">
              {lista.map((p) => (
                <button key={p.id} type="button" className={`ig-post${selId === p.id && editando ? ' sel' : ''}`}
                  onClick={() => (editando ? setSelId(p.id) : setVisor({ items: lista, id: p.id, titulo: nombreTab }))} aria-label="Abrir publicación">
                  <Foto src={medios(p)[0]} alt="" />
                  {p.fijado && tab !== 'fijadas' && <Pin className="ig-ins" size={16} />}
                  {p.tipo === 'reel' && <Clapperboard className="ig-ins" size={16} />}
                  {p.tipo === 'repost' && <Repeat2 className="ig-ins" size={16} />}
                </button>
              ))}
              {editando && <button type="button" className="ig-post ig-mas" onClick={() => { const n = nuevaPublicacion(tab); up(['instagram', 'posts'], [...posts, n]); setSelId(n.id) }} aria-label="Añadir"><Plus size={28} /></button>}
              {!lista.length && !editando && <p className="ig-vacio" style={{ gridColumn: '1 / -1' }}>Aún no hay nada aquí.</p>}
            </div>
          </div>
        </div>
        {visor && ig.vista === 'perfil' && <Visor v={visor} d={d} usuario={usuario} volver={() => setVisor(null)} />}
        <div style={{ display: ig.vista === 'chat' ? 'contents' : 'none' }}>
          <Chat d={d} usuario={usuario} volver={() => vista('perfil')} verPerfil={() => vista('perfil')} />
        </div>
        <p className="ig-real"><a href={seguro(c.config.instagramUrl)} target="_blank" rel="noopener noreferrer">Abrir el Instagram real <ExternalLink size={12} /></a></p>
        {menu && (
          <Hoja onClose={() => setMenu(false)}>
            <div className="ig-hoja-cab"><Avatar src={d.avatar} size={40} /><strong>{usuario}</strong></div>
            {ops.map(([Ic, txt, k]) => (
              <button key={k} type="button" className="ig-op" onClick={() => alternar(k)}>
                <Ic size={22} /><span>{txt}</span>{k === 'silencio' ? <ChevronRight size={18} /> : null}{seg[k] && <Check size={18} className="ig-ok" />}
              </button>
            ))}
            <button type="button" className="ig-op ig-peligro" onClick={() => { setSeg({ ...seg, sigue: false }); setMenu(false) }}><UserMinus size={22} /><span>Dejar de seguir</span></button>
          </Hoja>
        )}
      </div>
      {editando && (
        <Suspense fallback={null}>
          <PanelCuenta tab={tab} nombreTab={nombreTab} lista={lista} selId={selId} setSelId={setSelId} cerrar={cerrarIG}
            ver={(p) => { setVisor({ items: lista, id: p.id, titulo: nombreTab }); setIg({ abierto: true, vista: 'perfil' }) }} />
        </Suspense>
      )}
    </div>
  )
}
