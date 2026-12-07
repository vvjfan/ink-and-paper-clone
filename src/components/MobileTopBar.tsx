import type { MouseEvent, RefObject } from 'react'
import { Moon, SidebarSimple, Sun, X } from '@phosphor-icons/react'
import { ButterflyMark } from './ButterflyMark'
import type { ThemeMode } from './LeftSidebar'

interface MobileTopBarProps {
  theme: ThemeMode
  activePageTitle: string
  isNavOpen: boolean
  navButtonRef: RefObject<HTMLButtonElement | null>
  onToggleNav: () => void
  onJumpToAssistant: () => void
  onToggleTheme: (event: MouseEvent<HTMLButtonElement>) => void
}

export function MobileTopBar({
  theme,
  activePageTitle,
  isNavOpen,
  navButtonRef,
  onToggleNav,
  onJumpToAssistant,
  onToggleTheme,
}: MobileTopBarProps) {
  const handleScrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (isNavOpen) {
      onToggleNav()
    }
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (
      typeof window !== 'undefined' &&
      typeof window.scrollTo === 'function'
    ) {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    }
  }

  return (
    <header className="mobile-topbar">
      <div className="mobile-topbar__left">
        <button
          ref={navButtonRef}
          id="mobile-nav-toggle"
          type="button"
          className="mobile-topbar__icon-btn"
          aria-label={isNavOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isNavOpen}
          aria-controls="studio-sidebar"
          onClick={onToggleNav}
        >
          <span className="mobile-nav-toggle__icons" aria-hidden="true">
            <SidebarSimple
              size={18}
              weight="regular"
              className={`mobile-nav-toggle__icon mobile-nav-toggle__icon--menu${
                !isNavOpen ? ' mobile-nav-toggle__icon--visible' : ''
              }`}
            />
            <X
              size={18}
              weight="regular"
              className={`mobile-nav-toggle__icon mobile-nav-toggle__icon--close${
                isNavOpen ? ' mobile-nav-toggle__icon--visible' : ''
              }`}
            />
          </span>
        </button>

        <a
          href="#top"
          className="mobile-topbar__brand"
          aria-label="SANROK Studio, scroll to top"
          onClick={handleScrollToTop}
        >
          <ButterflyMark width={16} height={17} />
          <span className="mobile-topbar__sep" aria-hidden="true">
            /
          </span>
          <span className="mobile-topbar__page">{activePageTitle}</span>
        </a>
      </div>

      <div className="mobile-topbar__actions">
        <button
          id="mobile-assistant-btn"
          type="button"
          className="mobile-topbar__ask-btn"
          aria-label="Jump to studio assistant"
          onClick={onJumpToAssistant}
        >
          Ask
        </button>

        <button
          id="mobile-theme-toggle"
          type="button"
          className="theme-toggle mobile-topbar__theme-btn"
          aria-label={
            theme === 'light'
              ? 'Switch to dark ink mode'
              : 'Switch to light paper mode'
          }
          aria-pressed={theme === 'dark'}
          onClick={onToggleTheme}
        >
          <span className="theme-toggle__icons" aria-hidden="true">
            <Moon
              size={15}
              weight="regular"
              className={`theme-toggle__icon theme-toggle__icon--moon${
                theme === 'light' ? ' theme-toggle__icon--visible' : ''
              }`}
            />
            <Sun
              size={15}
              weight="regular"
              className={`theme-toggle__icon theme-toggle__icon--sun${
                theme === 'dark' ? ' theme-toggle__icon--visible' : ''
              }`}
            />
          </span>
        </button>
      </div>
    </header>
  )
}
