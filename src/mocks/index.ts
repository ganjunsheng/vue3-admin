import type { AxiosRequestConfig } from 'axios'
import { routes } from './routes'

function parseQuery(url: string) {
  const i = url.indexOf('?')
  if (i < 0) return {}
  const s = url.slice(i + 1)
  const obj: Record<string, string> = {}
  s.split('&').forEach((kv) => {
    const [k, v] = kv.split('=')
    if (k) obj[decodeURIComponent(k)] = decodeURIComponent(v || '')
  })
  return obj
}

export function canMock(config: AxiosRequestConfig) {
  const url = (config.url || '').replace(/^\//, '')
  return routes.some((r) => r.method === (config.method as any) && r.path.test(url))
}

export function mockRequest<T = any>(config: AxiosRequestConfig): Promise<T> {
  const url = (config.url || '').replace(/^\//, '')
  const route = routes.find((r) => r.method === (config.method as any) && r.path.test(url))
  if (!route) return Promise.reject(new Error('Mock route not found'))
  const delay = Number(import.meta.env.VITE_MOCK_DELAY || 0)
  const failRate = Number(import.meta.env.VITE_MOCK_FAIL_RATE || 0)
  return new Promise<T>((resolve, reject) => {
    setTimeout(() => {
      if (failRate > 0 && Math.random() < failRate) {
        reject(new Error('Mock error'))
        return
      }
      try {
        const query = parseQuery(config.url || '')
        if (/^system\/(users|roles)\/\d+$/.test(url)) {
          const id = url.split('/').pop() as string
          query.id = id
        }
        const data = route.handler({ body: config.data, query })
        resolve(data as T)
      } catch (e: any) {
        reject(e)
      }
    }, delay)
  })
}
