import { get, post } from './http'

export type LoginForm = { username: string; password: string }
export type LoginResult = { token: string }
export type UserProfile = { username: string; avatar: string; roles: string[] }

export function login(data: LoginForm, mock = true) {
  return post<LoginResult>('/auth/login', data, { mock })
}

export function getProfile(mock = true) {
  return get<UserProfile>('/auth/profile', { mock })
}
