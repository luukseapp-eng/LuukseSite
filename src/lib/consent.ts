/**
 * Consentimento de cookies do site LUUKSE (LGPD; Política de Privacidade, seção 8.2).
 * - "Necessários" estão sempre ativos (inclui guardar esta própria escolha no navegador).
 * - "Analíticos" e "Marketing" só carregam scripts DEPOIS do consentimento da categoria.
 * - A escolha fica no localStorage com versão: se a versão mudar (novas categorias), o aviso volta a aparecer.
 * Hoje o site não usa nenhum script de análise ou marketing: o registro abaixo está vazio de propósito.
 */
export const CONSENT_VERSION = 1
export const CONSENT_KEY = 'luukse_cookie_consent'
export const OPEN_PREFERENCES_EVENT = 'luukse:cookie-preferences'

export type ConsentCategory = 'analytics' | 'marketing'
export type Consent = { version: number; necessary: true; analytics: boolean; marketing: boolean; decidedAt: string }

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>
const storage = (): StorageLike | null => {
  try { return typeof window !== 'undefined' ? window.localStorage : null } catch { return null }
}

/** Lê a escolha salva. Sem escolha válida (ou de outra versão), devolve null e o aviso aparece. */
export function readConsent(store: StorageLike | null = storage()): Consent | null {
  try {
    const raw = store?.getItem(CONSENT_KEY)
    if (!raw) return null
    const c = JSON.parse(raw)
    if (!c || c.version !== CONSENT_VERSION || typeof c.analytics !== 'boolean' || typeof c.marketing !== 'boolean') return null
    return { version: CONSENT_VERSION, necessary: true, analytics: c.analytics, marketing: c.marketing, decidedAt: String(c.decidedAt || '') }
  } catch { return null }
}

const listeners = new Set<(c: Consent) => void>()
export function onConsentChange(fn: (c: Consent) => void) { listeners.add(fn); return () => { listeners.delete(fn) } }

/** Salva a escolha e carrega o que ela permite. */
export function saveConsent(choice: { analytics: boolean; marketing: boolean }, store: StorageLike | null = storage(), now = new Date()): Consent {
  const c: Consent = { version: CONSENT_VERSION, necessary: true, analytics: !!choice.analytics, marketing: !!choice.marketing, decidedAt: now.toISOString() }
  try { store?.setItem(CONSENT_KEY, JSON.stringify(c)) } catch { /* navegador sem armazenamento: vale só nesta visita */ }
  applyConsent(c)
  listeners.forEach((fn) => fn(c))
  return c
}
export const acceptAll = (store?: StorageLike | null) => saveConsent({ analytics: true, marketing: true }, store)
export const rejectAll = (store?: StorageLike | null) => saveConsent({ analytics: false, marketing: false }, store)

/** Scripts opcionais por categoria (src + id). Vazio hoje; quando houver, só carregam com o consentimento. */
export const OPTIONAL_SCRIPTS: Record<ConsentCategory, { id: string; src: string }[]> = { analytics: [], marketing: [] }

/** Carrega os scripts das categorias consentidas (uma vez cada). Nunca carrega nada sem consentimento. */
export function applyConsent(c: Consent | null, doc: Document | null = typeof document !== 'undefined' ? document : null, registry = OPTIONAL_SCRIPTS): string[] {
  if (!c || !doc) return []
  const loaded: string[] = []
  for (const cat of ['analytics', 'marketing'] as ConsentCategory[]) {
    if (!c[cat]) continue
    for (const s of registry[cat]) {
      if (doc.getElementById(s.id)) continue
      const el = doc.createElement('script'); el.id = s.id; el.src = s.src; el.async = true
      doc.head.appendChild(el); loaded.push(s.id)
    }
  }
  return loaded
}

/** Reabre a janela de preferências (link "Preferências de cookies" do rodapé). */
export function openCookiePreferences() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))
}
