import { overview, process, meta, outcome } from '../content/projectData'
import { ImageSlot } from '../components/ui/Primitives'
import { ProcessTimeline } from '../components/diagrams/Diagrams'

/**
 * HOME — 프로젝트 개요만 보여주는 첫 페이지.
 * 다른 페이지로 넘어가는 버튼·링크는 두지 않고, 이동은 상단 메뉴로만 합니다.
 */
export function Home() {
  return (
    <>
      <section className="home-hero wrap" aria-labelledby="home-title">
        <div className="home-hero__text">
          <p className="home-hero__kicker">
            {overview.kicker}
            {meta.isDraft && <span className="badge">임시 콘텐츠</span>}
          </p>
          <h1 id="home-title" className="home-hero__title">{overview.title.replace('\n', ' ')}</h1>
          <p className="home-hero__ko">{overview.titleKo}</p>
          <p className="home-hero__statement">{overview.statement}</p>
        </div>
        <div className="home-hero__side">
          <p className="home-hero__intro">{overview.intro}</p>
          <a className="home-hero__cta" href={outcome.finalDesign.website.url} target="_blank" rel="noopener noreferrer">
            FLORE 웹사이트 바로가기 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <div className="wrap">
        <ImageSlot image={overview.heroImage} ratio="16 / 9" className="home-visual" fit="cover" />
      </div>

      <section className="wrap home-facts" aria-label="프로젝트 정보">
        <dl className="facts">
          {overview.facts.map((f) => (
            <div key={f.label} className="facts__item">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap home-section">
        <div className="home-section__head">
          <p className="block__eyebrow">Intent</p>
          <h2 className="block__title">기획 의도</h2>
        </div>
        <p className="home-section__body">{overview.intent}</p>
      </section>

      <section className="wrap home-section">
        <div className="home-section__head">
          <p className="block__eyebrow">Process</p>
          <h2 className="block__title">전체 프로세스</h2>
        </div>
        <ProcessTimeline steps={process} />
      </section>
    </>
  )
}
