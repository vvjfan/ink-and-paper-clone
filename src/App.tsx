import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { SidebarSimple } from '@phosphor-icons/react'
import { CenterEditorial } from './components/CenterEditorial'
import { LeftSidebar, type ThemeMode } from './components/LeftSidebar'
import { RightUtilityPanel } from './components/RightUtilityPanel'
import { CHANGELOG_ENTRIES, getPageById } from './data/studioData'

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

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [activePageId, setActivePageId] = useState<string>('porch')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [assistantPrompt, setAssistantPrompt] = useState<string | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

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

  return (
    <div
      className={`workbench${
        sidebarCollapsed ? ' workbench--sidebar-collapsed' : ''
      }`}
    >
      <button
        type="button"
        className={`sidebar-reopen-btn${
          sidebarCollapsed ? ' sidebar-reopen-btn--visible' : ''
        }`}
        aria-label="Expand sidebar"
        aria-hidden={!sidebarCollapsed}
        tabIndex={sidebarCollapsed ? 0 : -1}
        onClick={() => setSidebarCollapsed(false)}
      >
        <SidebarSimple size={15} weight="regular" aria-hidden="true" />
      </button>

      <LeftSidebar
        theme={theme}
        isCollapsed={sidebarCollapsed}
        onToggleTheme={toggleTheme}
        activePageId={activePageId}
        onSelectPage={setActivePageId}
        onCollapseSidebar={() => setSidebarCollapsed(true)}
        onOpenInquiries={() =>
          setAssistantPrompt('I would like to schedule a work inquiry call.')
        }
      />

      <CenterEditorial
        page={activePage}
        onPrimaryAction={() =>
          setAssistantPrompt(`Open ${activePage.breadcrumb} workspace`)
        }
        onSecondaryAction={() =>
          setAssistantPrompt(`View ${activePage.breadcrumb} repository info`)
        }
      />

      <RightUtilityPanel
        entries={CHANGELOG_ENTRIES}
        externalPrompt={assistantPrompt}
        onConsumeExternalPrompt={() => setAssistantPrompt(null)}
      />
    </div>
  )
}

export default App
