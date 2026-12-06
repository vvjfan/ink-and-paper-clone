import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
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
})
