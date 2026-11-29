import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { DEFAULTS } from './defaults'
import { fusionar, setIn } from './util'

const Ctx = createContext(null)

export function ContenidoProvider({ children }) {
  const [c, setC] = useState(DEFAULTS)
  const cRef = useRef(DEFAULTS)
  const pasado = useRef([])
  const futuro = useRef([])
  const [nHistorial, setNHistorial] = useState({ atras: 0, adelante: 0 })
  const [cargado, setCargado] = useState(false)
  const [adminMontado, setAdminMontado] = useState(false)
  const [editando, setEditando] = useState(false) // modo editor visual activo
  const [sel, setSel] = useState(null) // elemento abierto en el inspector

  const poner = (n) => { cRef.current = n; setC(n) }
  const marcar = () => setNHistorial({ atras: pasado.current.length, adelante: futuro.current.length })

  // Cambia una parte del contenido y guarda el estado anterior para poder deshacer.
  const up = (ruta, valor) => {
    const prev = cRef.current
    const n = setIn(prev, ruta, valor)
    if (n === prev) return
    pasado.current.push(prev)
    if (pasado.current.length > 80) pasado.current.shift()
    futuro.current = []
    poner(n)
    marcar()
  }
  const deshacer = () => {
    const prev = pasado.current.pop()
    if (!prev) return
    futuro.current.push(cRef.current)
    poner(prev)
    marcar()
  }
  const rehacer = () => {
    const sig = futuro.current.pop()
    if (!sig) return
    pasado.current.push(cRef.current)
    poner(sig)
    marcar()
  }
  // Reemplaza todo el contenido sin historial (al restaurar una versión).
  const reemplazar = (n) => { pasado.current = []; futuro.current = []; poner(n); marcar() }

  useEffect(() => {
    fetch('/api/contenido', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (pasado.current.length) return // ya se editó algo: no pisarlo
        if (d && typeof d === 'object' && Object.keys(d).length) poner(fusionar(DEFAULTS, d))
      })
      .catch(() => {})
      .finally(() => setCargado(true))
  }, [])

  const valor = { c, up, deshacer, rehacer, reemplazar, nHistorial, cargado, adminMontado, setAdminMontado, editando, setEditando, sel, setSel }
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export const useContenido = () => useContext(Ctx)
