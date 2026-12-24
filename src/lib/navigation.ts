import type { SidebarItem } from './constants'

/** Determines which sidebar item should appear highlighted for a given pathname. */
export function getActiveSidebarItem(pathname: string): SidebarItem {
  if (pathname === '/campaigns' || pathname.startsWith('/campaigns/')) {
    return 'Campaigns'
  }

  if (pathname === '/scenes' || pathname.startsWith('/scenes/')) {
    return 'Scenes'
  }

  if (pathname.startsWith('/library')) {
    return 'Library'
  }

  if (pathname.startsWith('/credits')) {
    return 'Credits'
  }

  if (pathname.startsWith('/trash')) {
    return 'Trash'
  }

  return 'Home'
}

/**
 * Scene audio plays on while this stays the same: anywhere inside one campaign,
 * or on one scene that was opened outside a campaign. It is null where no scene can play.
 */
export function getPlaybackScope(pathname: string): string | null {
  return pathname.match(/^\/(?:campaigns|scenes)\/[^/]+/)?.[0] ?? null
}

export function sessionScenePath(campaignId: string, sessionId: string, sceneId: string): string {
  return `/campaigns/${campaignId}/sessions/${sessionId}/scenes/${sceneId}/active`
}
