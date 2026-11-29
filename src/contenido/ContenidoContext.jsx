import { createContext, useContext, useEffect, useState } from 'react'
import { DEFAULTS } from './defaults'
import { fusionar } from './util'

const Ctx = createContext(null)

export function ContenidoProvider({ children }) {
  const [c, setC] = useState(DEFAULTS)
  const [adminMontado, setAdminMontado] = useState(false)

  useEffect(() => {
    fetch('/api/contenido', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d === 'object' && Object.keys(d).length) setC(fusionar(DEFAULTS, d))
      })
      .catch(() => {})
  }, [])

  return <Ctx.Provider value={{ c, setC, adminMontado, setAdminMontado }}>{children}</Ctx.Provider>
}

export const useContenido = () => useContext(Ctx)
