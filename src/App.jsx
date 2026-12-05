import { useEffect } from 'react'
import { LightboxProvider } from './components/ui/Lightbox'
import { Header, Footer } from './components/layout/Header'
import { useRoute } from './hooks/useRoute'
import { navItems, meta } from './content/projectData'
import { Home } from './sections/Overview'
import { Process } from './sections/Process'
import { Data } from './sections/Data'
import { Outcome } from './sections/Outcome'

/**
 * 페이지 구성 — 주소(#explore 등)와 페이지 컴포넌트를 연결합니다.
 * 페이지를 추가하려면 여기와 projectData.js 의 navItems 에 함께 추가하세요.
 * 콘텐츠는 src/content/projectData.js 에서 관리합니다.
 */
const pages = {
  home: Home,
  process: Process,
  data: Data,
  outcome: Outcome,
}

export default function App() {
  const route = useRoute()
  const Current = pages[route] ?? Home

  useEffect(() => {
    const label = navItems.find((n) => n.id === route)?.label
    document.title = route === 'home' ? meta.shortName : `${label} — ${meta.shortName}`
    // 페이지 안 위치(#process-01-2 등)로 바로 들어온 경우 해당 위치로 이동
    const h = location.hash.slice(1)
    if (h && h !== route) requestAnimationFrame(() => document.getElementById(h)?.scrollIntoView())
  }, [route])

  return (
    <LightboxProvider>
      <Header route={route} />
      <main id="main" tabIndex={-1} key={route} className="main">
        <Current />
      </main>
      <Footer />
    </LightboxProvider>
  )
}
