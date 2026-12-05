import { useEffect, useState } from 'react'
import { navItems, meta } from '../../content/projectData'
import { useScrollProgress } from '../../hooks/useScroll'
import { goTo } from '../../hooks/useRoute'

/** 상단 고정 네비게이션 — 페이지 전환 + 얇은 스크롤 진행 바 */
export function Header({ route }) {
  const progress = useScrollProgress()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => setMenuOpen(false), [route])

  const go = (id) => (e) => {
    e.preventDefault()
    goTo(id)
  }

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>본문 바로가기</a>
      <header className="nav">
        <div className="nav__inner wrap">
          <a href="#" className="nav__brand" onClick={go('home')}>
            <span className="nav__mark" aria-hidden="true" />
            {meta.shortName}
          </a>

          <nav aria-label="주 메뉴" className={`nav__menu ${menuOpen ? 'is-open' : ''}`}>
            <ul>
              {navItems.map((n) => (
                <li key={n.id}>
                  <a
                    href={n.id === 'home' ? '#' : `#${n.id}`}
                    onClick={go(n.id)}
                    className={route === n.id ? 'is-active' : ''}
                    aria-current={route === n.id ? 'page' : undefined}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={`burger ${menuOpen ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
        <div className="progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p><strong>{meta.shortName}</strong> · {meta.course} {meta.year}</p>
        <p>{meta.team}</p>
        {meta.isDraft && (
          <p className="footer__note">
            현재 표시된 텍스트·이미지·데이터는 임시 콘텐츠이며 실제 조사 결과가 아닙니다.
          </p>
        )}
      </div>
    </footer>
  )
}
