import { useEffect, useState } from 'react'
import { SidebarSimple } from '@phosphor-icons/react'
import { CenterEditorial } from './components/CenterEditorial'
import { LeftSidebar, type ThemeMode } from './components/LeftSidebar'
import { RightUtilityPanel } from './components/RightUtilityPanel'
import { CHANGELOG_ENTRIES, getPageById } from './data/studioData'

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

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div
      className={`workbench${
        sidebarCollapsed ? ' workbench--sidebar-collapsed' : ''
      }`}
    >
      {sidebarCollapsed && (
        <button
          type="button"
          className="sidebar-reopen-btn"
          aria-label="Expand sidebar"
          onClick={() => setSidebarCollapsed(false)}
        >
          <SidebarSimple size={15} weight="regular" aria-hidden="true" />
        </button>
      )}

      <LeftSidebar
        theme={theme}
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
