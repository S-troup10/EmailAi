export type PageId = 'login' | 'dashboard' | 'messages' | 'summary' | 'settings'

export type NavItem = {
  id: PageId
  label: string
  path: string
  auth: 'public' | 'private'
}

export const navItems: NavItem[] = [
  { id: 'login', label: 'Login', path: '/login', auth: 'public' },
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', auth: 'private' },
  { id: 'messages', label: 'Messages', path: '/messages', auth: 'private' },
  { id: 'summary', label: 'Summary', path: '/summary', auth: 'private' },
  { id: 'settings', label: 'Settings', path: '/settings', auth: 'private' },
]
