import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AppShell } from './AppShell'

const stopAll = vi.hoisted(() => vi.fn())
vi.mock('@/lib/audio/sceneAudioManager', () => ({
  peekSharedSceneAudioManager: () => ({ stopAll, getState: () => ({ soundboard: {}, soundscapes: {} }) }),
}))

function renderAppShell() {
  return render(
    <MemoryRouter initialEntries={['/scenes']}>
      <Routes>
        <Route element={<AppShell />}>
          <Route
            path="/scenes"
            element={
              <header>
                <h2>Scenes</h2>
              </header>
            }
          />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('AppShell', () => {
  it('keeps the mobile open-menu control in a fixed top bar above page content', () => {
    renderAppShell()

    const openMenu = screen.getByRole('button', { name: 'Open menu' })
    const topBar = openMenu.closest('[data-mobile-top-bar]')

    expect(topBar).toBeInTheDocument()
    expect(topBar).toHaveClass('fixed', 'top-0', 'z-[60]')
  })

  it('reserves main top padding for the mobile top bar without sm:p-* overriding it', () => {
    renderAppShell()

    const main = screen.getByRole('main')

    expect(main.className).toMatch(/\bpt-14\b/)
    expect(main.className).not.toMatch(/\bsm:p-6\b/)
    expect(main.className).toMatch(/\bsm:px-6\b/)
    expect(main.className).toMatch(/\blg:p-6\b/)
  })

  it('hides the open-menu control while the sidebar is open', async () => {
    const user = userEvent.setup()
    renderAppShell()

    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.queryByRole('button', { name: 'Open menu' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close menu' })).toBeInTheDocument()
  })
})

describe('AppShell scene audio', () => {
  const scene = '/campaigns/strahd/sessions/1/scenes/tavern/active'

  async function moveFrom(from: string, to: string) {
    render(
      <MemoryRouter initialEntries={[from]}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="*" element={<Link to={to}>Move on</Link>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    )
    stopAll.mockClear()
    await userEvent.click(screen.getByRole('link', { name: 'Move on' }))
  }

  it.each([
    '/campaigns/strahd/sessions',
    '/campaigns/strahd/sessions/1/scenes',
    '/campaigns/strahd/sessions/2/scenes/forest/active',
  ])('plays on when moving to %s in the same campaign', async (to) => {
    await moveFrom(scene, to)

    expect(stopAll).not.toHaveBeenCalled()
  })

  it.each(['/', '/campaigns', '/scenes', '/library', '/trash', '/campaigns/other/sessions'])(
    'fades out when moving to %s',
    async (to) => {
      await moveFrom(scene, to)

      expect(stopAll).toHaveBeenCalledTimes(1)
      expect(stopAll.mock.lastCall?.[0]).toBeGreaterThan(1)
    },
  )

  it('clears the browser media controls when the campaign is left', async () => {
    const mediaSession = { playbackState: 'playing' }
    vi.stubGlobal('navigator', Object.assign(Object.create(navigator), { mediaSession }))

    await moveFrom(scene, '/campaigns/strahd/sessions')
    expect(mediaSession.playbackState).toBe('playing')
    cleanup()
    mediaSession.playbackState = 'playing'

    await moveFrom(scene, '/library')
    expect(mediaSession.playbackState).toBe('none')

    vi.unstubAllGlobals()
  })
})
