import { useState, type CSSProperties, type MouseEvent } from 'react'
import {
  ArrowRight,
  ArrowsInLineVertical,
  ArrowsOutLineVertical,
  CaretRight,
  GithubLogo,
  InstagramLogo,
  MagnifyingGlass,
  Moon,
  SidebarSimple,
  Sun,
  XLogo,
} from '@phosphor-icons/react'
import { NAV_GROUPS, TOP_NAV_ITEM } from '../data/studioData'
import { ButterflyMark } from './ButterflyMark'
import { StudioIcon } from './StudioIcon'

export type ThemeMode = 'light' | 'dark'

interface LeftSidebarProps {
  theme: ThemeMode
  isCollapsed: boolean
  isCompactViewport?: boolean
  isMobileOpen?: boolean
  onToggleTheme: (event: MouseEvent<HTMLButtonElement>) => void
  activePageId: string
  onSelectPage: (id: string) => void
  onCollapseSidebar: () => void
  onOpenInquiries: () => void
}

export function LeftSidebar({
  theme,
  isCollapsed,
  isCompactViewport = false,
  isMobileOpen = false,
  onToggleTheme,
  activePageId,
  onSelectPage,
  onCollapseSidebar,
  onOpenInquiries,
}: LeftSidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    () =>
      Object.fromEntries(
        NAV_GROUPS.map((group) => [group.id, group.defaultExpanded]),
      ),
  )
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const anyGroupExpanded = NAV_GROUPS.some((group) =>
    Boolean(expandedGroups[group.id]),
  )

  const visibleGroups = NAV_GROUPS.map((group) => ({
    group,
    matchingItems: normalizedQuery
      ? group.items.filter((item) =>
          item.label.toLowerCase().includes(normalizedQuery),
        )
      : group.items,
  })).filter(
    ({ matchingItems }) => !normalizedQuery || matchingItems.length > 0,
  )

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }))
  }

  const expandAll = () => {
    setExpandedGroups(
      Object.fromEntries(NAV_GROUPS.map((group) => [group.id, true])),
    )
  }

  const collapseAll = () => {
    setExpandedGroups(
      Object.fromEntries(NAV_GROUPS.map((group) => [group.id, false])),
    )
  }

  const toggleSearch = () => {
    setSearchOpen((prev) => {
      if (prev) setSearchQuery('')
      return !prev
    })
  }

  return (
    <aside
      id="studio-sidebar"
      className="left-rail"
      aria-label="Studio navigation"
      aria-hidden={isCompactViewport ? !isMobileOpen : isCollapsed}
    >
      <div className="left-rail__inner">
        {!isCompactViewport && (
          <div className="left-rail__header">
            <a
              href="#top"
              className="left-rail__brand"
              aria-label="SANROK Studio home"
              onClick={(e) => {
                e.preventDefault()
                onSelectPage('home')
              }}
            >
              <ButterflyMark width={18} height={19} />
            </a>

            <button
              type="button"
              className="icon-btn"
              aria-label="Collapse sidebar"
              onClick={onCollapseSidebar}
            >
              <SidebarSimple size={15} weight="regular" aria-hidden="true" />
            </button>
          </div>
        )}

        <p className="left-rail__bio">
          <strong className="left-rail__wordmark">SANROK</strong> is a creative
          studio that creates works, apps and tools, and creative communities
          focusing on beauty &amp; craft.
        </p>

        <div className="left-rail__cta">
          <button
            type="button"
            className="work-inquiries-btn"
            onClick={onOpenInquiries}
          >
            <span>Work inquiries</span>
            <ArrowRight size={13} weight="regular" aria-hidden="true" />
          </button>
        </div>

        <div className="mini-toolbar" role="toolbar" aria-label="Tree controls">
          <button
            id="tree-toggle-all"
            type="button"
            className="icon-btn mini-toolbar__btn"
            aria-label={
              anyGroupExpanded ? 'Collapse all groups' : 'Expand all groups'
            }
            title={
              anyGroupExpanded ? 'Collapse all groups' : 'Expand all groups'
            }
            aria-pressed={anyGroupExpanded}
            onClick={anyGroupExpanded ? collapseAll : expandAll}
          >
            <span className="icon-swap" aria-hidden="true">
              <ArrowsInLineVertical
                size={14}
                weight="regular"
                className={`icon-swap__item${
                  anyGroupExpanded ? ' icon-swap__item--active' : ''
                }`}
              />
              <ArrowsOutLineVertical
                size={14}
                weight="regular"
                className={`icon-swap__item${
                  !anyGroupExpanded ? ' icon-swap__item--active' : ''
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            className="icon-btn mini-toolbar__btn"
            aria-label="Search navigation"
            aria-expanded={searchOpen}
            onClick={toggleSearch}
          >
            <MagnifyingGlass size={14} weight="regular" aria-hidden="true" />
          </button>
        </div>

        <div
          className={`tree-search-collapse${
            searchOpen ? ' tree-search-collapse--open' : ''
          }`}
          aria-hidden={!searchOpen}
        >
          <div className="tree-search-collapse__inner">
            <div className="tree-search">
              <input
                type="search"
                className="tree-search__input"
                placeholder="Filter pages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter navigation pages"
                tabIndex={searchOpen ? 0 : -1}
              />
            </div>
          </div>
        </div>

        <nav className="nav-tree" aria-label="Directory">
          {(!normalizedQuery ||
            TOP_NAV_ITEM.label.toLowerCase().includes(normalizedQuery)) && (
            <div className="nav-top-item">
              <button
                type="button"
                className={`nav-item nav-item--top${
                  activePageId === TOP_NAV_ITEM.id ? ' nav-item--active' : ''
                }`}
                aria-current={
                  activePageId === TOP_NAV_ITEM.id ? 'page' : undefined
                }
                onClick={() => onSelectPage(TOP_NAV_ITEM.id)}
              >
                <span className="nav-item__icon">
                  <StudioIcon name={TOP_NAV_ITEM.icon} size={14} />
                </span>
                <span>{TOP_NAV_ITEM.label}</span>
              </button>
            </div>
          )}

          {visibleGroups.map(({ group, matchingItems }, visibleGroupIndex) => {
            const isExpanded = normalizedQuery
              ? true
              : Boolean(expandedGroups[group.id])

            return (
              <div
                key={group.id}
                className="nav-group"
                style={
                  {
                    '--nav-group-index': visibleGroupIndex,
                  } as CSSProperties
                }
              >
                <button
                  type="button"
                  className="nav-group__toggle"
                  aria-expanded={isExpanded}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span className="nav-group__icon">
                    <StudioIcon name={group.icon} size={14} />
                  </span>
                  <span className="nav-group__label">{group.label}</span>
                  <span className="nav-group__chevron" aria-hidden="true">
                    <CaretRight size={11} weight="regular" />
                  </span>
                </button>

                <div
                  className={`nav-group__collapse${
                    isExpanded ? ' nav-group__collapse--open' : ''
                  }`}
                  aria-hidden={!isExpanded}
                >
                  <div className="nav-group__collapse-inner">
                    <div className="nav-group__children">
                      {matchingItems.map((item, itemIndex) => {
                        const isActive = activePageId === item.id
                        return (
                          <div
                            key={item.id}
                            className="nav-branch"
                            style={
                              {
                                '--nav-branch-index': Math.min(itemIndex, 5),
                              } as CSSProperties
                            }
                          >
                            <button
                              type="button"
                              className={`nav-item${
                                isActive ? ' nav-item--active' : ''
                              }`}
                              aria-current={isActive ? 'page' : undefined}
                              tabIndex={isExpanded ? 0 : -1}
                              onClick={() => onSelectPage(item.id)}
                            >
                              <span className="nav-item__icon">
                                <StudioIcon name={item.icon} size={14} />
                              </span>
                              <span>{item.label}</span>
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        <footer className="left-rail__footer">
          <div className="social-links" aria-label="Social profiles">
            <a
              href="https://x.com/SANROKstudio"
              target="_blank"
              rel="noreferrer"
              className="social-links__item"
              aria-label="SANROK on X"
            >
              <XLogo size={15} weight="regular" aria-hidden="true" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="social-links__item"
              aria-label="SANROK on GitHub"
            >
              <GithubLogo size={15} weight="regular" aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-links__item"
              aria-label="SANROK on Instagram"
            >
              <InstagramLogo size={15} weight="regular" aria-hidden="true" />
            </a>
          </div>

          {!isCompactViewport && (
            <button
              id="theme-toggle"
              type="button"
              className="theme-toggle"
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
          )}
        </footer>
      </div>
    </aside>
  )
}
