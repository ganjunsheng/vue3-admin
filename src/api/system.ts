import { get, post, put, del } from './http'

export type SystemUser = { id: number; username: string; role: string }
export type SystemRole = { id: number; name: string; desc: string }

export type PageResult<T> = { list: T[]; total: number }

export function getUsers(params?: { page?: number; pageSize?: number; keyword?: string; role?: string }, mock = true) {
  const qs = new URLSearchParams()
  if (params?.page) qs.set('page', String(params.page))
  if (params?.pageSize) qs.set('pageSize', String(params.pageSize))
  if (params?.keyword) qs.set('keyword', params.keyword)
  if (params?.role) qs.set('role', params.role)
  const url = qs.toString() ? `/system/users?${qs.toString()}` : '/system/users'
  return get<PageResult<SystemUser>>(url, { mock })
}

export function createUser(data: { username: string; role: string }, mock = true) {
  return post<SystemUser>('/system/users', data, { mock })
}

export function updateUser(id: number, data: Partial<{ username: string; role: string }>, mock = true) {
  return put<SystemUser>(`/system/users/${id}`, data, { mock })
}

export function deleteUser(id: number, mock = true) {
  return del<{ success: boolean }>(`/system/users/${id}`, { mock })
}

export function getRoles(params?: { page?: number; pageSize?: number; keyword?: string }, mock = true) {
  const qs = new URLSearchParams()
  if (params?.page) qs.set('page', String(params.page))
  if (params?.pageSize) qs.set('pageSize', String(params.pageSize))
  if (params?.keyword) qs.set('keyword', params.keyword)
  const url = qs.toString() ? `/system/roles?${qs.toString()}` : '/system/roles'
  return get<PageResult<SystemRole>>(url, { mock })
}

export function createRole(data: { name: string; desc: string }, mock = true) {
  return post<SystemRole>('/system/roles', data, { mock })
}

export function updateRole(id: number, data: Partial<{ name: string; desc: string }>, mock = true) {
  return put<SystemRole>(`/system/roles/${id}`, data, { mock })
}

export function deleteRole(id: number, mock = true) {
  return del<{ success: boolean }>(`/system/roles/${id}`, { mock })
}
