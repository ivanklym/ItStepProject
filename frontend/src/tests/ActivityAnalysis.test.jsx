import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import ActivityAnalysis from '../pages/ActivityAnalysis.jsx'
import { analyzeText } from '../services/activityAnalysis.js'

const SAMPLE = 'I was president of my school parliament and organized charity events.'

const RESPONSE = {
  score: 82,
  tags: ['Leadership', 'Community Service', 'Initiative'],
  criteria: [
    { id: 'impact', label: 'Impact', value: 78 },
    { id: 'leadership', label: 'Leadership', value: 90 },
    { id: 'initiative', label: 'Initiative', value: 85 },
    { id: 'clarity', label: 'Clarity', value: 74 },
  ],
  improved: 'As President of the School Parliament, I organized charity events.',
  tip: '',
}

const renderPage = (analyze) =>
  render(
    <MemoryRouter>
      <ActivityAnalysis analyze={analyze} />
    </MemoryRouter>,
  )

const typeText = (value) => fireEvent.change(screen.getByLabelText('Your description'), { target: { value } })
const analyzeButton = () => screen.getByRole('button', { name: /Analyze/ })

describe('ActivityAnalysis', () => {
  it('renders the header, empty state and disabled Analyze button', () => {
    renderPage(vi.fn())
    expect(screen.getByRole('heading', { level: 1, name: 'Activity analysis' })).toBeInTheDocument()
    expect(screen.getByText('AI structures your activity for the application')).toBeInTheDocument()
    expect(screen.getByText(/press Analyze to see its score/)).toBeInTheDocument()
    expect(analyzeButton()).toBeDisabled()
    typeText('   ')
    expect(analyzeButton()).toBeDisabled()
  })

  it('highlights AI Counselor in the navigation', () => {
    renderPage(vi.fn())
    const current = screen.getAllByRole('button', { current: 'page' })
    expect(current.length).toBeGreaterThan(0)
    current.forEach((item) => expect(item).toHaveTextContent('AI Counselor'))
  })

  it('shows loading, then renders score, tags, criteria and improved text', async () => {
    let resolve
    const analyze = vi.fn(() => new Promise((r) => { resolve = r }))
    renderPage(analyze)
    typeText(SAMPLE)
    fireEvent.click(analyzeButton())

    expect(analyze).toHaveBeenCalledWith(SAMPLE)
    expect(screen.getByRole('button', { name: /Analyzing/ })).toBeDisabled()

    resolve(RESPONSE)
    expect(await screen.findByText('82%')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Overall score' })).toHaveAttribute('aria-valuenow', '82')
    const tags = screen.getByRole('list', { name: 'Tags' })
    for (const tag of RESPONSE.tags) expect(tags).toHaveTextContent(tag)
    for (const { label, value } of RESPONSE.criteria) {
      expect(screen.getByRole('progressbar', { name: label })).toHaveAttribute('aria-valuenow', String(value))
    }
    expect(screen.getByText(RESPONSE.improved)).toBeInTheDocument()
  })

  it('copies the improved version to the clipboard', async () => {
    const writeText = vi.fn(() => Promise.resolve())
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderPage(() => Promise.resolve(RESPONSE))
    typeText(SAMPLE)
    fireEvent.click(analyzeButton())
    fireEvent.click(await screen.findByRole('button', { name: 'Copy' }))
    expect(writeText).toHaveBeenCalledWith(RESPONSE.improved)
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument()
  })

  it('shows an error and retries', async () => {
    const analyze = vi.fn()
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(RESPONSE)
    renderPage(analyze)
    typeText(SAMPLE)
    fireEvent.click(analyzeButton())
    expect(await screen.findByRole('alert')).toHaveTextContent('Network error')
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    await waitFor(() => expect(screen.getByText('82%')).toBeInTheDocument())
    expect(analyze).toHaveBeenCalledTimes(2)
  })
})

describe('analyzeText', () => {
  it('returns tags, 4 criteria in the 0-100 range and an improved text', () => {
    const result = analyzeText(SAMPLE)
    expect(result.tags).toEqual(expect.arrayContaining(['Leadership', 'Community Service', 'Initiative']))
    expect(result.criteria.map(({ label }) => label)).toEqual(['Impact', 'Leadership', 'Initiative', 'Clarity'])
    for (const { value } of [...result.criteria, { value: result.score }]) {
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThanOrEqual(100)
    }
    expect(result.improved).toMatch(/^As President of my school parliament, I organized charity events\.$/)
    expect(result.tip).not.toBe('')
  })

  it('skips the numbers tip when the text already has numbers', () => {
    expect(analyzeText('Led a team of 12 volunteers at 3 charity fairs').tip).toBe('')
  })
})
