import { useState } from 'react'
import { visualization as d } from '../content/projectData'
import { Block, Part } from '../components/layout/Page'
import { ImageSlot, Reveal } from '../components/ui/Primitives'
import { PaletteEvolution, KeywordGrid } from '../components/diagrams/Graphics'

/** 03. VISUALIZATION & DESIGN DEVELOPMENT — 가장 비중 있는 섹션, 이미지 중심 */
export function VisualizationBlocks() {
  return (
    <>
      <Part id="process-visualization" number={d.number} title={d.title} titleKo={d.titleKo} lead={d.lead} />
      <Benchmarking />
      <Direction />
      <Motif />
      <VisualSystem />
      <Development />
    </>
  )
}

function Benchmarking() {
  const b = d.benchmarking
  return (
    <Block id="process-03-1" index="03-1" title="Benchmarking" titleKo="벤치마킹" intro={b.body}>
      <div className="bench">
        {b.items.map((it, i) => (
          <Reveal as="article" key={it.name} className="bench__item" delay={i * 80}>
            <ImageSlot image={it.image} ratio="4 / 3" fit="cover" />
            <div className="bench__meta">
              <span className="bench__i">R{String(i + 1).padStart(2, '0')}</span>
              <h4>{it.name}</h4>
              <p className="muted">{it.type}</p>
              <p className="bench__point"><span>적용 포인트</span>{it.point}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="takeaway"><span>Insight</span>{b.takeaway}</p>
    </Block>
  )
}

function Direction() {
  const v = d.direction
  return (
    <Block id="process-03-2" index="03-2" title="Visualization Direction" titleKo="시각화 방향성" intro={v.body}>
      {v.media.map((m) => (
        <section key={m.name} className="vizplan">
          <h4 className="vizplan__h"><span>{m.label}</span>{m.name}</h4>
          <div className="vizplan__grid">
            {m.items.map((it) => (
              <article key={it.info} className="vizcard">
                <div className="vizcard__art"><Sketch type={it.sketch} /></div>
                <span className="vizcard__page">{it.page}</span>
                <strong>{it.info}</strong>
                <span className="vizcard__method">{it.method}</span>
                <p>→ {it.purpose}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </Block>
  )
}

/** 시각화 방식 미니 스케치 (직접 그린 SVG) */
function Sketch({ type }) {
  const A = 'var(--accent)', M = 'var(--data-muted)', I = 'var(--ink-2)'
  const box = { viewBox: '0 0 160 90', 'aria-hidden': true }
  const ring = (n, r, f) => Array.from({ length: n }).map((_, i) => {
    const t = (i / n) * Math.PI * 2 - Math.PI / 2
    return f(80 + r * Math.cos(t), 45 + r * Math.sin(t), i)
  })
  switch (type) {
    case 'cycle':
      return (<svg {...box}><circle cx="80" cy="45" r="32" fill="none" stroke={M} strokeDasharray="3 4" />{ring(5, 32, (x, y, i) => <circle key={i} cx={x} cy={y} r={9} fill={i === 0 ? A : M} />)}</svg>)
    case 'bars':
      return (<svg {...box}>{[60, 42, 30, 52, 22].map((h, i) => <rect key={i} x={22 + i * 24} y={78 - h} width="16" height={h} rx="3" fill={i === 0 ? A : M} />)}<line x1="14" x2="146" y1="78" y2="78" stroke={M} /></svg>)
    case 'table':
      return (<svg {...box}>{[0, 1, 2, 3].map((r) => <g key={r}><circle cx="30" cy={18 + r * 18} r="5" fill={r === 0 ? A : I} /><rect x="44" y={15 + r * 18} width="40" height="6" rx="3" fill={M} /><rect x="94" y={15 + r * 18} width={20 + r * 8} height="6" rx="3" fill={r === 0 ? A : M} /></g>)}</svg>)
    case 'flow':
      return (<svg {...box}><rect x="14" y="36" width="30" height="18" rx="5" fill={A} />{[20, 56].map((y, i) => <g key={i}><path d={`M44 45 L66 ${y + 9}`} stroke={M} fill="none" /><rect x="66" y={y} width="30" height="18" rx="5" fill={M} /><path d={`M96 ${y + 9} L114 ${y + 9}`} stroke={M} /><rect x="114" y={y} width="30" height="18" rx="5" fill={M} /></g>)}</svg>)
    case 'ratio':
      return (<svg {...box}><rect x="14" y="30" width="132" height="16" rx="8" fill={M} /><rect x="14" y="30" width="86" height="16" rx="8" fill={A} /><rect x="14" y="56" width="50" height="6" rx="3" fill={I} /><rect x="104" y="56" width="42" height="6" rx="3" fill={M} /></svg>)
    case 'color':
      return (<svg {...box}>{['#F775A9', '#BECC4F', '#8666FF', '#FBD8DF'].map((c, i) => <g key={c}><rect x={16 + i * 34} y="22" width="26" height="26" rx="6" fill={c} /><rect x={16 + i * 34} y="56" width="26" height="5" rx="2.5" fill={M} /></g>)}</svg>)
    case 'count':
      return (<svg {...box}>{Array.from({ length: 10 }).map((_, i) => <g key={i} fill={i < 6 ? A : M}><circle cx={24 + (i % 5) * 28} cy={i < 5 ? 22 : 54} r="6" /><rect x={18 + (i % 5) * 28} y={i < 5 ? 30 : 62} width="12" height="10" rx="4" /></g>)}</svg>)
    case 'keyword':
      return (<svg {...box}><circle cx="34" cy="45" r="16" fill={A} />{[0, 1, 2].map((i) => <rect key={i} x="62" y={28 + i * 14} width={70 - i * 16} height="7" rx="3.5" fill={i === 0 ? I : M} />)}</svg>)
    case 'compose':
      return (<svg {...box}>{ring(6, 30, (x, y, i) => <g key={i}><line x1="80" y1="45" x2={x} y2={y} stroke={M} /><circle cx={x} cy={y} r="7" fill={i % 2 ? M : I} /></g>)}<circle cx="80" cy="45" r="8" fill={A} /></svg>)
    case 'care':
      return (<svg {...box}>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={18 + i * 34} y="22" width="26" height="26" rx="13" fill={i === 0 ? A : M} /><rect x={18 + i * 34} y="56" width="26" height="5" rx="2.5" fill={M} /></g>)}</svg>)
    default:
      return null
  }
}

function Motif() {
  const m = d.motif
  return (
    <Block id="process-03-3" index="03-3" title="Design Motif" titleKo="디자인 모티브" intro={m.body}>
      <div className="subhead"><h4>모티브 키워드</h4></div>
      <KeywordGrid items={m.keywords} />
      <div className="subhead"><h4>컬러 팔레트의 변화</h4><p>초기 → 피드백 반영 → 최종 웹사이트</p></div>
      <PaletteEvolution palettes={m.palettes} />
      <div className="gallery gallery--2">
        {m.gallery.map((im) => <ImageSlot key={im.file} image={im} ratio="16 / 9" caption={im.label} />)}
      </div>
    </Block>
  )
}

/** 최종 웹사이트 코드에 있는 SVG 아이콘 (flore-kr.github.io/flore) */
const SITE_ICONS = {
  bloom: <g fill="currentColor"><circle cx="32" cy="32" r="27" /><circle cx="68" cy="32" r="27" /><circle cx="32" cy="68" r="27" /><circle cx="68" cy="68" r="27" /></g>,
  leaf: <g fill="currentColor"><path d="M12 2.5c1.6 0 2.8 1.2 2.8 2.7 0 .5-.1.9-.4 1.3 1.1-.5 2.5-.3 3.3.9.8 1.2.5 2.6-.5 3.4-.3.3-.7.4-1 .5.5.4.8 1 .9 1.6.1 1.4-1 2.7-2.6 2.8-.5 0-1-.1-1.4-.4V18h-2.2v-2.8c-.4.3-.9.4-1.4.4-1.6-.1-2.7-1.4-2.6-2.8.1-.6.4-1.2.9-1.6-.3-.1-.7-.2-1-.5-1-.8-1.3-2.2-.5-3.4.8-1.2 2.2-1.4 3.3-.9-.3-.4-.4-.8-.4-1.3C9.2 3.7 10.4 2.5 12 2.5Z" /><rect x="10.9" y="17" width="2.2" height="5" rx="1" /></g>,
  cut: <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8 7.5 20 17M8 16.5 20 7" /></g>,
  drop: <path fill="currentColor" d="M12 2.5c3.2 4.4 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.8-6.6 6-11Z" />,
  temp: <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0Z" /><path d="M12 9v7" /></g>,
  spark: <path fill="currentColor" d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Zm7 12 .9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14Z" />,
  bag: <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></g>,
  tree: <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21v-6" /><path d="M12 3 6 11h3l-3 5h12l-3-5h3L12 3Z" /></g>,
  heart: <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  chev: <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />,
}

function SiteIcon({ id }) {
  return (
    <svg viewBox={id === 'bloom' ? '0 0 100 100' : '0 0 24 24'} aria-hidden="true">{SITE_ICONS[id]}</svg>
  )
}

function VisualSystem() {
  const s = d.system
  const [copied, setCopied] = useState(null)
  const copy = async (hex) => {
    try { await navigator.clipboard.writeText(hex); setCopied(hex) } catch { setCopied(null) }
    setTimeout(() => setCopied(null), 1400)
  }
  return (
    <Block id="process-03-4" index="03-4" title="Visual System" titleKo="비주얼 시스템">
      {/* 로고 */}
      <div className="sys">
        <h4 className="sys__h">Logo <span>로고</span></h4>
        <div className="logo-sys">
          <div className="logo-sys__main">
            <img src={s.logo.image.src} alt={s.logo.image.label} />
          </div>
          <div className="logo-sys__side">
            <p>{s.logo.body}</p>
            <ul className="logo-sys__uses">
              {s.logo.uses.map((u) => (
                <li key={u.label}>
                  <span className="logo-sys__chip" style={{ background: u.bg }}>
                    <img src={s.logo.image.src} alt="" />
                  </span>
                  <em>{u.label}</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 컬러 */}
      <div className="sys">
        <h4 className="sys__h">Color System <span>컬러 시스템 · 클릭하면 HEX 복사</span></h4>
        {s.colorGroups.map((g) => (
          <div key={g.name} className="cgroup">
            <p className="cgroup__h">{g.name} <span>{g.ko}</span></p>
            <div className="swatches">
              {g.colors.map((c) => (
                <button key={c.hex} type="button" className="swatch" onClick={() => copy(c.hex)}>
                  <span className="swatch__chip" style={{ background: c.hex }} />
                  <span className="swatch__name">{c.name}</span>
                  <span className="swatch__hex">{copied === c.hex ? 'Copied' : c.hex}</span>
                  <span className="swatch__role">{c.role}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 타이포그래피 */}
      <div className="sys">
        <h4 className="sys__h">Typography <span>타이포그래피</span></h4>
        <div className="typo">
          <div className="typo__fonts">
            <div><span className="typo__big">가 Aa</span><strong>{s.type.family}</strong><span>{s.type.fallback}</span></div>
            <p className="muted">{s.type.note}</p>
          </div>
          <ul className="typo__scale">
            {s.type.scale.map((t) => (
              <li key={t.role}>
                <span className="typo__meta">{t.role}<em>{t.size}px · {t.weight} · {t.tracking}</em></span>
                <span className="typo__sample" style={{ fontSize: `clamp(13px, ${t.size / 16}vw + 6px, ${t.size}px)`, fontWeight: t.weight, letterSpacing: t.tracking }}>{t.sample}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 레이아웃 · 컴포넌트 */}
      <div className="sys">
        <h4 className="sys__h">Layout & Components <span>레이아웃 · 컴포넌트</span></h4>
          <dl className="flore-ui__spec layout-spec">
            {s.layout.map((l) => (
              <div key={l.k}><dt>{l.k}</dt><dd><strong>{l.v}</strong><span>{l.d}</span></dd></div>
            ))}
          </dl>
      </div>

      {/* 아이콘 · 데이터 스타일 */}
      <div className="sys">
        <h4 className="sys__h">Icon & Data Style <span>웹사이트 아이콘 · 시각화 스타일</span></h4>
        <ul className="icon-set">
          {s.icons.map((ic) => (
            <li key={ic.id} className={ic.id === 'bloom' ? 'is-bloom' : ''}>
              <span className="icon-set__ic"><SiteIcon id={ic.id} /></span>
              <strong>{ic.name}</strong>
              <em>{ic.use}</em>
            </li>
          ))}
        </ul>
        <div className="datastyle">
          <div className="datastyle__gauge" aria-hidden="true">
            <svg viewBox="0 10 600 300">
              <defs>
                <linearGradient id="vsG" x1="70" y1="300" x2="470" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#1F3D2B" /><stop offset="1" stopColor="#3F7A45" /></linearGradient>
              </defs>
              <path d="M72.5 300 A227.5 227.5 0 0 1 527.5 300" fill="none" stroke="url(#vsG)" strokeWidth="64" pathLength="100" strokeDasharray="89.6 100" />
              <path d="M72.5 300 A227.5 227.5 0 0 1 527.5 300" fill="none" stroke="#BDAEFB" strokeWidth="64" pathLength="100" strokeDasharray="0 90.4 9.6 100" />
              <text x="300" y="284" textAnchor="middle" fontSize="42" fontWeight="800" fill="currentColor">90 : 10</text>
            </svg>
          </div>
          <p>{s.dataStyle}</p>
        </div>
      </div>
    </Block>
  )
}

function Development() {
  const v = d.development
  const [stage, setStage] = useState(v.stages.length - 1)
  const cur = v.stages[stage]
  return (
    <Block id="process-03-5" index="03-5" title="Design Development" titleKo="디자인 발전 과정" intro={v.body}>
      <div className="dev">
        <div className="dev__view">
          {cur.logo
            ? <div className="dev__logo"><img src={cur.image.src} alt={cur.image.label} /></div>
            : <ImageSlot key={cur.image.file} image={cur.image} ratio="16 / 10" />}
        </div>
        <ol className="dev__steps">
          {v.stages.map((s, i) => (
            <li key={s.label} className={i === stage ? 'is-on' : ''}>
              <button type="button" onClick={() => setStage(i)} aria-pressed={i === stage}>
                <span className="dev__label">{s.label}</span>
                <span className="dev__cap">{s.caption}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Block>
  )
}
