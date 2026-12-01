// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import Gallery from '../components/Gallery'
import Showcase from '../components/Showcase'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it('filters the gallery and advances the selected item with the keyboard', async () => {
  const show = vi.fn(function (this: HTMLDialogElement) { this.setAttribute('open', '') })
  const prototype = HTMLDialogElement.prototype
  const previous = Object.getOwnPropertyDescriptor(prototype, 'showModal')
  Object.defineProperty(prototype, 'showModal', { configurable: true, value: show })
  try {
    render(<Gallery/>)
    fireEvent.click(screen.getByRole('button', { name: /^Airbnb$/ }))
    expect(screen.queryByText('Plan churn')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /Marketplace scope/ }))
    expect(show).toHaveBeenCalledOnce()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'ArrowRight' })
    expect(screen.getByRole('heading', { name: 'Pricing and availability' })).toBeDefined()
  } finally {
    if (previous) Object.defineProperty(prototype, 'showModal', previous)
    else Reflect.deleteProperty(prototype, 'showModal')
  }
})

it('copies the currently selected code example', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  render(<Showcase/>)
  fireEvent.click(screen.getByRole('button', { name: 'Python' }))
  fireEvent.click(screen.getByRole('button', { name: 'Copy code' }))
  await waitFor(() => expect(screen.getByRole('status').textContent).toBe('Copied'))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining('ARIMA(train'))
})
