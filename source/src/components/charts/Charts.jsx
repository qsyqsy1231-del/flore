import { useState } from 'react'
import { useInView, useWidth } from '../../hooks/useScroll'
import { ExampleTag } from '../ui/Primitives'

/** 숫자 표시 — 천 단위 쉼표, 데이터에 소수가 있으면 소수 자릿수를 맞춥니다 */
export function makeFormat(data) {
  const decimals = Math.max(0, ...data.map((d) => (String(d.value).split('.')[1] || '').length))
  return (v) => Number(v).toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

/** 차트 공통 프레임: 제목, 예시 표시, 출처, 표 보기 전환 */
export function ChartFrame({ title, example, source, data, unit = '', children }) {
  const [asTable, setAsTable] = useState(false)
  const fmt = data ? makeFormat(data) : (v) => v
  return (
    <figure className="chart">
      <div className="chart__head">
        <figcaption className="chart__title">{title}</figcaption>
        <div className="chart__tools">
          <ExampleTag show={example} />
          {data && (
            <button type="button" className="chart__switch" onClick={() => setAsTable((v) => !v)} aria-pressed={asTable}>
              {asTable ? '차트 보기' : '표 보기'}
            </button>
          )}
        </div>
      </div>
      {asTable && data ? (
        <table className="chart__table">
          <thead><tr><th>항목</th><th className="num">값</th></tr></thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label}><td>{d.label}</td><td className="num">{fmt(d.value)}{unit}</td></tr>
            ))}
          </tbody>
        </table>
      ) : children}
      {source && <p className="chart__source">{source}</p>}
    </figure>
  )
}

/** 가로 막대 차트 — 호버 시 해당 막대만 강조. highlight 로 기본 강조 항목 지정 */
export function BarChart({ data, unit = '', highlight }) {
  const [ref, inView] = useInView()
  const [hover, setHover] = useState(null)
  const max = Math.max(...data.map((d) => d.value))
  const fmt = makeFormat(data)
  const focus = hover ?? highlight ?? data[0]?.label
  return (
    <div ref={ref} className={`bars ${inView ? 'is-in' : ''}`} onMouseLeave={() => setHover(null)}>
      {data.map((d, i) => {
        const on = d.label === focus
        return (
          <div
            key={d.label}
            className={`bars__row ${on ? 'is-on' : ''}`}
            onMouseEnter={() => setHover(d.label)}
            onFocus={() => setHover(d.label)}
            tabIndex={0}
            aria-label={`${d.label} ${fmt(d.value)}${unit}`}
          >
            <span className="bars__label">{d.label}</span>
            <span className="bars__track">
              <span
                className="bars__fill"
                style={{ width: `${(d.value / max) * 100}%`, transitionDelay: `${i * 60}ms` }}
              />
            </span>
            <span className="bars__value">{fmt(d.value)}{unit}</span>
          </div>
        )
      })}
    </div>
  )
}

