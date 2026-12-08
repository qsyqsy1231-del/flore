import { strategy as d } from '../content/projectData'
import { Block, Part } from '../components/layout/Page'
import { Reveal } from '../components/ui/Primitives'
import { SiteTree, UserFlow, SolutionDiagram } from '../components/diagrams/Diagrams'
import { StepCards, MediaCards, MediaHierarchy, ServicePhases, JourneyMap } from '../components/diagrams/Graphics'

/** 02. INFORMATION DESIGN STRATEGY — 간결하게 핵심 전략만 */
export function StrategyBlocks() {
  return (
    <>
      <Part id="process-strategy" number={d.number} title={d.title} titleKo={d.titleKo} lead={d.lead} />
      {/* 컨셉 & 전략 요소 */}
      <Block id="process-02-1" index="02-1" title="Concept & Strategy" titleKo="핵심 컨셉 · 전략" intro={d.concept.body}>
        <Reveal className="concept">
          <span className="concept__label">Concept Keyword</span>
          <p className="concept__en">{d.concept.keyword}</p>
          <p className="concept__ko">{d.concept.keywordKo}</p>
          <ul className="chips">{d.concept.sub.map((s) => <li key={s}>{s}</li>)}</ul>
        </Reveal>
        <div className="cards cards--2">
          {d.pillars.map((p, i) => (
            <article key={p.title} className="card">
              <span className="card__label">Strategy {String(i + 1).padStart(2, '0')}</span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
        <div className="subhead"><h4>정보 전달 순서</h4><p>꽃의 폐기 문제에서 새로운 활용 경험까지</p></div>
        <StepCards steps={d.delivery} goal={d.deliveryGoal} />
        <div className="subhead"><h4>매체 및 인터랙션</h4><p>사용자와 운영 과정에 맞는 정보 경험 설계</p></div>
        <MediaCards media={d.media} />
      </Block>

      <Block id="process-02-2" index="02-2" title="Information Architecture" titleKo="정보 구조 · 사이트맵" intro="최종 웹사이트의 페이지 구조입니다. 1차 메뉴를 누르면 하위 구조가 강조됩니다.">
        <SiteTree ia={d.ia} />
        <div className="subhead"><h4>매체별 정보 위계</h4><p>Primary — 지금 행동하기 위해 꼭 알아야 하는 정보 · Secondary — 이해를 돕고 경험의 가치를 높이는 정보</p></div>
        <MediaHierarchy media={d.hierarchy} />
      </Block>

      <Block id="process-02-3" index="02-3" title="User Flow" titleKo="사용자 흐름" intro="서비스 신청자(신랑·신부)의 웹사이트 이용 흐름입니다.">
        <UserFlow steps={d.flow} />
        <div className="subhead"><h4>서비스 플로우</h4><p>신청부터 꽃 전달까지 3단계 12과정</p></div>
        <ServicePhases phases={d.servicePhases} />
        <div className="subhead"><h4>서비스 신청자 유저 저니맵</h4><p>단계에 마우스를 올리면 해당 열이 강조됩니다</p></div>
        <JourneyMap stages={d.journey} />
      </Block>

      <Block id="process-02-4" index="02-4" title="Scenario" titleKo="시나리오" intro="서비스 신청부터 잔여 꽃 처리까지, FLORE가 운영되는 9단계 흐름입니다.">
        <ol className="scenario-list">
          {d.scenario.map((sc, i) => (
            <li key={sc.title}>
              <span className="scenario-list__no">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <strong>{sc.title}</strong>
                <em>{sc.actor}</em>
                <p>{sc.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="process-02-5" index="02-5" title="Solution" titleKo="문제 해결을 위한 솔루션" intro={d.solution.body}>
        <SolutionDiagram solution={d.solution} />
        <div className="subhead"><h4>꽃의 재사용을 실현하는 서비스 프로세스</h4><p>행사 후 남은 꽃을 수거부터 전달까지 4단계로 관리합니다</p></div>
        <StepCards steps={d.process} goal={d.goal} />
      </Block>
    </>
  )
}
