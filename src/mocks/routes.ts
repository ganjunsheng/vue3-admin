export type MockRoute = {
  method: 'get' | 'post' | 'put' | 'delete'
  path: RegExp
  handler: (payload: { body?: any; query?: Record<string, string> }) => any
}

let users = [
  { id: 1, username: 'Admin', role: 'admin' },
  { id: 2, username: 'Editor', role: 'editor' },
  { id: 3, username: 'Auditor', role: 'auditor' },
]
let roles = [
  { id: 1, name: 'admin', desc: 'Full access' },
  { id: 2, name: 'editor', desc: 'Content editing' },
  { id: 3, name: 'auditor', desc: 'Read-only auditing' },
]

export const routes: MockRoute[] = [
  {
    method: 'post',
    path: /^\/?auth\/login$/,
    handler: () => ({ token: 'mock-token-' + Date.now() })
  },
  {
    method: 'get',
    path: /^\/?auth\/profile$/,
    handler: () => ({
      username: 'Admin',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      roles: ['admin']
    })
  },
  {
    method: 'get',
    path: /^\/?system\/users$/,
    handler: ({ query }) => {
      const page = Number(query?.page || 1)
      const pageSize = Number(query?.pageSize || 10)
      const keyword = (query?.keyword || '').toLowerCase()
      const role = query?.role || ''
      let filtered = users
      if (keyword) filtered = filtered.filter((u) => u.username.toLowerCase().includes(keyword))
      if (role) filtered = filtered.filter((u) => u.role === role)
      const total = filtered.length
      const start = (page - 1) * pageSize
      const list = filtered.slice(start, start + pageSize)
      return { list, total }
    }
  },
  {
    method: 'post',
    path: /^\/?system\/users$/,
    handler: ({ body }) => {
      const id = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1
      const item = { id, username: body.username, role: body.role }
      users.push(item)
      return item
    }
  },
  {
    method: 'put',
    path: /^\/?system\/users\/\d+$/,
    handler: ({ body, query }) => {
      const idMatch = (query?.id || '').toString()
      const id = Number(idMatch || 0)
      const idx = users.findIndex((u) => u.id === id)
      if (idx === -1) return null
      users[idx] = { ...users[idx], ...body }
      return users[idx]
    }
  },
  {
    method: 'delete',
    path: /^\/?system\/users\/\d+$/,
    handler: ({ query }) => {
      const id = Number((query?.id || '').toString() || 0)
      users = users.filter((u) => u.id !== id)
      return { success: true }
    }
  },
  {
    method: 'get',
    path: /^\/?system\/roles$/,
    handler: ({ query }) => {
      const page = Number(query?.page || 1)
      const pageSize = Number(query?.pageSize || 10)
      const keyword = (query?.keyword || '').toLowerCase()
      let filtered = roles
      if (keyword) filtered = filtered.filter((r) => r.name.toLowerCase().includes(keyword))
      const total = filtered.length
      const start = (page - 1) * pageSize
      const list = filtered.slice(start, start + pageSize)
      return { list, total }
    }
  },
  {
    method: 'post',
    path: /^\/?system\/roles$/,
    handler: ({ body }) => {
      const id = roles.length ? Math.max(...roles.map((r) => r.id)) + 1 : 1
      const item = { id, name: body.name, desc: body.desc }
      roles.push(item)
      return item
    }
  },
  {
    method: 'put',
    path: /^\/?system\/roles\/\d+$/,
    handler: ({ body, query }) => {
      const id = Number((query?.id || '').toString() || 0)
      const idx = roles.findIndex((r) => r.id === id)
      if (idx === -1) return null
      roles[idx] = { ...roles[idx], ...body }
      return roles[idx]
    }
  },
  {
    method: 'delete',
    path: /^\/?system\/roles\/\d+$/,
    handler: ({ query }) => {
      const id = Number((query?.id || '').toString() || 0)
      roles = roles.filter((r) => r.id !== id)
      return { success: true }
    }
  }
]
