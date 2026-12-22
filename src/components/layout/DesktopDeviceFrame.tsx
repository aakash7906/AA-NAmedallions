import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'

interface DesktopDeviceFrameProps {
  children: React.ReactNode
}

export const DesktopDeviceFrame: React.FC<DesktopDeviceFrameProps> = ({ children }) => {
  // 1. Detect if running inside an iframe (prevents infinite recursion)
  const isInsideIframe = typeof window !== 'undefined' && window.self !== window.top

  // 2. Track screen width (Mobile/Tablet < 768px vs Desktop >= 768px)
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth >= 768
  })

  const [deviceScale, setDeviceScale] = useState<number>(0.9)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 768
      setIsDesktop(desktop)

      // Auto-fit device scale (max 0.90) while preserving exact 393x852 viewport
      if (desktop) {
        const availableHeight = window.innerHeight - 48
        const availableWidth = window.innerWidth - 32
        const deviceHeight = 860
        const deviceWidth = 405
        const maxScale = 0.9
        const scale = Math.max(
          0.65,
          Math.min(maxScale, availableHeight / deviceHeight, availableWidth / deviceWidth),
        )
        setDeviceScale(Number(scale.toFixed(2)))
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // 3. Bi-Directional History & Popstate Sync
  useEffect(() => {
    if (isInsideIframe || !isDesktop) return

    const handlePopState = () => {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        try {
          iframeRef.current.contentWindow.location.replace(window.location.href)
        } catch {
          // Cross-origin fallback
        }
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [isInsideIframe, isDesktop])

  const initialPath = useMemo(() => {
    if (typeof window === 'undefined') return '/'
    return `${window.location.pathname}${window.location.search}`
  }, [])

  if (isInsideIframe || !isDesktop) {
    return <>{children}</>
  }

  return (
    <div
      className="relative flex h-screen min-h-screen w-full select-none items-center justify-center overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, var(--frame-backdrop-start) 0%, var(--frame-backdrop-mid) 50%, var(--frame-backdrop-end) 100%)',
      }}
    >
      <div
        className="relative origin-center transition-transform duration-300"
        style={{ transform: `scale(${deviceScale})` }}
      >
        <div
          className="relative h-[852px] w-[393px] rounded-[38px] border p-[5px]"
          style={{
            backgroundColor: 'var(--frame-shell)',
            borderColor: 'var(--frame-border)',
            boxShadow:
              '0 25px 60px -12px var(--frame-shadow), 0 8px 20px -4px var(--frame-shadow-soft)',
          }}
        >
          {/* Subtle Top Ear Speaker Micro-Slit */}
          <div
            className="pointer-events-none absolute left-1/2 top-[2px] z-30 h-[2px] w-11 -translate-x-1/2 rounded-full"
            style={{ backgroundColor: 'var(--frame-speaker)' }}
          />

          {/* Inner Display Screen Area */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[33px] bg-background shadow-inner">
            <iframe
              ref={iframeRef}
              src={initialPath}
              title="Choices Books & Gifts Mobile Viewport"
              className="no-scrollbar h-full w-full select-auto border-0 bg-background"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
