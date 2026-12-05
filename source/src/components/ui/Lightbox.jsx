import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const LightboxContext = createContext(() => {})
export const useLightbox = () => useContext(LightboxContext)

/** 이미지 확대 보기. 앱 최상단에서 한 번 감싸고, ImageSlot 이 open(item) 을 호출합니다. */
export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null)
  const open = useCallback((next) => setItem(next), [])
  const close = useCallback(() => setItem(null), [])

  useEffect(() => {
    if (!item) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, close])

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.label} onClick={close}>
          <button className="lightbox__close" onClick={close} aria-label="닫기">Close ✕</button>
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            {item.src ? (
              <img src={item.src} alt={item.label} />
            ) : (
              <div className="lightbox__empty">
                <span className="mono">{item.file}</span>
                <strong>{item.label}</strong>
                <span>이미지를 추가하면 이곳에서 크게 표시됩니다</span>
              </div>
            )}
            <figcaption>{item.label}</figcaption>
          </figure>
        </div>
      )}
    </LightboxContext.Provider>
  )
}
