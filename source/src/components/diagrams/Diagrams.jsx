import { useState } from 'react'
import { useLightbox } from '../ui/Lightbox'

/** 프로젝트 프로세스 타임라인 — 마우스를 올리면 단계가 강조됩니다 (페이지 이동 없음) */
export function ProcessTimeline({ steps }) {
  const [hover, setHover] = useState(null)
  return (
    <ol className="timeline" onMouseLeave={() => setHover(null)}>
      {steps.map((s, i) => (
        <li key={s.id} className={`timeline__step ${hover === i ? 'is-on' : ''}`} onMouseEnter={() => setHover(i)}>
          <span className="timeline__i">{String(i + 1).padStart(2, '0')}</span>
          <span className="timeline__bar" aria-hidden="true" />
          <span className="timeline__name">{s.step}</span>
          <span className="timeline__ko">{s.ko}</span>
          <span className="timeline__period">{s.period}</span>
          <span className="timeline__note">{s.note}</span>
        </li>
      ))}
    </ol>
  )
}

/** Information Architecture / Sitemap 트리 — 1차 메뉴 클릭 시 하위 강조 */
export function SiteTree({ ia }) {
  const [sel, setSel] = useState(null)
  return (
    <div className="tree">
      <div className="tree__root"><span>{ia.root}</span></div>
      <div className="tree__stem" aria-hidden="true" />
      <div className="tree__level" style={{ '--n': ia.children.length }}>
        {ia.children.map((c, i) => (
          <div key={c.name} className={`tree__col ${sel === i ? 'is-on' : ''} ${sel !== null && sel !== i ? 'is-dim' : ''}`}>
            <button type="button" className="tree__node" onClick={() => setSel(sel === i ? null : i)} aria-pressed={sel === i}>
              {c.name}
            </button>
            <ul>
              {c.children.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/** User Flow — 단계를 순서대로 강조하며 재생 */
export function UserFlow({ steps }) {
  const [at, setAt] = useState(0)
  return (
    <div className="flow">
      <ol className="flow__list">
        {steps.map((s, i) => (
          <li key={s} className={i <= at ? 'is-on' : ''}>
            <button type="button" onClick={() => setAt(i)}>
              <span className="flow__n">{i + 1}</span>
              <span className="flow__t">{s}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="flow__ctrl">
        <button type="button" onClick={() => setAt((a) => Math.max(0, a - 1))} disabled={at === 0}>← 이전</button>
        <span>{at + 1} / {steps.length}</span>
        <button type="button" onClick={() => setAt((a) => Math.min(steps.length - 1, a + 1))} disabled={at === steps.length - 1}>다음 →</button>
      </div>
    </div>
  )
}

/** 문제 → 인사이트 → 전략 → 솔루션 다이어그램 */
export function SolutionDiagram({ solution }) {
  const nodes = [
    { k: 'Problem', v: solution.problem },
    { k: 'Insight', v: solution.insight },
    { k: 'Strategy', v: solution.strategy },
    { k: 'Solution', v: solution.outcome },
  ]
  return (
    <div className="solution">
      {nodes.map((n, i) => (
        <div key={n.k} className={`solution__node ${i === nodes.length - 1 ? 'is-final' : ''}`}>
          <span className="solution__k">{n.k}</span>
          <span className="solution__v">{n.v}</span>
        </div>
      ))}
    </div>
  )
}

/** Before / After 드래그 비교 슬라이더 */
export function BeforeAfter({ before, after }) {
  const [pos, setPos] = useState(50)
  const open = useLightbox()
  const pane = (img, side) => (
    img.src
      ? <img src={img.src} alt={img.label} draggable="false" />
      : <span className={`ba__ph ba__ph--${side}`}><strong>{img.label}</strong><em>public/{img.file}</em></span>
  )
  return (
    <div className="ba">
      <div className="ba__stage" style={{ '--pos': `${pos}%` }}>
        <div className="ba__layer ba__after">{pane(after, 'after')}</div>
        <div className="ba__layer ba__before">{pane(before, 'before')}</div>
        <span className="ba__handle" aria-hidden="true"><i>⟷</i></span>
        <span className="ba__tag ba__tag--l">Before</span>
        <span className="ba__tag ba__tag--r">After</span>
        <input
          type="range" min="0" max="100" value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Before / After 비교 위치"
          className="ba__range"
        />
      </div>
      <div className="ba__links">
        <button type="button" onClick={() => open(before)}>Before 크게 보기</button>
        <button type="button" onClick={() => open(after)}>After 크게 보기</button>
      </div>
    </div>
  )
}
