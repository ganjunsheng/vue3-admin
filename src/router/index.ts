import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/index.vue'
import { useUserStore } from '@/store/modules/user'
import { usePermissionStore } from '@/store/modules/permission'

const whiteList = new Set(['/login', '/register'])

export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    meta: { hidden: true },
  },
  {
    path: '/register',
    component: () => import('@/views/login/register.vue'),
    meta: { hidden: true },
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: 'route.dashboard', icon: 'House', keepAlive: true },
      },
    ],
  },
  {
    path: '/personal',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Personal',
        component: () => import('@/views/personal/index.vue'),
        meta: { title: 'route.personal', icon: 'User', keepAlive: true },
      },
    ],
  },
  {
    path: '/404',
    component: Layout,
    meta: { hidden: true },
    children: [
      {
        path: '',
        name: 'NotFound',
        component: () => import('@/views/error-page/404.vue'),
        meta: { hidden: true },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login',
    meta: { hidden: true },
  },
]

// Async routes used for permission-based dynamic routing
export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/system',
    component: Layout,
    redirect: '/system/user',
    meta: { title: 'route.system', icon: 'Setting', roles: ['admin'] },
    children: [
      {
        path: 'user',
        name: 'UserManage',
        component: () => import('@/views/system/user/index.vue'),
        meta: { title: 'route.userManage', icon: 'UserFilled', roles: ['admin'], keepAlive: true },
      },
      {
        path: 'role',
        name: 'RoleManage',
        component: () => import('@/views/system/role/index.vue'),
        meta: { title: 'route.roleManage', icon: 'User', roles: ['admin'], keepAlive: true },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
})

// Permission guard
router.beforeEach(async (to, _from, next) => {
  const userStore = useUserStore()
  const permissionStore = usePermissionStore()

  const hasToken = !!userStore.token
  const expireAt = Number(localStorage.getItem('token_expire_at') || 0)

  if (!hasToken && !whiteList.has(to.path)) {
    next('/login')
    return
  }

  if (hasToken) {
    if (to.path === '/login') {
      next('/')
      return
    }
    if (expireAt && Date.now() > expireAt) {
      await userStore.logout()
      next('/login')
      return
    }
    if (!userStore.userInfo.username) {
      await userStore.getUserInfo()
    }

    if (!permissionStore.isRoutesAdded) {
      await permissionStore.generateRoutes(userStore.userInfo.roles)
      next({ ...to, replace: true })
      return
    }
  }

  next()
})

export default router
