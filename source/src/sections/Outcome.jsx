import { outcome as d, pages } from '../content/projectData'
import { Page, Block } from '../components/layout/Page'
import { ImageSlot, Reveal, ExampleTag } from '../components/ui/Primitives'
import { Gauge, CostScale, WastePath } from '../components/diagrams/Graphics'

/** 04. FINAL OUTCOME */
export function Outcome() {
  return (
    <Page label={pages.outcome.label} title={pages.outcome.title} titleKo={pages.outcome.titleKo} lead={pages.outcome.lead}>
      <DataViz />
      <FinalDesign />
      <Improvement />
      <Conclusion />
    </Page>
  )
}

function DataViz() {
  const v = d.dataViz
  return (
    <Block id="outcome-04-1" index="04-1" title="Data Visualization" titleKo="데이터 시각화" intro="최종 웹사이트 ABOUT 페이지에서 보여 주는 핵심 데이터를 다시 그렸습니다.">
      <Reveal as="p" className="message">{v.message}</Reveal>
      <div className="viz-pair">
        <figure className="chart">
          <figcaption className="chart__title">결혼식에 쓰이는 꽃, 그중 다시 쓰이는 꽃</figcaption>
          <Gauge total={v.gauge.total} parts={v.gauge.parts} />
          <p className="chart__source">{v.source}</p>
        </figure>
        <figure className="chart">
          <figcaption className="chart__title">결혼식 꽃 장식 비용</figcaption>
          <CostScale {...v.cost} />
          <p className="chart__source">{v.cost.source}</p>
        </figure>
      </div>
      <figure className="chart">
        <figcaption className="chart__title">예식이 끝난 꽃, 어디로 갈까요? <span className="muted">단계를 누르면 따라 내려갑니다</span></figcaption>
        <WastePath steps={v.path} />
      </figure>
      <div className="viz-pair">
        <figure className="chart">
          <figcaption className="chart__title">서울 지역별 예식 꽃 폐기</figcaption>
          <div className="ministats ministats--3">{v.seoul.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
        </figure>
        <figure className="chart">
          <div className="chart__head">
            <figcaption className="chart__title">FLORE가 이어가는 꽃의 가치</figcaption>
            <ExampleTag show={v.impact.example}>예시 데이터 · 가정한 값</ExampleTag>
          </div>
          <div className="ministats ministats--3">{v.impact.items.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
          <p className="chart__source">{v.impact.note}</p>
        </figure>
      </div>
      <div className="dataviz__read">
        <span className="eyebrow">Interpretation · 해석</span>
        <p>{v.interpretation}</p>
      </div>
    </Block>
  )
}

function FinalDesign() {
  const f = d.finalDesign
  return (
    <Block id="outcome-04-2" index="04-2" title="Final Design" titleKo="최종 디자인">
      <a className="sitelink" href={f.website.url} target="_blank" rel="noreferrer">
        <span className="sitelink__label">Website</span>
        <strong>{f.website.name}</strong>
        <span className="sitelink__url">{f.website.url.replace('https://', '')}</span>
        <ul className="chips">{f.website.pages.map((p) => <li key={p}>{p}</li>)}</ul>
        <span className="sitelink__go">사이트 열기 ↗</span>
      </a>
      <div className="subhead"><h4>소개 영상</h4></div>
      <div className="proto__stage">
        {f.video.src ? (
          <video src={f.video.src} controls playsInline />
        ) : (
          <div className="proto__ph">
            <span className="proto__play" aria-hidden="true" />
            <strong>{f.video.label}</strong>
            <span>public/{f.video.file} 에 영상을 넣으면 재생됩니다</span>
          </div>
        )}
      </div>
      <div className="subhead"><h4>판넬 · 태그 디자인</h4></div>
      <div className="gallery gallery--2">
        <ImageSlot image={f.panel} ratio="3 / 4" caption={f.panel.label} />
        <ImageSlot image={f.tag} ratio="3 / 4" caption={f.tag.label} />
      </div>
    </Block>
  )
}

function Improvement() {
  return (
    <Block id="outcome-04-3" index="04-3" title="Improvement" titleKo="한계 · 개선 · 발전 가능성">
      <div className="improve">
        {d.improvement.map((it, i) => (
          <Reveal as="article" key={it.title} className="improve__item" delay={i * 80}>
            <span className="improve__arrow" aria-hidden="true">{['—', '↻', '→'][i] ?? '→'}</span>
            <h4>{it.title}</h4>
            <p>{it.body}</p>
          </Reveal>
        ))}
      </div>
    </Block>
  )
}

function Conclusion() {
  const c = d.conclusion
  return (
    <Block id="outcome-04-4" index="04-4" title="Conclusion" titleKo="결론">
      <Reveal className="conclusion">
        <span className="concept__label">Conclusion</span>
        <p className="conclusion__statement">{c.statement}</p>
      </Reveal>
      <div className="cards cards--3">
        {c.items.map((it) => (
          <article key={it.title} className="card">
            <h4>{it.title}</h4>
            <p>{it.body}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}
