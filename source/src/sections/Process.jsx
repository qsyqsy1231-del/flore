import { pages } from '../content/projectData'
import { Page } from '../components/layout/Page'
import { ExploreBlocks } from './Explore'
import { StrategyBlocks } from './Strategy'
import { VisualizationBlocks } from './Visualization'

/** PROCESS — 01 탐색·분석 → 02 정보디자인 전략 → 03 시각화·디자인 발전을 한 페이지에 */
export function Process() {
  const p = pages.process
  return (
    <Page label={p.label} title={p.title} titleKo={p.titleKo} lead={p.lead}>
      <ExploreBlocks />
      <StrategyBlocks />
      <VisualizationBlocks />
    </Page>
  )
}
