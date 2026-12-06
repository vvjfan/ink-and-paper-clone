import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { SidebarSimple } from '@phosphor-icons/react'
import { CenterEditorial } from './components/CenterEditorial'
import { LeftSidebar, type ThemeMode } from './components/LeftSidebar'
import { MobileTopBar } from './components/MobileTopBar'
import { RightUtilityPanel } from './components/RightUtilityPanel'
import { CHANGELOG_ENTRIES, getPageById } from './data/studioData'
import { useMediaQuery } from './hooks/useMediaQuery'

interface ViewTransitionLike {
  ready: Promise<void>
  finished: Promise<void>
}

type StartViewTransitionDoc = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike
}

function getInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('theme')
    if (param === 'dark' || param === 'light') {
      return param
    }
  }
  return 'light'
}

function syncThemeColorMeta(theme: ThemeMode) {
  const themeColorMeta = document.querySelector('meta[name="theme-color"]')
  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      'content',
      theme === 'dark' ? '#1e2729' : '#ede9e3',
    )
  }
}

export function App() {
  const isCompactViewport = useMediaQuery('(max-width: 1024px)')
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [activePageId, setActivePageId] = useState<string>('porch')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [assistantPrompt, setAssistantPrompt] = useState<string | null>(null)
  const [assistantFocusTick, setAssistantFocusTick] = useState(0)

  const mobileNavToggleRef = useRef<HTMLButtonElement>(null)
  const wasMobileNavOpenRef = useRef(false)
  const isMobileNavOpen = isCompactViewport && mobileNavOpen

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    syncThemeColorMeta(theme)
  }, [theme])

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return
    }

    const mediaQueryList = window.matchMedia('(max-width: 1024px)')
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        setMobileNavOpen(false)
      }
    }

    if (typeof mediaQueryList.addEventListener === 'function') {
      mediaQueryList.addEventListener('change', handleMediaChange)
      return () =>
        mediaQueryList.removeEventListener('change', handleMediaChange)
    }

    mediaQueryList.addListener(handleMediaChange)
    return () => mediaQueryList.removeListener(handleMediaChange)
  }, [])

  useEffect(() => {
    if (!isMobileNavOpen) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileNavOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileNavOpen])

  useEffect(() => {
    if (wasMobileNavOpenRef.current && !isMobileNavOpen && isCompactViewport) {
      mobileNavToggleRef.current?.focus()
    }
    wasMobileNavOpenRef.current = isMobileNavOpen
  }, [isMobileNavOpen, isCompactViewport])

  const activePage = getPageById(activePageId)

  const toggleTheme = (event?: MouseEvent<HTMLButtonElement>) => {
    const next: ThemeMode = theme === 'light' ? 'dark' : 'light'
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const doc = document as StartViewTransitionDoc

    if (
      !prefersReducedMotion &&
      typeof doc.startViewTransition === 'function' &&
      typeof document.documentElement.animate === 'function'
    ) {
      const rect = event?.currentTarget?.getBoundingClientRect()
      const x = rect ? rect.left + rect.width / 2 : 228
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight - 38
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const root = document.documentElement
      root.classList.add('is-theme-vt')

      const vt = doc.startViewTransition(() => {
        root.dataset.theme = next
        syncThemeColorMeta(next)
        flushSync(() => setTheme(next))
      })

      vt.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 380,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          )
        })
        .catch(() => {})

      vt.finished
        .finally(() => {
          root.classList.remove('is-theme-vt')
        })
        .catch(() => {})
      return
    }

    setTheme(next)
  }

  const openAssistantWithPrompt = (prompt?: string) => {
    if (prompt !== undefined) {
      setAssistantPrompt(prompt)
    }
    if (isCompactViewport) {
      setMobileNavOpen(false)
      setAssistantFocusTick((n) => n + 1)
    }
  }

  const handleSelectPage = (id: string) => {
    setActivePageId(id)
    if (isCompactViewport) {
      setMobileNavOpen(false)
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (typeof window.scrollTo === 'function') {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        })
      }
    }
  }

  return (
    <div
      className={`workbench${
        !isCompactViewport && sidebarCollapsed
          ? ' workbench--sidebar-collapsed'
          : ''
      }${isMobileNavOpen ? ' workbench--mobile-nav-open' : ''}`}
    >
      {isCompactViewport && (
        <MobileTopBar
          theme={theme}
          activePageTitle={activePage.breadcrumb}
          isNavOpen={isMobileNavOpen}
          navButtonRef={mobileNavToggleRef}
          onToggleNav={() => setMobileNavOpen((prev) => !prev)}
          onJumpToAssistant={() => openAssistantWithPrompt()}
          onToggleTheme={toggleTheme}
        />
      )}

      {isCompactViewport && (
        <button
          type="button"
          className={`mobile-nav-backdrop${
            isMobileNavOpen ? ' mobile-nav-backdrop--open' : ''
          }`}
          aria-label="Close navigation"
          aria-hidden={!isMobileNavOpen}
          tabIndex={-1}
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <button
        type="button"
        className={`sidebar-reopen-btn${
          !isCompactViewport && sidebarCollapsed
            ? ' sidebar-reopen-btn--visible'
            : ''
        }`}
        aria-label="Expand sidebar"
        aria-hidden={isCompactViewport || !sidebarCollapsed}
        tabIndex={!isCompactViewport && sidebarCollapsed ? 0 : -1}
        onClick={() => setSidebarCollapsed(false)}
      >
        <SidebarSimple size={15} weight="regular" aria-hidden="true" />
      </button>

      <LeftSidebar
        theme={theme}
        isCollapsed={sidebarCollapsed}
        isCompactViewport={isCompactViewport}
        isMobileOpen={isMobileNavOpen}
        onToggleTheme={toggleTheme}
        activePageId={activePageId}
        onSelectPage={handleSelectPage}
        onCollapseSidebar={() => setSidebarCollapsed(true)}
        onCloseMobileNav={() => setMobileNavOpen(false)}
        onOpenInquiries={() =>
          openAssistantWithPrompt(
            'I would like to schedule a work inquiry call.',
          )
        }
      />

      <CenterEditorial
        page={activePage}
        onPrimaryAction={() =>
          openAssistantWithPrompt(`Open ${activePage.breadcrumb} workspace`)
        }
        onSecondaryAction={() =>
          openAssistantWithPrompt(
            `View ${activePage.breadcrumb} repository info`,
          )
        }
      />

      <RightUtilityPanel
        entries={CHANGELOG_ENTRIES}
        externalPrompt={assistantPrompt}
        focusRequestId={assistantFocusTick}
        onConsumeExternalPrompt={() => setAssistantPrompt(null)}
      />
    </div>
  )
}

export default App
