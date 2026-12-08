import { dataPage, pages } from '../content/projectData'
import { Page, Block } from '../components/layout/Page'
import { Reveal, ExampleTag } from '../components/ui/Primitives'
import { ChartFrame, BarChart, LineChart, StackChart, RangeChart } from '../components/charts/Charts'

/**
 * DATA — 조사 데이터를 주제별로 모은 페이지.
 * 내용은 projectData.js 의 dataPage.sections 를 수정하면 자동으로 바뀝니다.
 * 차트 종류: bar(가로 막대) · line(꺾은선) · stack(누적 막대) · range(범위) · table(표) · sub(소제목)
 */
export function Data() {
  const p = pages.data
  return (
    <Page label={p.label} title={p.title} titleKo={p.titleKo} lead={p.lead}>
      {dataPage.sections.map((s) => (
        <Block key={s.id} id={s.id} index={s.index} title={s.title} titleKo={s.titleKo} intro={s.intro}>
          {s.stats && (
            <div className="stats" style={{ '--n': Math.min(s.stats.length, 3) }}>
              {s.stats.map((st, i) => (
                <Reveal key={st.label} className="stats__item" delay={(i % 3) * 70}>
                  <span className="stats__v">{st.value}</span>
                  <span className="stats__l">{st.label}</span>
                  <span className="stats__s">{st.source}</span>
                </Reveal>
              ))}
            </div>
          )}
          {s.charts && (
            <div className="chart-grid">
              {layout(s.charts).map((c) => <DataChart key={c.title} chart={c} />)}
            </div>
          )}
        </Block>
      ))}
      <p className="data-note">{dataPage.mappingNote}</p>
    </Page>
  )
}

/** 반쪽 차트가 홀수로 남으면 마지막 것을 넓게 — 빈 칸 없이 줄이 맞도록 */
const isWide = (c) => c.type !== 'bar' || c.wide || c.data.length > 6
function layout(charts) {
  const out = charts.map((c) => ({ ...c }))
  let run = []
  const flush = () => { if (run.length % 2) run[run.length - 1].wide = true; run = [] }
  out.forEach((c) => { if (isWide(c)) flush(); else run.push(c) })
  flush()
  return out
}

function DataChart({ chart: c }) {
  if (c.type === 'sub') return <h4 className="data-sub">{c.title}</h4>
  if (c.type === 'table') {
    return (
      <figure className="table-wrap chart-grid__wide">
        <div className="chart__head">
          <figcaption className="chart__title">{c.title}</figcaption>
          <ExampleTag show={!!c.example} />
        </div>
        <div className="scroll">
          <table className="data-table">
            <thead><tr>{c.columns.map((col) => <th key={col}>{col}</th>)}</tr></thead>
            <tbody>
              {c.rows.map((r, i) => <tr key={i}>{r.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        {c.note && <p className="chart__note">{c.note}</p>}
        {c.source && <p className="chart__source">{c.source}</p>}
      </figure>
    )
  }
  if (c.type === 'stack' || c.type === 'range') {
    const rows = c.type === 'stack'
      ? c.data.map((d) => ({ label: d.label, value: c.series.map((s) => `${s.label} ${d[s.key] || 0}`).join(' · ') }))
      : c.data.map((d) => ({ label: d.label, value: d.text }))
    return (
      <div className="chart-grid__wide">
        <ChartFrame title={c.title} source={c.source} example={false}>
          {c.type === 'stack' ? <StackChart data={c.data} series={c.series} unit={c.unit} /> : <RangeChart data={c.data} unit={c.unit} />}
          <TableAlt rows={rows} />
          {c.note && <p className="chart__note">{c.note}</p>}
        </ChartFrame>
      </div>
    )
  }
  const wide = c.wide || c.type === 'line' || c.data.length > 6
  return (
    <div className={wide ? 'chart-grid__wide' : ''}>
      <ChartFrame title={c.title} example={!!c.example} source={c.source} data={c.data} unit={c.unit}>
        {c.type === 'line'
          ? <LineChart data={c.data} unit={c.unit} />
          : <BarChart data={c.data} unit={c.unit} highlight={c.highlight} />}
        {c.note && <p className="chart__note">{c.note}</p>}
      </ChartFrame>
    </div>
  )
}

/** 스크린리더용 대체 표 (누적·범위 차트) */
function TableAlt({ rows }) {
  return (
    <div className="sr-only">
      <table><tbody>{rows.map((r) => <tr key={r.label}><th>{r.label}</th><td>{r.value}</td></tr>)}</tbody></table>
    </div>
  )
}
