import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App.tsx'

describe('Ink & Paper Porch Clone', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'light'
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

  it('collapses and expands sidebar directory groups on click', () => {
    render(<App />)

    const appsToggle = screen.getByRole('button', { name: 'Apps & Tools' })
    expect(appsToggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Editage' })).toBeInTheDocument()

    fireEvent.click(appsToggle)
    expect(appsToggle).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByRole('button', { name: 'Editage' }),
    ).not.toBeInTheDocument()

    const aboutToggle = screen.getByRole('button', { name: 'About & Contact' })
    expect(aboutToggle).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(aboutToggle)
    expect(aboutToggle).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByRole('button', { name: 'Studio Notes' }),
    ).toBeInTheDocument()
  })
})
