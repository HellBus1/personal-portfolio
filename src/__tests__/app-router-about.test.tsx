import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { routes } from '@/routes'

function renderAtRoute(initialEntries: string[]) {
  const router = createMemoryRouter(routes, { initialEntries })
  const result = render(<RouterProvider router={router} />)
  return { ...result, router }
}

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
const originalExecCommandDescriptor = Object.getOwnPropertyDescriptor(document, 'execCommand')

function restoreDescriptor(
  target: object,
  property: string,
  descriptor: PropertyDescriptor | undefined
) {
  if (descriptor) {
    Object.defineProperty(target, property, descriptor)
  } else {
    delete (target as Record<string, unknown>)[property]
  }
}

describe('App-Router About seam', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    restoreDescriptor(navigator, 'clipboard', originalClipboardDescriptor)
    restoreDescriptor(document, 'execCommand', originalExecCommandDescriptor)
  })

  it('renders grounded PT. SMBC Indonesia Experience, omits broken /resume.pdf, and links canonical LinkedIn', () => {
    renderAtRoute(['/about'])

    // Accessible breadcrumb landmark
    const breadcrumb = screen.getByRole('navigation', { name: /breadcrumb/i })
    expect(within(breadcrumb).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(within(breadcrumb).getByText('About')).toHaveAttribute('aria-current', 'page')

    // Grounded Experience highlight for PT. SMBC Indonesia (2023 – Present, 3+ years)
    const experienceHeading = screen.getByRole('heading', { level: 2, name: /experience/i })
    expect(experienceHeading).toBeInTheDocument()
    const experienceSection = experienceHeading.closest('section')
    expect(experienceSection).not.toBeNull()
    const exp = within(experienceSection as HTMLElement)
    expect(exp.getByText(/PT\. SMBC Indonesia/i)).toBeInTheDocument()
    expect(exp.getByText(/2023\s*[–-]\s*Present/i)).toBeInTheDocument()
    expect(exp.getByText(/3\+ years/i)).toBeInTheDocument()

    // No broken /resume.pdf link and no boilerplate "What Drives Me" / "Engineering Principles" filler
    const resumeLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.includes('resume.pdf'))
    expect(resumeLinks).toHaveLength(0)
    expect(screen.queryByText(/Download Resume/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Business-First Architecture/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/User-Centric Empathy/i)).not.toBeInTheDocument()

    // Canonical LinkedIn link is present in the Overview and Contact sections (never stale /in/syubban)
    const allLinks = screen.getAllByRole('link')
    const staleLinkedInLinks = allLinks.filter(
      (link) => link.getAttribute('href') === 'https://linkedin.com/in/syubban'
    )
    expect(staleLinkedInLinks).toHaveLength(0)

    const canonicalLinkedInLinks = allLinks.filter(
      (link) => link.getAttribute('href') === 'https://www.linkedin.com/in/syubban-fakhriya/'
    )
    expect(canonicalLinkedInLinks.length).toBeGreaterThanOrEqual(2)
    for (const link of canonicalLinkedInLinks) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('replaces the mailto form with direct contact actions and one-click Copy Email feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()

    renderAtRoute(['/about'])

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    })

    // No mailto-hack contact form
    expect(document.querySelector('form')).toBeNull()

    const contactHeading = screen.getByRole('heading', { level: 2, name: /get in touch/i })
    const contactSection = contactHeading.closest('section')
    expect(contactSection).not.toBeNull()
    const contact = within(contactSection as HTMLElement)

    // Direct email link, canonical LinkedIn, and GitHub
    const mailtoLink = contact
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === 'mailto:hello@mattrmost.com')
    expect(mailtoLink).toBeDefined()

    const linkedInLink = contact
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === 'https://www.linkedin.com/in/syubban-fakhriya/')
    expect(linkedInLink).toBeDefined()
    expect(linkedInLink).toHaveAttribute('target', '_blank')
    expect(linkedInLink).toHaveAttribute('rel', 'noopener noreferrer')

    const githubLink = contact
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === 'https://github.com/HellBus1')
    expect(githubLink).toBeDefined()
    expect(githubLink).toHaveAttribute('target', '_blank')
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer')

    // One-click Copy Email copies hello@mattrmost.com and announces confirmation in a live status region
    const copyButton = contact.getByRole('button', { name: /copy email/i })
    expect(copyButton).toHaveAttribute('type', 'button')

    await user.click(copyButton)

    expect(writeText).toHaveBeenCalledTimes(1)
    expect(writeText).toHaveBeenCalledWith('hello@mattrmost.com')
    expect(copyButton).not.toBeDisabled()

    const statusRegion = contact.getByRole('status')
    expect(statusRegion).toHaveTextContent(/copied/i)
    expect(statusRegion).toHaveTextContent(/hello@mattrmost\.com/i)
    expect(copyButton).not.toContainElement(statusRegion)
  })

  it('announces accessible failure feedback if clipboard copy fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard denied'))
    const execCommand = vi.fn().mockReturnValue(false)
    Object.defineProperty(document, 'execCommand', {
      configurable: true,
      value: execCommand
    })

    const user = userEvent.setup()
    renderAtRoute(['/about'])

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    })

    const copyButton = screen.getByRole('button', { name: /copy email/i })
    await user.click(copyButton)

    const statusRegion = screen.getByRole('status')
    expect(statusRegion).toHaveTextContent(/could not copy|copy failed/i)
    expect(copyButton).not.toBeDisabled()
  })
})
