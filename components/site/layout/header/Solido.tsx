'use client'

import { useEffect } from 'react'

export function Solido() {
  useEffect(() => {
    const upd = () => {
      const h = document.querySelector('.sh') as HTMLElement | null
      const hero = document.querySelector('.hero')
      if (!h || !hero) return
      h.classList.toggle('solid', hero.getBoundingClientRect().bottom <= h.offsetHeight + 1)
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    document.addEventListener('scroll', upd, { passive: true, capture: true })
    window.addEventListener('resize', upd)
    let raf = 0
    let last = ''
    const loop = () => {
      const k = Math.round(window.pageYOffset) + ':' + window.innerHeight
      if (k !== last) {
        last = k
        upd()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('scroll', upd)
      document.removeEventListener('scroll', upd, true)
      window.removeEventListener('resize', upd)
      cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
