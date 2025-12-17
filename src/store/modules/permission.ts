import { defineStore } from 'pinia'
import router, { asyncRoutes, constantRoutes } from '@/router'
import type { RouteRecordRaw } from 'vue-router'

function hasPermission(roles: string[], route: RouteRecordRaw) {
  const routeRoles = (route.meta?.roles as string[] | undefined) || undefined
  if (!routeRoles || routeRoles.length === 0) return true
  return roles.some((role) => routeRoles.includes(role))
}

function filterAsyncRoutes(routes: RouteRecordRaw[], roles: string[]): RouteRecordRaw[] {
  const res: RouteRecordRaw[] = []
  routes.forEach((route) => {
    const r = { ...route }
    if (hasPermission(roles, r)) {
      if (r.children) {
        r.children = filterAsyncRoutes(r.children, roles)
      }
      res.push(r)
    }
  })
  return res
}

export const usePermissionStore = defineStore('permission', {
  state: () => ({
    menus: [] as RouteRecordRaw[],
    isRoutesAdded: false,
  }),
  actions: {
    async generateRoutes(roles: string[]) {
      const accessedRoutes = filterAsyncRoutes(asyncRoutes, roles)
      accessedRoutes.forEach((r) => router.addRoute(r))
      this.isRoutesAdded = true
      // Build menus: exclude hidden routes like login and 404
      this.menus = [
        ...constantRoutes.filter((r) => !r.meta?.hidden && r.path !== '/login'),
        ...accessedRoutes,
      ]
    },
    reset() {
      this.menus = []
      this.isRoutesAdded = false
    },
  },
})