/** 꺾은선 차트 — 마우스를 따라 세로선과 값 표시 */
export function LineChart({ data, unit = '', height = 280 }) {
  const [wrapRef, width] = useWidth()
  const [idx, setIdx] = useState(data.length - 1)
  const W = Math.max(width, 280)
  const narrow = W < 520
  const pad = { t: 28, r: 16, b: 32, l: narrow ? 8 : 48 }
  const values = data.map((d) => d.value)
  const lo = 0
  const hi = Math.ceil(Math.max(...values) * 1.15)
  const x = (i) => pad.l + (i * (W - pad.l - pad.r)) / (data.length - 1)
  const y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * (height - pad.t - pad.b)
  const path = data.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d.value)}`).join('')
  const area = `${path}L${x(data.length - 1)},${y(lo)}L${x(0)},${y(lo)}Z`
  const ticks = [0, 0.5, 1].map((t) => Math.round(lo + t * (hi - lo)))
  const fmt = makeFormat(data)
  const short = (v) => (v >= 10000 ? `${Math.round(v / 1000)}k` : fmt(v))

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - r.left
    const i = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * (data.length - 1))
    setIdx(Math.max(0, Math.min(data.length - 1, i)))
  }
  const cur = data[idx]
  const tipLeft = Math.min(Math.max(x(idx), 80), W - 80)

  return (
    <div ref={wrapRef} className="line" style={{ height }}>
      {width > 0 && (
        <svg width={W} height={height} onPointerMove={onMove} onPointerDown={onMove} role="img" aria-label="꺾은선 차트">
          {!narrow && ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid" />
              <text x={pad.l - 8} y={y(t)} className="tick" textAnchor="end" dominantBaseline="middle">{short(t)}</text>
            </g>
          ))}
          {narrow && <line x1={pad.l} x2={W - pad.r} y1={y(lo)} y2={y(lo)} className="grid" />}
          <path d={area} className="line__area" />
          <path d={path} className="line__path" />
          <line x1={x(idx)} x2={x(idx)} y1={pad.t - 8} y2={height - pad.b} className="line__cross" />
          {data.map((d, i) => (
            <circle key={d.label} cx={x(i)} cy={y(d.value)} r={i === idx ? 6 : 3} className={i === idx ? 'line__dot is-on' : 'line__dot'} />
          ))}
          {data.map((d, i) => (
            (!narrow || i % 2 === 0 || i === data.length - 1) && (
              <text key={d.label} x={x(i)} y={height - 10} className="tick" textAnchor="middle">{d.label}</text>
            )
          ))}
        </svg>
      )}
      {cur && width > 0 && (
        <div className="line__tip" style={{ left: tipLeft }}>
          <span>{cur.label}</span><strong>{fmt(cur.value)}{unit}</strong>
        </div>
      )}
    </div>
  )
}

/** 점 차트 (형태 비교용) */
export function DotChart({ data, unit = '' }) {
  const fmt = makeFormat(data)
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="dots">
      {data.map((d) => (
        <div key={d.label} className="dots__row">
          <span className="bars__label">{d.label}</span>
          <span className="dots__track">
            <span className="dots__dot" style={{ left: `${(d.value / max) * 100}%` }} />
          </span>
          <span className="bars__value">{fmt(d.value)}{unit}</span>
        </div>
      ))}
    </div>
  )
}

/** 단위 차트 (형태 비교용) — 1칸 = 1단위 */
export function UnitChart({ data }) {
  return (
    <div className="units">
      {data.map((d) => (
        <div key={d.label} className="units__row">
          <span className="bars__label">{d.label}</span>
          <span className="units__cells">
            {Array.from({ length: d.value }).map((_, i) => <i key={i} />)}
          </span>
          <span className="bars__value">{d.value}</span>
        </div>
      ))}
    </div>
  )
}

/** 관계 매트릭스 — 셀 호버 시 행/열 강조 */
export function Matrix({ axes, matrix }) {
  const [cell, setCell] = useState(null)
  return (
    <div className="matrix" style={{ '--n': axes.length }} onMouseLeave={() => setCell(null)}>
      <span />
      {axes.map((a, j) => (
        <span key={a} className={`matrix__ax top ${cell?.[1] === j ? 'is-on' : ''}`}>{a}</span>
      ))}
      {matrix.map((row, i) => (
        <div key={i} className="matrix__row" style={{ display: 'contents' }}>
          <span className={`matrix__ax ${cell?.[0] === i ? 'is-on' : ''}`}>{axes[i]}</span>
          {row.map((v, j) => (
            <span
              key={j}
              className={`matrix__cell v${v} ${cell && (cell[0] === i || cell[1] === j) ? 'is-line' : ''}`}
              onMouseEnter={() => setCell([i, j])}
              title={`${axes[i]} × ${axes[j]} : ${['없음', '약함', '보통', '강함'][v]}`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

/** 누적 가로 막대 — 행마다 구성 비율, 범례 포함. series: [{ key, label }] */
export function StackChart({ data, series, unit = '' }) {
  const [ref, inView] = useInView()
  const [hover, setHover] = useState(null)
  const totals = data.map((d) => series.reduce((s, k) => s + (d[k.key] || 0), 0))
  const max = Math.max(...totals)
  return (
    <div ref={ref} className={`stack ${inView ? 'is-in' : ''}`}>
      <ul className="stack__legend">
        {series.map((s, i) => (
          <li key={s.key}><i className={`sw s${i}`} />{s.label}</li>
        ))}
      </ul>
      {data.map((d, r) => (
        <div key={d.label} className="stack__row">
          <span className="bars__label">{d.label}</span>
          <span className="stack__track" style={{ width: `${(totals[r] / max) * 100}%` }}>
            {series.map((s, i) => d[s.key] ? (
              <span
                key={s.key}
                className={`stack__seg s${i} ${hover && hover !== `${r}-${i}` ? 'is-dim' : ''}`}
                style={{ flexGrow: d[s.key], transitionDelay: `${r * 60}ms` }}
                onMouseEnter={() => setHover(`${r}-${i}`)}
                onMouseLeave={() => setHover(null)}
                tabIndex={0}
                aria-label={`${d.label} ${s.label} ${d[s.key]}${unit}`}
              >
                {hover === `${r}-${i}` && <em className="stack__tip">{s.label} {d[s.key]}{unit}</em>}
              </span>
            ) : null)}
          </span>
          <span className="bars__value">{totals[r]}{unit}</span>
        </div>
      ))}
    </div>
  )
}

/** 범위 차트 — 항목별 최소~최대 구간을 같은 축 위에 표시 */
export function RangeChart({ data, unit = '' }) {
  const [ref, inView] = useInView()
  const max = Math.ceil(Math.max(...data.map((d) => d.max)) / 5) * 5
  const ticks = [0, max / 2, max]
  return (
    <div ref={ref} className={`rng ${inView ? 'is-in' : ''}`}>
      <div className="rng__row rng__axis" aria-hidden="true">
        <span />
        <span className="rng__ticks">{ticks.map((t) => <em key={t} style={{ left: `${(t / max) * 100}%` }}>{t}{unit}</em>)}</span>
        <span className="rng__text" />
      </div>
      {data.map((d, i) => (
        <div key={d.label} className="rng__row" tabIndex={0} aria-label={`${d.label} ${d.text}`}>
          <span className="bars__label">{d.label}</span>
          <span className="rng__track">
            <span
              className={`rng__bar ${d.open ? 'is-open' : ''}`}
              style={{ left: `${(d.min / max) * 100}%`, width: `${Math.max(((d.max - d.min) / max) * 100, 1.2)}%`, transitionDelay: `${i * 50}ms` }}
            />
          </span>
          <span className="bars__value rng__text">{d.text}</span>
        </div>
      ))}
    </div>
  )
}
