<template>
  <div>
    <ListSearch
      ref="listRef"
      :search-schema="searchSchema"
      :columns="columns"
      :fetch="fetchList"
      :has-row-actions="true"
    >
      <template #toolbar>
        <el-button @click="openAdd">新增用户</el-button>
      </template>
      <template #row-actions="{ row }">
        <el-button size="small" @click="openEdit(row)">编辑</el-button>
        <el-button size="small" type="danger" @click="onDelete(row)">删除</el-button>
      </template>
    </ListSearch>

    <el-dialog v-model="showDialog" :title="dialogTitle" destroy-on-close>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" style="width: 200px">
            <el-option label="admin" value="admin" />
            <el-option label="editor" value="editor" />
            <el-option label="auditor" value="auditor" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDialog=false">取消</el-button>
        <el-button type="primary" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
    <router-view />
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'UserManage' })
import { ref } from 'vue'
import ListSearch from '@/components/ListSearch.vue'
import { ElMessage } from 'element-plus'

type SystemUser = { id: number; username: string; role: string }

const listRef = ref<any>()

const searchSchema: Array<{ field: string; label: string; component: 'input' | 'select'; props?: any; options?: Array<{ label: string; value: string }> }> = [
  { field: 'keyword', label: '用户名', component: 'input', props: { placeholder: '搜索用户名' } },
  { field: 'role', label: '角色', component: 'select', options: [
    { label: '全部', value: '' },
    { label: 'admin', value: 'admin' },
    { label: 'editor', value: 'editor' },
    { label: 'auditor', value: 'auditor' },
  ] }
]

const columns: Array<{ prop: string; label: string; width?: number }> = [
  { prop: 'id', label: 'ID', width: 80 },
  { prop: 'username', label: '用户名' },
  { prop: 'role', label: '角色' },
]

const usersData = ref<SystemUser[]>([
  { id: 1, username: 'Admin', role: 'admin' },
  { id: 2, username: 'Editor', role: 'editor' },
  { id: 3, username: 'Auditor', role: 'auditor' },
  { id: 4, username: 'Alice', role: 'editor' },
  { id: 5, username: 'Bob', role: 'auditor' },
  { id: 6, username: 'Carol', role: 'admin' },
  { id: 7, username: 'David', role: 'editor' },
  { id: 8, username: 'Eve', role: 'auditor' },
  { id: 9, username: 'Frank', role: 'admin' },
  { id: 10, username: 'Grace', role: 'editor' },
  { id: 11, username: 'Heidi', role: 'auditor' },
  { id: 12, username: 'Ivan', role: 'admin' },
  { id: 13, username: 'Judy', role: 'editor' },
  { id: 14, username: 'Mallory', role: 'auditor' },
  { id: 15, username: 'Niaj', role: 'admin' },
  { id: 16, username: 'Olivia', role: 'editor' },
  { id: 17, username: 'Peggy', role: 'auditor' },
  { id: 18, username: 'Sybil', role: 'admin' },
  { id: 19, username: 'Trent', role: 'editor' },
  { id: 20, username: 'Victor', role: 'auditor' },
])

function fetchList(params: any): Promise<{ list: SystemUser[]; total: number }> {
  const page = Number(params.page || 1)
  const pageSize = Number(params.pageSize || 10)
  const keyword = String(params.keyword || '').toLowerCase()
  const role = String(params.role || '')
  let filtered = usersData.value
  if (keyword) filtered = filtered.filter(u => u.username.toLowerCase().includes(keyword))
  if (role) filtered = filtered.filter(u => u.role === role)
  const total = filtered.length
  const start = (page - 1) * pageSize
  const list = filtered.slice(start, start + pageSize)
  return Promise.resolve({ list, total })
}

const showDialog = ref(false)
const dialogTitle = ref('新增用户')
const formRef = ref()
const form = ref<{ id?: number; username: string; role: string }>({ username: '', role: '' })
const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
}

function openAdd() { dialogTitle.value = '新增用户'; form.value = { username: '', role: '' }; showDialog.value = true }
function openEdit(row: SystemUser) { dialogTitle.value = '编辑用户'; form.value = { id: row.id, username: row.username, role: row.role }; showDialog.value = true }
async function onSubmit() {
  await formRef.value.validate()
  if (form.value.id) {
    const idx = usersData.value.findIndex(u => u.id === form.value.id)
    if (idx !== -1) usersData.value[idx] = { id: form.value.id, username: form.value.username, role: form.value.role }
    ElMessage.success('更新成功')
  } else {
    const nextId = usersData.value.length ? Math.max(...usersData.value.map(u => u.id)) + 1 : 1
    usersData.value.push({ id: nextId, username: form.value.username, role: form.value.role })
    ElMessage.success('新增成功')
  }
  showDialog.value = false
  listRef.value?.reload()
}
async function onDelete(row: SystemUser) { usersData.value = usersData.value.filter(u => u.id !== row.id); ElMessage.success('删除成功'); listRef.value?.reload() }
</script>

<style scoped>
</style>
