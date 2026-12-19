import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './CookieBanner.module.css'
import { acceptAll, applyConsent, OPEN_PREFERENCES_EVENT, readConsent, rejectAll, saveConsent } from '../lib/consent'

/**
 * Aviso de cookies (Política de Privacidade, 8.2): Aceitar, Recusar e Preferências, com o mesmo destaque.
 * Preferências: Necessários (sempre ativos), Analíticos e Marketing; Recusar todos, Salvar preferências e Aceitar todos.
 * Links pelo roteador (funcionam no GitHub Pages em /LuukseSite/).
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(() => !readConsent())
  const [open, setOpen] = useState(false)
  const [analytics, setAnalytics] = useState(() => readConsent()?.analytics ?? false)
  const [marketing, setMarketing] = useState(() => readConsent()?.marketing ?? false)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => { applyConsent(readConsent()) }, [])
  useEffect(() => {
    const show = () => { const c = readConsent(); setAnalytics(c?.analytics ?? false); setMarketing(c?.marketing ?? false); setOpen(true) }
    window.addEventListener(OPEN_PREFERENCES_EVENT, show)
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, show)
  }, [])
  useEffect(() => {
    if (!open) return
    dialogRef.current?.querySelector<HTMLElement>('input, button')?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const done = () => { setOpen(false); setVisible(false) }

  return (
    <>
      {visible && !open ? (
        <section className={styles.banner} role="region" aria-label="Aviso de cookies">
          <p className={styles.title}>Sua privacidade</p>
          <p className={styles.text}>
            Usamos só o necessário para o site funcionar. Cookies de análise e de marketing só com a sua permissão.
            Saiba mais na <Link to="/cookies">Política de Cookies</Link> e na <Link to="/privacidade">Política de Privacidade</Link>.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={() => { acceptAll(); done() }}>Aceitar</button>
            <button type="button" className={styles.primary} onClick={() => { rejectAll(); done() }}>Recusar</button>
            <button type="button" className={styles.secondary} onClick={() => setOpen(true)}>Preferências</button>
          </div>
        </section>
      ) : null}
      {open ? (
        <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}>
          <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="cookie-prefs-title" ref={dialogRef}>
            <h2 id="cookie-prefs-title" className={styles.title}>Preferências de cookies</h2>
            <p className={styles.text}>Escolha o que pode ser usado neste navegador. Você pode mudar a qualquer momento pelo link “Preferências de cookies” no rodapé.</p>
            <div className={styles.category}>
              <div><h3>Necessários</h3><p>Fazem o site funcionar e guardam esta escolha. Não dá para desligar.</p></div>
              <span className={styles.always}>Sempre ativos</span>
            </div>
            <div className={styles.category}>
              <div><h3>Analíticos</h3><p>Ajudariam a entender o uso do site de forma agregada. Hoje o site não usa nenhum.</p></div>
              <label className={styles.toggle}><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> Permitir</label>
            </div>
            <div className={styles.category}>
              <div><h3>Marketing</h3><p>Ajudariam a medir campanhas. Hoje o site não usa nenhum.</p></div>
              <label className={styles.toggle}><input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} /> Permitir</label>
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.primary} onClick={() => { rejectAll(); done() }}>Recusar todos</button>
              <button type="button" className={styles.secondary} onClick={() => { saveConsent({ analytics, marketing }); done() }}>Salvar preferências</button>
              <button type="button" className={styles.primary} onClick={() => { acceptAll(); done() }}>Aceitar todos</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
