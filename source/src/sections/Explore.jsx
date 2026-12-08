import { explore as d } from '../content/projectData'
import { Block, Part } from '../components/layout/Page'
import { ImageSlot, Reveal, TextBlock } from '../components/ui/Primitives'
import { MappingExplorer } from '../components/diagrams/Graphics'

/**
 * 01. EXPLORE & ANALYZE — Process 페이지의 첫 번째 단락.
 * 수치·차트·표는 Data 페이지(sections/Data.jsx)에 있습니다.
 */
export function ExploreBlocks() {
  return (
    <>
      <Part id="process-explore" number={d.number} title={d.title} titleKo={d.titleKo} lead={d.lead} />

      <Block id="process-01-1" index="01-1" title="Background & Problem" titleKo="주제 선정 배경 · 문제 인식">
        <div className="cols-2">
          <TextBlock heading={d.background.heading}><p>{d.background.body}</p></TextBlock>
          <TextBlock heading={d.problem.heading}><p>{d.problem.body}</p></TextBlock>
        </div>
      </Block>

      <Block id="process-01-2" index="01-2" title="Research" titleKo={d.research.heading} intro={d.research.body}>
        <ul className="methods methods--3">
          {d.research.methods.map((m) => (
            <li key={m.name}><strong>{m.name}</strong><span>{m.detail}</span></li>
          ))}
        </ul>
        <MappingExplorer tabs={d.research.mapping} />
      </Block>

      <Block id="process-01-3" index="01-3" title="Key Findings & Insight" titleKo="핵심 발견 · 인사이트" intro="자세한 수치는 Data 페이지에 모아 두었습니다.">
        <div className="insights insights--5">
          {d.insights.map((f, i) => (
            <Reveal as="article" key={f.no} className="insight" delay={i * 60}>
              <span className="insight__no">{f.no}</span>
              <h4>{f.title}</h4>
              <p>{f.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="keyfinding">
          <span className="define__label">Key Finding</span>
          <p className="keyfinding__title">{d.keyFinding.title}</p>
          <p className="keyfinding__body"><strong>Insight</strong> {d.keyFinding.insight}</p>
        </Reveal>
      </Block>

      <Block id="process-01-4" index="01-4" title="Problem Definition" titleKo="문제 정의" intro={d.problemDefinition.body}>
        <div className="asis">
          <div className="asis__card">
            <span className="define__label">AS-IS</span>
            <p>{d.problemDefinition.asIs}</p>
          </div>
          <div className="asis__card asis__card--to">
            <span className="define__label">TO-BE</span>
            <p>{d.problemDefinition.toBe}</p>
          </div>
        </div>
      </Block>

      <Block id="process-01-5" index="01-5" title="Target & Persona" titleKo="타깃 분석 · 페르소나">
        <div className="cards cards--3">
          {d.targets.map((t) => (
            <article key={t.role} className="card">
              <span className="card__label">{t.role}</span>
              <h4>{t.name}</h4>
              <p>{t.body}</p>
            </article>
          ))}
        </div>
        <div className="personas">
          {d.personas.map((p, i) => (
            <article key={p.name} className="persona">
              <ImageSlot image={p.image} ratio="1 / 1" className="persona__img" fit="cover" />
              <div className="persona__body">
                <span className="persona__tag">Persona {String(i + 1).padStart(2, '0')}</span>
                <h4>{p.name}</h4>
                <p className="persona__meta">{p.meta}</p>
                <p className="persona__quote">“{p.quote}”</p>
                <div className="persona__lists">
                  <div><span>Goals</span><ul>{p.goals.map((g) => <li key={g}>{g}</li>)}</ul></div>
                  <div><span>Pain points</span><ul>{p.pains.map((g) => <li key={g}>{g}</li>)}</ul></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Block>
    </>
  )
}
