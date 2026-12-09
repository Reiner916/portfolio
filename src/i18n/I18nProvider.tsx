import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import en from './en.json'
import fr from './fr.json'
import { profile } from '../lib/profile'

export type Lang = 'fr' | 'en'

const dictionaries = { fr, en } as const

type I18nValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nValue | null>(null)

function lookup(dict: unknown, key: string): string | undefined {
  const value = key.split('.').reduce<unknown>(
    (node, part) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined),
    dict,
  )
  return typeof value === 'string' ? value : undefined
}

// Texte propre au profil (profiles.<profil>.<clé>). Une liste remplacée l'est en entier :
// si la clé tombe dans une liste du profil sans y exister, on renvoie MISSING (pas de repli sur la liste de base).
const MISSING = Symbol('missing')
function lookupProfile(dict: unknown, key: string): string | typeof MISSING | undefined {
  let node: unknown = (dict as { profiles?: Record<string, unknown> }).profiles?.[profile]
  for (const part of key.split('.')) {
    if (!node || typeof node !== 'object') return undefined
    const next = (node as Record<string, unknown>)[part]
    if (next === undefined) return Array.isArray(node) ? MISSING : undefined
    node = next
  }
  return typeof node === 'string' ? node : undefined
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = useCallback(
    (key: string) => {
      if (profile !== 'neutral') {
        const own = lookupProfile(dictionaries[lang], key) ?? lookupProfile(dictionaries.fr, key)
        if (own === MISSING) return key
        if (own !== undefined) return own
      }
      return lookup(dictionaries[lang], key) ?? lookup(dictionaries.fr, key) ?? key
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
