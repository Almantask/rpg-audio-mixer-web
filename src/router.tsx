import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { ActiveScenePage } from '@/pages/ActiveScenePage'
import { CampaignsPage } from '@/pages/CampaignsPage'
import { CampaignSessionsPage } from '@/pages/CampaignSessionsPage'
import { AttributionsPage } from '@/pages/AttributionsPage'
import { CreditsPage } from '@/pages/CreditsPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { TermsPage } from '@/pages/TermsPage'
import { HomePage } from '@/pages/HomePage'
import { LibraryPage, StorefrontPage } from '@/pages/LibraryPage'
import { CategoryComposerPage } from '@/pages/CategoryComposerPage'
import { ScenesPage } from '@/pages/ScenesPage'
import { SessionScenesPage } from '@/pages/SessionScenesPage'
import { TrashPage } from '@/pages/TrashPage'

const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'campaigns',
        children: [
          { index: true, element: <CampaignsPage /> },
          { path: ':campaignId', element: <Navigate to="sessions" replace /> },
          { path: ':campaignId/sessions', element: <CampaignSessionsPage /> },
          { path: ':campaignId/sessions/:sessionId', element: <Navigate to="scenes" replace /> },
          { path: ':campaignId/sessions/:sessionId/scenes', element: <SessionScenesPage /> },
          {
            path: ':campaignId/sessions/:sessionId/scenes/:sceneId',
            element: <Navigate to="active" replace />,
          },
          {
            path: ':campaignId/sessions/:sessionId/scenes/:sceneId/active',
            element: <ActiveScenePage />,
          },
        ],
      },
      { path: 'campaign', element: <Navigate to="/campaigns" replace /> },
      { path: 'scenes', element: <ScenesPage /> },
      { path: 'scenes/:sceneId', element: <Navigate to="active" replace /> },
      { path: 'scenes/:sceneId/active', element: <ActiveScenePage /> },
      { path: 'library', element: <LibraryPage /> },
      { path: 'library/soundscapes', element: <Navigate to="/library?tab=soundscapes" replace /> },
      { path: 'library/soundscapes/:categoryId/compose', element: <CategoryComposerPage /> },
      { path: 'storefront', element: <StorefrontPage /> },
      { path: 'credits', element: <CreditsPage /> },
      { path: 'credits/attributions', element: <AttributionsPage /> },
      { path: 'legal/terms', element: <TermsPage /> },
      { path: 'legal/privacy', element: <PrivacyPage /> },
      { path: 'trash', element: <TrashPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]

/** `basename` is the folder the site is served from, such as "/rpg-audio-mixer-web/" on GitHub Pages. */
export function createAppRouter(basename = import.meta.env.BASE_URL) {
  return createBrowserRouter(routes, { basename })
}
