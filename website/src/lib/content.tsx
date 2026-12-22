import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { defaultContent, type Content } from './types'

const Ctx = createContext<Content>(defaultContent)

/**
 * Starts with the bundled defaults (instant first paint, works with no API),
 * then swaps in whatever the CMS has saved.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(defaultContent)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/content', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((c: Content) => setContent({ ...defaultContent, ...c, site: { ...defaultContent.site, ...c.site } }))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  return <Ctx.Provider value={content}>{children}</Ctx.Provider>
}

export const useContent = () => useContext(Ctx)
