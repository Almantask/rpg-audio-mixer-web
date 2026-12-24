import { render, screen } from '@testing-library/react'
import { RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { ToastProvider } from '@/components/shared/ToastProvider'
import { CampaignDataProvider } from '@/context/CampaignDataContext'
import { createAppRouter } from '@/router'

const BASE = '/rpg-audio-mixer-web/'
let router: ReturnType<typeof createAppRouter> | undefined

function openAddress(address: string, basename?: string) {
  window.history.replaceState(null, '', address)
  router = createAppRouter(basename)
  return router
}

/** The route pattern that answers the current address. */
const openRoute = () => router!.state.matches.at(-1)?.route.path

describe('createAppRouter', () => {
  afterEach(() => {
    router?.dispose()
    window.history.replaceState(null, '', '/')
  })

  it.each([
    ['campaigns/abc/sessions/1/scenes/tavern/active', ':campaignId/sessions/:sessionId/scenes/:sceneId/active'],
    ['scenes/tavern/active', 'scenes/:sceneId/active'],
    ['library', 'library'],
    ['trash', 'trash'],
  ])('opens %s after a refresh when the site is served from a subfolder', (path, route) => {
    openAddress(`${BASE}${path}`, BASE)

    expect(openRoute()).toBe(route)
  })

  it('links to other screens inside the subfolder', () => {
    render(
      <CampaignDataProvider>
        <ToastProvider>
          <RouterProvider router={openAddress(BASE, BASE)} />
        </ToastProvider>
      </CampaignDataProvider>,
    )

    expect(screen.getByRole('link', { name: 'Library' })).toHaveAttribute('href', `${BASE}library`)
  })

  it('opens screens when the site is served from the domain root', () => {
    openAddress('/trash')

    expect(openRoute()).toBe('trash')
  })
})
