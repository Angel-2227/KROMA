import { useContenido } from '../contenido/ContenidoContext'
import { getIn } from '../contenido/util'

// Texto del contenido. En modo editor se edita directamente sobre la página
// y se guarda al salir del campo; fuera del editor es un texto normal.
export function E({ r, as: Tag = 'span', multi = false, ph = 'Escribe aquí', className, ...resto }) {
  const { c, up, editando } = useContenido()
  const valor = getIn(c, r)
  const texto = valor == null ? '' : String(valor)
  if (!editando) return <Tag className={className} {...resto}>{texto}</Tag>

  const guardar = (e) => {
    // textContent: innerText devolvería el MAYÚSCULAS que aplica el CSS en los títulos
    let v = (multi ? e.currentTarget.innerText : e.currentTarget.textContent).replace(/\u00a0/g, ' ')
    v = multi ? v.replace(/\n{3,}/g, '\n\n').trim() : v.replace(/\s*\n\s*/g, ' ').trim()
    if (v !== texto) up(r, v)
  }
  const teclas = (e) => {
    e.stopPropagation()
    if (e.key === 'Escape') { e.currentTarget.textContent = texto; e.currentTarget.blur() }
    else if (e.key === 'Enter' && !multi) { e.preventDefault(); e.currentTarget.blur() }
    else if (e.key === ' ') e.stopPropagation() // evita que un botón padre lo tome como clic
  }
  const pegar = (e) => {
    e.preventDefault()
    document.execCommand('insertText', false, e.clipboardData.getData('text/plain'))
  }
  return (
    <Tag
      key={texto}
      className={className}
      {...resto}
      data-ed=""
      data-ph={ph}
      contentEditable
      suppressContentEditableWarning
      spellCheck
      role="textbox"
      style={multi ? { whiteSpace: 'pre-line', ...(resto.style || {}) } : resto.style}
      onBlur={guardar}
      onKeyDown={teclas}
      onKeyUp={(e) => e.stopPropagation()}
      onPaste={pegar}
    >
      {texto}
    </Tag>
  )
}
