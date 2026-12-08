import { useState } from 'react'
import { useInView } from '../../hooks/useScroll'

/* ==========================================================================
   직접 그린 정보 그래픽 모음 — 모든 내용은 projectData.js 에서 넘겨받습니다.
   ========================================================================== */

/** 경로별 비중: [{ path: ['생산자', …], pct }] */
export function RouteFlow({ routes, unit = '%' }) {
  const max = Math.max(...routes.map((r) => r.pct))
  return (
    <div className="routes">
      {routes.map((r, i) => (
        <div key={i} className={`routes__row ${r.pct === max ? 'is-main' : ''}`}>
          <span className="routes__pct">{r.pct}{unit}</span>
          <div className="routes__path">
            {r.path.map((n, j) => (
              <span key={j} className="routes__step">
                <span className={`routes__node ${j === 0 ? 'is-start' : ''}`}>{n}</span>
                {j < r.path.length - 1 && <span className="routes__arrow" aria-hidden="true">→</span>}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** 단계 흐름: [{ name, tags?: [], result? }] — 단계 아래에 원인/결과를 붙입니다 */
export function StageFlow({ stages, end }) {
  const [on, setOn] = useState(null)
  return (
    <div className="stageflow" onMouseLeave={() => setOn(null)}>
      {stages.map((s, i) => (
        <div key={s.name} className={`stageflow__col ${on === i ? 'is-on' : ''}`} onMouseEnter={() => setOn(i)}>
          <span className="stageflow__node">{s.name}</span>
          {s.result && <span className="stageflow__result">{s.result}</span>}
          {s.tags && <ul className="stageflow__tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
        </div>
      ))}
      {end && <div className="stageflow__col stageflow__col--end"><span className="stageflow__node is-end">{end}</span></div>}
    </div>
  )
}

/** 짧은 칩 목록 */
export function Chips({ items, note }) {
  return (
    <div className="chiplist">
      <ul className="chips">{items.map((c) => <li key={c}>{c}</li>)}</ul>
      {note && <p className="chiplist__note">{note}</p>}
    </div>
  )
}

/** 비교표 */
export function CompareTable({ columns, rows }) {
  return (
    <div className="scroll">
      <table className="data-table compare-table">
        <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  )
}

/** 원인 → 결과 (여러 열) */
export function CauseEffect({ groups }) {
  return (
    <div className="cause">
      {groups.map((g) => (
        <div key={g.title} className="cause__col">
          <h5>{g.title}</h5>
          <ul>
            {g.items.map((it) => (
              <li key={it.cause}><strong>{it.cause}</strong><span>→ {it.effect}</span></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** 원인 카드 (원인 + 사례) */
export function CauseCards({ items }) {
  return (
    <ul className="causecards">
      {items.map((it) => <li key={it.cause}><strong>{it.cause}</strong><span>→ {it.effect}</span></li>)}
    </ul>
  )
}

/** 점 매트릭스: 행 × 열, cells = [[colIndex…], …] */
export function DotMatrix({ columns, rows }) {
  const [hc, setHc] = useState(null)
  return (
    <div className="scroll">
      <table className="dotmatrix" onMouseLeave={() => setHc(null)}>
        <thead>
          <tr><th />{columns.map((c, j) => <th key={c} className={hc === j ? 'is-on' : ''}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row">{r.name}</th>
              {columns.map((c, j) => (
                <td key={c} onMouseEnter={() => setHc(j)} className={hc === j ? 'is-on' : ''}>
                  {r.cols.includes(j) ? <i aria-label={`${r.name} — ${c}`} /> : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** 범위 차트 (순서형 눈금): ticks = ['수시간', …], rows = [{ name, from, to, open?, highlight? }] */
export function RangeChart({ ticks, rows }) {
  const [ref, inView] = useInView()
  const n = ticks.length - 1
  const pct = (v) => `${(Math.min(v, n + 0.35) / (n + 0.35)) * 100}%`
  return (
    <div ref={ref} className={`range ${inView ? 'is-in' : ''}`}>
      <div className="range__ticks">
        <span />
        <div className="range__axis">
          {ticks.map((t, i) => <span key={t} style={{ left: pct(i) }}>{t}</span>)}
        </div>
      </div>
      {rows.map((r) => (
        <div key={r.name} className={`range__row ${r.highlight ? 'is-hl' : ''}`}>
          <span className="range__name">{r.name}</span>
          <div className="range__track">
            {ticks.map((t, i) => <i key={t} className="range__grid" style={{ left: pct(i) }} />)}
            <span className={`range__bar ${r.open ? 'is-open' : ''}`} style={{ left: pct(r.from), width: `calc(${pct(r.to)} - ${pct(r.from)})` }} />
            <span className="range__dot" style={{ left: pct(r.from) }} />
            {!r.open && <span className="range__dot" style={{ left: pct(r.to) }} />}
          </div>
        </div>
      ))}
    </div>
  )
}

/** 절화의 생명력: 유통 구간과 남은 수명을 한 줄로 */
export function LifeBar({ transit, remain, factors }) {
  return (
    <div className="lifebar">
      <div className="lifebar__track">
        <span className="lifebar__seg lifebar__seg--transit">
          <b>수확 → 소비자</b><em>{transit}</em>
        </span>
        <span className="lifebar__seg lifebar__seg--remain">
          <b>소비자에게 남은 생명력</b><em>{remain}</em>
        </span>
      </div>
      {factors && (
        <div className="lifebar__factors"><span>영향 요인</span><ul className="chips">{factors.map((f) => <li key={f}>{f}</li>)}</ul></div>
      )}
    </div>
  )
}

/** 상태 단계 (A–F) — 단계가 내려갈수록 색이 옅어집니다 */
export function StateSteps({ states }) {
  return (
    <ol className="states">
      {states.map((s, i) => (
        <li key={s.code} style={{ '--k': 1 - i / (states.length - 1) }}>
          <span className="states__code">{s.code}</span>
          <strong>{s.name}</strong>
          <span>{s.desc}</span>
        </li>
      ))}
    </ol>
  )
}

/** 번호 붙은 가로 단계 카드 */
export function StepCards({ steps, goal, connector = true }) {
  return (
    <div className="stepcards">
      <ol className={`stepcards__list ${connector ? 'has-line' : ''}`} style={{ '--n': steps.length }}>
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="stepcards__no">{String(i + 1).padStart(2, '0')}</span>
            {s.tag && <span className="stepcards__tag">{s.tag}</span>}
            <strong>{s.title}</strong>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      {goal && <p className="stepcards__goal"><span>GOAL</span>{goal}</p>}
    </div>
  )
}

/** 매체 3종 (Before / During / After) */
export function MediaCards({ media }) {
  return (
    <ol className="mediacards">
      {media.map((m) => (
        <li key={m.name}>
          <span className="mediacards__when">{m.when}</span>
          <span className="mediacards__name">{m.name}</span>
          <strong>{m.title}</strong>
          <ul>{m.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </li>
      ))}
    </ol>
  )
}

/** 매체별 정보 위계 — 탭으로 매체를 바꿔 봅니다 */
export function MediaHierarchy({ media }) {
  const [at, setAt] = useState(0)
  const m = media[at]
  return (
    <div className="hier">
      <div className="seg" role="tablist" aria-label="매체 선택">
        {media.map((x, i) => (
          <button key={x.name} role="tab" aria-selected={i === at} className={i === at ? 'is-on' : ''} onClick={() => setAt(i)}>
            <span>매체 {i + 1}</span>{x.name}
          </button>
        ))}
      </div>
      <div className="hier__levels">
        <div className="hier__level hier__level--p"><span>주요 정보 · Primary</span><p>{m.primary}</p></div>
        <div className="hier__level"><span>보조 정보 · Secondary</span><p>{m.secondary}</p></div>
        <div className="hier__level hier__level--a"><span>사용자 행동</span><p>{m.action}</p></div>
      </div>
      <div className="scroll">
        <table className="data-table hier__table">
          <thead><tr>{m.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {m.rows.map((r, i) => (
              <tr key={i} className={r[0].startsWith('주요') ? 'is-primary' : ''}>
                {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** 서비스 플로우 — 3단계 묶음 */
export function ServicePhases({ phases }) {
  return (
    <div className="phases">
      {phases.map((p, i) => (
        <section key={p.title} className="phases__col">
          <h5><span>{i + 1}</span>{p.title}</h5>
          <ol>
            {p.steps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <em>{s.actor}</em>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}

/** 유저 저니맵 — 감정 곡선은 SVG 로 그립니다 (score 1–5) */
export function JourneyMap({ stages }) {
  const [at, setAt] = useState(null)
  const W = 600, H = 120, pad = 20
  const x = (i) => pad + (i * (W - pad * 2)) / (stages.length - 1)
  const y = (v) => H - 14 - ((v - 1) / 4) * (H - 34)
  const path = stages.map((s, i) => `${i ? 'L' : 'M'}${x(i)},${y(s.score)}`).join('')
  const area = `${path}L${x(stages.length - 1)},${H}L${x(0)},${H}Z`
  return (
    <div className="journey" onMouseLeave={() => setAt(null)}>
      <div className="journey__grid" style={{ '--n': stages.length }}>
        <span className="journey__label">단계</span>
        {stages.map((s, i) => (
          <button key={s.stage} type="button" className={`journey__stage ${at === i ? 'is-on' : ''}`} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)}>
            <em>{String(i + 1).padStart(2, '0')}</em>{s.stage}
          </button>
        ))}
        <span className="journey__label">사용자 목표</span>
        {stages.map((s, i) => <p key={i} className={`journey__cell ${at === i ? 'is-on' : ''}`}>{s.goal}</p>)}
        <span className="journey__label">감정</span>
        <div className="journey__curve">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <path d={area} className="journey__area" />
            <path d={path} className="journey__line" vectorEffect="non-scaling-stroke" />
          </svg>
          {stages.map((s, i) => (
            <span key={i} className={`journey__dot ${at === i ? 'is-on' : ''}`} style={{ left: `${(x(i) / W) * 100}%`, top: `${(y(s.score) / H) * 100}%` }} />
          ))}
        </div>
        <span className="journey__label">생각</span>
        {stages.map((s, i) => (
          <div key={i} className={`journey__cell journey__quotes ${at === i ? 'is-on' : ''}`}>
            {s.quotes.map((q) => <q key={q}>{q}</q>)}
          </div>
        ))}
        <span className="journey__label">사용자 요구</span>
        {stages.map((s, i) => <p key={i} className={`journey__cell journey__need ${at === i ? 'is-on' : ''}`}>{s.need}</p>)}
      </div>
    </div>
  )
}

/** 반원 게이지 — 두 값의 비율 */
export function Gauge({ total, parts }) {
  const [ref, inView] = useInView()
  const [main, sub] = parts
  const share = sub.value / (main.value + sub.value)
  const R = 90, C = Math.PI * R
  return (
    <div ref={ref} className={`gauge ${inView ? 'is-in' : ''}`}>
      <svg viewBox="0 0 220 120" role="img" aria-label={`${main.label} ${main.pct}, ${sub.label} ${sub.pct}`}>
        <path d="M20 110 A90 90 0 0 1 200 110" className="gauge__bg" />
        <path d="M20 110 A90 90 0 0 1 200 110" className="gauge__main" style={{ strokeDasharray: C, strokeDashoffset: inView ? C * share : C }} />
        <path d="M200 110 A90 90 0 0 0 20 110" className="gauge__sub" style={{ strokeDasharray: C, strokeDashoffset: inView ? C * (1 - share) : C }} />
      </svg>
      <div className="gauge__center"><span>{total.label}</span><strong>{total.value}</strong></div>
      <div className="gauge__legend">
        <span><i className="is-main" />{main.label}<b>{main.pct}</b><em>{main.note}</em></span>
        <span><i className="is-sub" />{sub.label}<b>{sub.pct}</b><em>{sub.note}</em></span>
      </div>
    </div>
  )
}

/** 예식 후 꽃의 경로 — 세로 단계 + 옆으로 빠지는 경로 */
export function WastePath({ steps }) {
  const [at, setAt] = useState(0)
  return (
    <ol className="waste">
      {steps.map((s, i) => (
        <li key={s.title} className={i <= at ? 'is-on' : ''} onMouseEnter={() => setAt(i)}>
          <button type="button" onClick={() => setAt(i)} onFocus={() => setAt(i)}>
            <span className="waste__no">STEP {String(i + 1).padStart(2, '0')}</span>
            <strong>{s.title}</strong>
            <span className="waste__body">{s.body}</span>
          </button>
          {s.branch && <span className="waste__branch">↳ {s.branch}</span>}
        </li>
      ))}
    </ol>
  )
}

/** 비용 눈금 — 0 ~ max 사이에 구간과 점 표시 */
export function CostScale({ max, maxLabel, marks }) {
  const pct = (v) => `${(v / max) * 100}%`
  return (
    <div className="cost">
      <div className="cost__track">
        {marks.map((m) => (m.to
          ? <span key={m.label} className="cost__range" style={{ left: pct(m.from), width: `calc(${pct(m.to)} - ${pct(m.from)})` }} />
          : <span key={m.label} className="cost__tick" style={{ left: pct(m.from) }} />))}
      </div>
      <div className="cost__labels">
        {marks.map((m, i) => (
          <span key={m.label} className={`cost__label ${i % 2 ? 'is-down' : ''}`} style={{ left: pct(m.to ? (m.from + m.to) / 2 : m.from) }}>
            <b>{m.value}</b>{m.label}
          </span>
        ))}
      </div>
      <div className="cost__ends"><span>0원</span><span>{maxLabel}</span></div>
    </div>
  )
}

/** 팔레트 변화 */
export function PaletteEvolution({ palettes }) {
  return (
    <div className="palettes">
      {palettes.map((p) => (
        <div key={p.name} className="palettes__row">
          <div className="palettes__meta"><span>{p.week}</span><strong>{p.name}</strong>{p.concept && <em>{p.concept}</em>}</div>
          <div className="palettes__chips">
            {p.colors.map((c) => (
              <span key={c.hex} style={{ background: c.hex }} title={`${c.name} ${c.hex}`}>
                <em style={{ color: c.dark ? '#fff' : '#111' }}>{c.hex}</em>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** 키워드 그리드 */
export function KeywordGrid({ items }) {
  return (
    <ul className="keywords">
      {items.map((k) => <li key={k.en}><strong>{k.en}</strong><span>{k.ko}</span></li>)}
    </ul>
  )
}

/** 데이터 맵핑 탐색기 — 6가지 기준을 탭으로 */
export function MappingExplorer({ tabs }) {
  const [at, setAt] = useState(0)
  const t = tabs[at]
  return (
    <div className="mapping">
      <div className="seg seg--wrap" role="tablist" aria-label="데이터 맵핑 기준">
        {tabs.map((x, i) => (
          <button key={x.name} role="tab" aria-selected={i === at} className={i === at ? 'is-on' : ''} onClick={() => setAt(i)}>{x.name}</button>
        ))}
      </div>
      <p className="mapping__desc">{t.desc}</p>
      <div className="mapping__grid">
        {t.panels.map((p) => (
          <figure key={p.title} className={`panel ${p.wide ? 'panel--wide' : ''}`}>
            <figcaption>{p.title}{p.sub && <span>{p.sub}</span>}</figcaption>
            <Panel p={p} />
          </figure>
        ))}
      </div>
    </div>
  )
}

function Panel({ p }) {
  switch (p.kind) {
    case 'routes': return <RouteFlow routes={p.routes} />
    case 'stages': return <StageFlow stages={p.stages} end={p.end} />
    case 'chips': return <Chips items={p.items} note={p.note} />
    case 'table': return <CompareTable columns={p.columns} rows={p.rows} />
    case 'cause': return <CauseEffect groups={p.groups} />
    case 'causecards': return <CauseCards items={p.items} />
    case 'matrix': return <DotMatrix columns={p.columns} rows={p.rows} />
    case 'range': return <RangeChart ticks={p.ticks} rows={p.rows} />
    case 'life': return <LifeBar transit={p.transit} remain={p.remain} factors={p.factors} />
    case 'states': return <StateSteps states={p.states} />
    case 'stats':
      return (
        <div className="ministats">
          {p.items.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
        </div>
      )
    default: return null
  }
}
