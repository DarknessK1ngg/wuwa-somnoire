import { useEffect } from 'react'

// Rows that light up under the pointer (see polish.css, --mx / --my / --spot).
const LIT = '.quote, .rule, .objection, .vcard, .steps button, .term, .pager button, .menu-link, .chain-link, .flowr-step, .src-links a, .rung'

// Page-level state for the design layer: glass top bar once the page moves, reading progress,
// and the pointer position inside whichever row is under it.
export default function Polish() {
  useEffect(() => {
    const root = document.documentElement
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const max = root.scrollHeight - innerHeight
        root.dataset.scrolled = scrollY > 24 ? 'yes' : 'no'
        root.style.setProperty('--read', max > 0 ? String(Math.min(1, scrollY / max)) : '0')
      })
    }
    let lit = null
    const onMove = (e) => {
      const el = e.target instanceof Element ? e.target.closest(LIT) : null
      if (lit && lit !== el) lit.style.setProperty('--spot', '0')
      lit = el
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
      el.style.setProperty('--spot', '1')
    }
    const onLeave = () => { if (lit) lit.style.setProperty('--spot', '0'); lit = null }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])
  return <div className="read-bar" aria-hidden="true" />
}
