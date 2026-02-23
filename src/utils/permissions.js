/**
 * Admin levels (ascending): USER < FULL < SUPERADMIN
 */
const LEVEL_ORDER = {
  USER: 1,
  FULL: 2,
  SUPERADMIN: 3,
}

/**
 * Check if admin has required level or higher
 * @param {string} adminLevel - Current admin level (USER, FULL, SUPERADMIN)
 * @param {string} requiredLevel - Minimum required level
 * @returns {boolean}
 */
export const hasLevel = (adminLevel, requiredLevel) => {
  if (!adminLevel || !requiredLevel) return false
  const adminNum = LEVEL_ORDER[adminLevel.toUpperCase()] || 0
  const requiredNum = LEVEL_ORDER[requiredLevel.toUpperCase()] || 0
  return adminNum >= requiredNum
}

/**
 * Route-to-minimum-level mapping (more specific paths first)
 */
const ROUTE_LEVELS = [
  ['/admin/edit', 'SUPERADMIN'],
  ['/admin', 'USER'],
  ['/audit-logs', 'FULL'],
  ['/log', 'FULL'],
  ['/system-health', 'SUPERADMIN'],
  ['/health', 'SUPERADMIN'],
]

/**
 * Check if admin can access a given path
 * @param {string} path - Route path (e.g. /admin/edit/123, /audit-logs)
 * @param {string} adminLevel - Current admin level
 * @returns {boolean}
 */
export const canAccess = (path, adminLevel) => {
  if (!adminLevel) return false
  const normalizedPath = (path || '').replace(/\/$/, '')

  const match = ROUTE_LEVELS.find(
    ([routePrefix]) =>
      normalizedPath === routePrefix || normalizedPath.startsWith(`${routePrefix}/`),
  )
  if (match) return hasLevel(adminLevel, match[1])
  return true
}

/**
 * Sidebar items with required level
 */
export const SIDEBAR_ITEMS = [
  { path: '/', label: 'Dashboard', level: 'USER' },
  { path: '/user', label: 'User Management', level: 'USER' },
  { path: '/session', label: 'Sessions', level: 'USER' },
  // { path: '/agent', label: 'Agents', level: 'USER' },
  { path: '/payment', label: 'Payments', level: 'USER' },
  { path: '/admin', label: 'Admins', level: 'USER' },
  { path: '/audit-logs', label: 'Audit Logs', level: 'FULL' },
  { path: '/system-health', label: 'System Health', level: 'SUPERADMIN' },
]
