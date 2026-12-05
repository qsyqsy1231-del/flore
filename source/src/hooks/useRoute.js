import { useEffect, useState } from 'react'
import { navItems } from '../content/projectData'

const pageIds = navItems.map((n) => n.id)

/**
 * 해시 기반 페이지 라우팅 (#process, #data, #outcome).
 * 별도 라이브러리 없이 동작하고, 정적 호스팅(Vercel·GitHub Pages)에서도 새로고침이 안전합니다.
 * 페이지 이름이 아닌 해시(예: #process-01-2)는 페이지 안의 위치로 취급합니다.
 */
export function useRoute() {
  const read = () => {
    const h = decodeURIComponent(location.hash.slice(1))
    if (pageIds.includes(h)) return h
    const owner = pageIds.find((p) => h.startsWith(`${p}-`))
    return owner || 'home'
  }
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onHash = () => {
      const next = read()
      setRoute((prev) => {
        if (prev !== next) window.scrollTo(0, 0)
        return next
      })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return route
}

export function goTo(page) {
  if (page === 'home') {
    history.pushState(null, '', location.pathname)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else {
    location.hash = page
  }
}
