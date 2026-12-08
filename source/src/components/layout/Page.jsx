import { useEffect, useState } from 'react'
import { meta } from '../../content/projectData'
import { scrollToId } from '../../hooks/useScroll'

/**
 * 하위 페이지 공통 레이아웃 — 페이지 제목 + 왼쪽 목차 + 오른쪽 본문.
 * 목차는 본문 안의 <Part>(단락 제목)와 <Block>(소주제)에서 자동으로 만들어집니다.
 */
export function Page({ label, title, titleKo, lead, children }) {
  const [toc, setToc] = useState([])
  const [active, setActive] = useState(null)

  useEffect(() => {
    const nodes = [...document.querySelectorAll('[data-toc], [data-toc-group]')]
    setToc(nodes.map((n) => ({
      id: n.id,
      label: n.dataset.toc ?? n.dataset.tocGroup,
      index: n.dataset.index,
      group: n.hasAttribute('data-toc-group'),
    })))
    const blocks = nodes.filter((n) => n.hasAttribute('data-toc'))
    const update = () => {
      const line = window.innerHeight * 0.3
      let cur = blocks[0]?.id
      for (const b of blocks) if (b.getBoundingClientRect().top <= line) cur = b.id
      setActive(cur)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  // 모바일 가로 목차: 현재 항목이 보이도록 스크롤
  useEffect(() => {
    const el = document.querySelector('.toc a.is-active')
    const bar = el?.closest('.toc')
    if (el && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: el.offsetLeft - 20, behavior: 'smooth' })
    }
  }, [active])

  return (
    <>
      <header className="page-head wrap">
        <div className="page-head__tags">
          {label && <span className="badge badge--num">{label}</span>}
          {meta.isDraft && <span className="badge">임시 콘텐츠</span>}
        </div>
        <h1 className="page-head__title">{title}</h1>
        <p className="page-head__lead">
          <strong>{titleKo}</strong> — {lead}
        </p>
      </header>

      <div className="page-body wrap">
        <nav className="toc" aria-label={`${title} 목차`}>
          <ol>
            {toc.map((t) => (
              <li key={t.id} className={t.group ? 'toc__group' : ''}>
                <a
                  href={`#${t.id}`}
                  className={active === t.id ? 'is-active' : ''}
                  onClick={(e) => { e.preventDefault(); scrollToId(t.id) }}
                >
                  <span>{t.index}</span>{t.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="page-content">{children}</div>
      </div>
    </>
  )
}

/** 한 페이지 안의 큰 단락 제목 (예: Process 페이지의 01 / 02 / 03). 목차에 그룹으로 표시됩니다. */
export function Part({ id, number, title, titleKo, lead }) {
  return (
    <header id={id} className="part" data-toc-group={title} data-index={number}>
      <span className="part__no">{number}</span>
      <div>
        <h2 className="part__title">{title}</h2>
        <p className="part__lead"><strong>{titleKo}</strong> — {lead}</p>
      </div>
    </header>
  )
}

/** 페이지 안의 소주제 블록 — 번호·제목·설명 + 콘텐츠. 목차에 자동 등록됩니다. */
export function Block({ id, index, title, titleKo, intro, children }) {
  return (
    <section id={id} className="block" data-toc={titleKo || title} data-index={index}>
      <header className="block__head">
        <p className="block__eyebrow">{index} · {title}</p>
        <h3 className="block__title">{titleKo || title}</h3>
        {intro && <p className="block__intro">{intro}</p>}
      </header>
      <div className="block__content">{children}</div>
    </section>
  )
}
