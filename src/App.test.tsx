import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.tsx'
import { NAV_GROUPS } from './data/studioData.ts'

describe('Ink & Paper Porch Clone', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'light'
    document.documentElement.classList.remove('is-theme-vt')
  })

  it('renders Porch editorial content, active navigation item, CTAs, and changelog versions', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /where the studio starts its day\./i,
      }),
    ).toBeInTheDocument()

    const activePorchNav = screen.getByRole('button', { name: 'Porch' })
    expect(activePorchNav).toHaveAttribute('aria-current', 'page')
    expect(activePorchNav).toHaveClass('nav-item--active')

    expect(
      screen.getByRole('button', { name: /open porch/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /github/i })).toBeInTheDocument()

    expect(screen.getByText('v0.35.5')).toBeInTheDocument()
    expect(screen.getByText('v0.35.4')).toBeInTheDocument()
    expect(screen.getByText('v0.35.3')).toBeInTheDocument()
  })

  it('renders semantic Phosphor icons on all first-level directory groups while keeping Home intact', () => {
    render(<App />)

    const homeButton = screen.getByRole('button', { name: 'Home' })
    expect(homeButton.querySelector('svg')).not.toBeNull()

    for (const group of NAV_GROUPS) {
      const groupToggle = screen.getByRole('button', { name: group.label })
      expect(groupToggle.querySelector('.nav-group__icon svg')).not.toBeNull()
      expect(
        groupToggle.querySelector('.nav-group__chevron svg'),
      ).not.toBeNull()
    }
  })

  it('merges expand-all and collapse-all into a single state-aware toolbar button', () => {
    render(<App />)

    const toggleAllBtn = screen.getByRole('button', {
      name: 'Collapse all groups',
    })
    expect(toggleAllBtn).toHaveAttribute('id', 'tree-toggle-all')
    expect(toggleAllBtn).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(toggleAllBtn)
    expect(
      screen.getByRole('button', { name: 'Expand all groups' }),
    ).toHaveAttribute('aria-pressed', 'false')

    for (const group of NAV_GROUPS) {
      expect(screen.getByRole('button', { name: group.label })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    }

    fireEvent.click(screen.getByRole('button', { name: 'Expand all groups' }))
    expect(
      screen.getByRole('button', { name: 'Collapse all groups' }),
    ).toHaveAttribute('aria-pressed', 'true')

    for (const group of NAV_GROUPS) {
      expect(screen.getByRole('button', { name: group.label })).toHaveAttribute(
        'aria-expanded',
        'true',
      )
    }
  })

  it('toggles individual group accordion state and aria-hidden attributes cleanly', () => {
    render(<App />)

    const appsToggle = screen.getByRole('button', { name: 'Apps & Tools' })
    const appsCollapse = appsToggle.nextElementSibling
    expect(appsToggle).toHaveAttribute('aria-expanded', 'true')
    expect(appsCollapse).toHaveClass('nav-group__collapse--open')
    expect(appsCollapse).toHaveAttribute('aria-hidden', 'false')

    fireEvent.click(appsToggle)
    expect(appsToggle).toHaveAttribute('aria-expanded', 'false')
    expect(appsCollapse).not.toHaveClass('nav-group__collapse--open')
    expect(appsCollapse).toHaveAttribute('aria-hidden', 'true')

    const aboutToggle = screen.getByRole('button', { name: 'About & Contact' })
    const aboutCollapse = aboutToggle.nextElementSibling
    expect(aboutToggle).toHaveAttribute('aria-expanded', 'false')
    expect(aboutCollapse).toHaveAttribute('aria-hidden', 'true')

    fireEvent.click(aboutToggle)
    expect(aboutToggle).toHaveAttribute('aria-expanded', 'true')
    expect(aboutCollapse).toHaveClass('nav-group__collapse--open')
    expect(aboutCollapse).toHaveAttribute('aria-hidden', 'false')
  })

  it('collapses and expands the left sidebar cleanly with the floating reopen trigger', () => {
    const { container } = render(<App />)
    const workbench = container.querySelector('.workbench')
    expect(workbench).not.toHaveClass('workbench--sidebar-collapsed')

    const reopenBtn = container.querySelector<HTMLButtonElement>(
      '.sidebar-reopen-btn',
    )
    expect(reopenBtn).not.toBeNull()
    expect(reopenBtn).toHaveAttribute('aria-hidden', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))
    expect(workbench).toHaveClass('workbench--sidebar-collapsed')
    const visibleReopenBtn = screen.getByRole('button', {
      name: 'Expand sidebar',
    })
    expect(visibleReopenBtn).toHaveClass('sidebar-reopen-btn--visible')
    expect(visibleReopenBtn).toHaveAttribute('aria-hidden', 'false')

    fireEvent.click(visibleReopenBtn)
    expect(workbench).not.toHaveClass('workbench--sidebar-collapsed')
    expect(visibleReopenBtn).toHaveAttribute('aria-hidden', 'true')
  })

  it('defaults to light (Paper) theme and toggles cleanly to dark (Ink) and back', () => {
    render(<App />)

    expect(document.documentElement.dataset.theme).toBe('light')

    const toggle = screen.getByRole('button', {
      name: /switch to dark ink mode/i,
    })
    expect(toggle).toHaveAttribute('id', 'theme-toggle')

    fireEvent.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(
      screen.getByRole('button', { name: /switch to light paper mode/i }),
    ).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(
      screen.getByRole('button', { name: /switch to dark ink mode/i }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  describe('Mobile / Compact Viewport', () => {
    const originalMatchMedia = window.matchMedia
    const originalScrollTo = window.scrollTo

    beforeEach(() => {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        configurable: true,
        value: vi.fn().mockImplementation((query: string) => ({
          matches: query === '(max-width: 1024px)',
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        })),
      })
      window.scrollTo = vi.fn()
    })

    afterEach(() => {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        configurable: true,
        value: originalMatchMedia,
      })
      window.scrollTo = originalScrollTo
      document.body.style.overflow = ''
      document.head.querySelector('meta[name="theme-color"]')?.remove()
    })

    it('renders sticky MobileTopBar, toggles full-width menu with morphing icon, omits duplicate chrome, and sets stagger indices', () => {
      const { container } = render(<App />)

      const navToggle =
        container.querySelector<HTMLButtonElement>('#mobile-nav-toggle')!
      const askBtn = container.querySelector<HTMLButtonElement>(
        '#mobile-assistant-btn',
      )
      const mobileThemeToggle = container.querySelector<HTMLButtonElement>(
        '#mobile-theme-toggle',
      )
      const sidebar = container.querySelector<HTMLElement>('#studio-sidebar')!
      const menuIcon = navToggle.querySelector('.mobile-nav-toggle__icon--menu')
      const closeIcon = navToggle.querySelector(
        '.mobile-nav-toggle__icon--close',
      )

      expect(navToggle).not.toBeNull()
      expect(askBtn).not.toBeNull()
      expect(askBtn).toHaveClass('mobile-topbar__ask-btn')
      expect(mobileThemeToggle).not.toBeNull()
      expect(navToggle).toHaveAttribute('aria-label', 'Open navigation')
      expect(navToggle).toHaveAttribute('aria-expanded', 'false')
      expect(menuIcon).toHaveClass('mobile-nav-toggle__icon--visible')
      expect(closeIcon).not.toHaveClass('mobile-nav-toggle__icon--visible')
      expect(sidebar).toHaveAttribute('aria-hidden', 'true')
      expect(container.querySelector('.left-rail__header')).toBeNull()
      expect(container.querySelector('#theme-toggle')).toBeNull()
      expect(container.querySelector('.mobile-topbar__page')).toHaveTextContent(
        'Porch',
      )

      const navGroups = container.querySelectorAll<HTMLElement>('.nav-group')
      expect(navGroups.length).toBe(NAV_GROUPS.length)
      expect(navGroups[0].style.getPropertyValue('--nav-group-index')).toBe('0')
      expect(navGroups[1].style.getPropertyValue('--nav-group-index')).toBe('1')

      const firstGroupBranches =
        navGroups[0].querySelectorAll<HTMLElement>('.nav-branch')
      expect(firstGroupBranches.length).toBeGreaterThan(1)
      expect(
        firstGroupBranches[0].style.getPropertyValue('--nav-branch-index'),
      ).toBe('0')
      expect(
        firstGroupBranches[1].style.getPropertyValue('--nav-branch-index'),
      ).toBe('1')

      const workbench = container.querySelector('.workbench')
      expect(workbench).not.toHaveClass('workbench--mobile-nav-open')

      fireEvent.click(navToggle)
      expect(workbench).toHaveClass('workbench--mobile-nav-open')
      expect(navToggle).toHaveAttribute('aria-label', 'Close navigation')
      expect(navToggle).toHaveAttribute('aria-expanded', 'true')
      expect(menuIcon).not.toHaveClass('mobile-nav-toggle__icon--visible')
      expect(closeIcon).toHaveClass('mobile-nav-toggle__icon--visible')
      expect(sidebar).toHaveAttribute('aria-hidden', 'false')
      expect(document.body.style.overflow).toBe('hidden')

      fireEvent.click(navToggle)
      expect(workbench).not.toHaveClass('workbench--mobile-nav-open')
      expect(navToggle).toHaveAttribute('aria-label', 'Open navigation')
      expect(navToggle).toHaveAttribute('aria-expanded', 'false')
      expect(menuIcon).toHaveClass('mobile-nav-toggle__icon--visible')
      expect(closeIcon).not.toHaveClass('mobile-nav-toggle__icon--visible')
      expect(sidebar).toHaveAttribute('aria-hidden', 'true')
      expect(document.body.style.overflow).toBe('')
    })

    it('closes menu and navigates when selecting a nav item or pressing Escape', () => {
      const { container } = render(<App />)

      const navToggle =
        container.querySelector<HTMLButtonElement>('#mobile-nav-toggle')!
      const workbench = container.querySelector('.workbench')!

      fireEvent.click(navToggle)
      expect(workbench).toHaveClass('workbench--mobile-nav-open')
      expect(document.body.style.overflow).toBe('hidden')

      fireEvent.click(screen.getByRole('button', { name: 'Juko' }))
      expect(workbench).not.toHaveClass('workbench--mobile-nav-open')
      expect(document.body.style.overflow).toBe('')
      expect(
        screen.getByRole('heading', { name: /juko — studio craft\./i }),
      ).toBeInTheDocument()
      expect(container.querySelector('.mobile-topbar__page')).toHaveTextContent(
        'Juko',
      )

      fireEvent.click(navToggle)
      expect(workbench).toHaveClass('workbench--mobile-nav-open')

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(workbench).not.toHaveClass('workbench--mobile-nav-open')
      expect(document.body.style.overflow).toBe('')
    })

    it('jumps to assistant composer and closes open menu when clicking #mobile-assistant-btn', async () => {
      const { container } = render(<App />)

      const navToggle =
        container.querySelector<HTMLButtonElement>('#mobile-nav-toggle')!
      const askBtn = container.querySelector<HTMLButtonElement>(
        '#mobile-assistant-btn',
      )!
      const workbench = container.querySelector('.workbench')!
      const composerInput =
        container.querySelector<HTMLInputElement>('.composer-input')!

      fireEvent.click(navToggle)
      expect(workbench).toHaveClass('workbench--mobile-nav-open')

      fireEvent.click(askBtn)
      expect(workbench).not.toHaveClass('workbench--mobile-nav-open')

      await waitFor(() => {
        expect(composerInput).toHaveFocus()
      })
    })

    it('pre-fills and focuses the assistant composer on CTA or Work inquiries and submits via Send button', async () => {
      const { container } = render(<App />)

      const navToggle =
        container.querySelector<HTMLButtonElement>('#mobile-nav-toggle')!
      const workbench = container.querySelector('.workbench')!
      const composerInput =
        container.querySelector<HTMLInputElement>('.composer-input')!
      const sendBtn = screen.getByRole('button', { name: 'Send message' })

      expect(sendBtn).toBeDisabled()

      fireEvent.click(navToggle)
      expect(workbench).toHaveClass('workbench--mobile-nav-open')

      fireEvent.click(screen.getByRole('button', { name: /work inquiries/i }))
      expect(workbench).not.toHaveClass('workbench--mobile-nav-open')
      expect(composerInput.value).toBe(
        'I would like to schedule a work inquiry call.',
      )
      expect(sendBtn).toBeEnabled()

      await waitFor(() => {
        expect(composerInput).toHaveFocus()
      })

      fireEvent.click(screen.getByRole('button', { name: /open porch/i }))
      expect(composerInput.value).toBe('Open Porch workspace')
      expect(sendBtn).toBeEnabled()

      fireEvent.click(sendBtn)
      expect(composerInput.value).toBe('')
      expect(sendBtn).toBeDisabled()
      expect(container.querySelector('.assistant-thread')).toHaveTextContent(
        'Open Porch workspace',
      )
    })

    it('toggles theme from #mobile-theme-toggle and syncs meta theme-color', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('name', 'theme-color')
      meta.setAttribute('content', '#ede9e3')
      document.head.appendChild(meta)

      const { container } = render(<App />)
      const mobileThemeToggle = container.querySelector<HTMLButtonElement>(
        '#mobile-theme-toggle',
      )!

      expect(document.documentElement.dataset.theme).toBe('light')
      expect(meta.getAttribute('content')).toBe('#ede9e3')

      fireEvent.click(mobileThemeToggle)
      expect(document.documentElement.dataset.theme).toBe('dark')
      expect(mobileThemeToggle).toHaveAttribute('aria-pressed', 'true')
      expect(meta.getAttribute('content')).toBe('#1e2729')

      fireEvent.click(mobileThemeToggle)
      expect(document.documentElement.dataset.theme).toBe('light')
      expect(mobileThemeToggle).toHaveAttribute('aria-pressed', 'false')
      expect(meta.getAttribute('content')).toBe('#ede9e3')
    })
  })
})
