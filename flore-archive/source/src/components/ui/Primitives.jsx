import { useLightbox } from './Lightbox'
import { useInView } from '../../hooks/useScroll'

/**
 * 이미지 슬롯. image = { src, file, label }
 * src 가 비어 있으면 플레이스홀더(권장 파일 경로 포함)를 보여줍니다.
 * 클릭하면 라이트박스로 확대됩니다. fit='cover' 는 틀을 꽉 채우고(사진), 기본 'contain' 은 이미지 전체를 보여줍니다(슬라이드·보드).
 */
export function ImageSlot({ image, ratio = '4 / 3', caption, className = '', tone = 'light', fit = 'contain' }) {
  const open = useLightbox()
  if (!image) return null
  const empty = !image.src
  return (
    <figure className={`slot ${className}`}>
      <button
        type="button"
        className={`slot__frame ${empty ? 'is-empty' : ''} tone-${tone} fit-${fit}`}
        style={{ aspectRatio: ratio }}
        onClick={() => open(image)}
        aria-label={`${image.label} 확대 보기`}
      >
        {empty ? (
          <span className="slot__ph">
            <span className="slot__label">{image.label}</span>
            <span className="slot__file">public/{image.file}</span>
          </span>
        ) : (
          <img src={image.src} alt={image.label} loading="lazy" />
        )}
        <span className="slot__zoom" aria-hidden="true">+</span>
      </button>
      {caption && <figcaption className="slot__cap">{caption}</figcaption>}
    </figure>
  )
}

/** 예시 데이터 표시 */
export function ExampleTag({ show = true, children = '예시 데이터 · 실제 값 아님' }) {
  if (!show) return null
  return <span className="tag-example">{children}</span>
}

/** 화면에 들어올 때 살짝 떠오르는 효과 */
export function Reveal({ as: Tag = 'div', className = '', children, delay = 0, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** 작은 레이블 + 본문 텍스트 블록 */
export function TextBlock({ heading, children, className = '' }) {
  return (
    <div className={`textblock ${className}`}>
      {heading && <h4 className="textblock__h">{heading}</h4>}
      <div className="textblock__body">{children}</div>
    </div>
  )
}
