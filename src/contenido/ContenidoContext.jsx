import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { DEFAULTS } from './defaults'
import { fusionar } from './util'

const Ctx = createContext(null)

export function ContenidoProvider({ children }) {
  const [c, setC] = useState(DEFAULTS)
  const [adminMontado, setAdminMontado] = useState(false)
  const editando = useRef(false)
  editando.current = adminMontado

  useEffect(() => {
    fetch('/api/contenido', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (editando.current) return // no pisar lo que se está editando en el panel
        if (d && typeof d === 'object' && Object.keys(d).length) setC(fusionar(DEFAULTS, d))
      })
      .catch(() => {})
  }, [])

  return <Ctx.Provider value={{ c, setC, adminMontado, setAdminMontado }}>{children}</Ctx.Provider>
}

export const useContenido = () => useContext(Ctx)
