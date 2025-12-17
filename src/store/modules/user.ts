import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as authApi from '@/api/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const tokenExpireAt = ref<number>(Number(localStorage.getItem('token_expire_at') || 0))
  const userInfo = ref({
    username: '',
    avatar: '',
    roles: [] as string[]
  })
  
  function setToken(newToken: string, expireMs = 3600_000) {
    token.value = newToken
    localStorage.setItem('token', newToken)
    tokenExpireAt.value = Date.now() + expireMs
    localStorage.setItem('token_expire_at', String(tokenExpireAt.value))
  }

  function setUserInfo(info: any) {
    userInfo.value = info
  }

  async function logout() {
    token.value = ''
    userInfo.value = { username: '', avatar: '', roles: [] }
    localStorage.removeItem('token')
    localStorage.removeItem('token_expire_at')
    const { usePermissionStore } = await import('@/store/modules/permission')
    usePermissionStore().reset()
    // location.reload() // Optional
  }
  
  async function login(loginForm: any) {
    const res = await authApi.login(loginForm, true)
    setToken(res.token)
  }
  
  async function getUserInfo() {
    const profile = await authApi.getProfile(true)
    setUserInfo(profile)
  }

  return {
    token,
    tokenExpireAt,
    userInfo,
    setToken,
    setUserInfo,
    logout,
    login,
    getUserInfo
  }
})
