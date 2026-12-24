import { useLocation } from 'react-router-dom'
import { getActiveSidebarItem } from '@/lib/navigation'
import type { SidebarItem } from '@/lib/constants'

export function useSidebarHighlight(): SidebarItem {
  return getActiveSidebarItem(useLocation().pathname)
}
