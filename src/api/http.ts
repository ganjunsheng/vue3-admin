import type { AxiosRequestConfig } from 'axios'
import service from '@/utils/request'
import { mockRequest, canMock } from '@/mocks'

export function request<T = any>(config: AxiosRequestConfig & { mock?: boolean }): Promise<T> {
  const useMock = import.meta.env.DEV && (config.mock || import.meta.env.VITE_USE_MOCK === 'true')
  if (useMock && canMock(config)) return mockRequest<T>(config)
  return service.request<any, T>(config)
}

export function get<T = any>(url: string, config: AxiosRequestConfig & { mock?: boolean } = {}) {
  return request<T>({ ...config, url, method: 'get' })
}

export function post<T = any>(url: string, data?: any, config: AxiosRequestConfig & { mock?: boolean } = {}) {
  return request<T>({ ...config, url, data, method: 'post' })
}

export function put<T = any>(url: string, data?: any, config: AxiosRequestConfig & { mock?: boolean } = {}) {
  return request<T>({ ...config, url, data, method: 'put' })
}

export function del<T = any>(url: string, config: AxiosRequestConfig & { mock?: boolean } = {}) {
  return request<T>({ ...config, url, method: 'delete' })
}
