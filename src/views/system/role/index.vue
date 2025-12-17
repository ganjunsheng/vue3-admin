<template>
  <div>
    <div class="toolbar">
      <el-input v-model="keyword" placeholder="搜索角色" style="width: 200px" @keyup.enter.native="fetch" />
      <el-button type="primary" style="margin-left: 8px" @click="fetch">查询</el-button>
      <el-button style="margin-left: 8px" @click="openAdd">新增角色</el-button>
    </div>
    <el-table :data="list" style="width: 100%" v-loading="loading">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="角色名">
        <template #default="{ row }">
          <el-tag :type="tagType(row.name)">{{ row.name }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="desc" label="描述" />
      <el-table-column label="操作" width="220">
        <template #default="{ row }">
          <el-button size="small" @click="openEdit(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="onDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination">
      <el-pagination
        background
        layout="prev, pager, next, sizes, total"
        :total="total"
        :page-size="pageSize"
        :current-page="page"
        @size-change="onSizeChange"
        @current-change="onPageChange"
      />
    </div>

    <el-dialog v-model="showDialog" :title="dialogTitle" destroy-on-close>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="角色名" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="描述" prop="desc">
          <el-input v-model="form.desc" />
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
defineOptions({ name: 'RoleManage' })
import { ref, onMounted } from 'vue'
import { getRoles, createRole, updateRole, deleteRole, type SystemRole } from '@/api/system'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const list = ref<SystemRole[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(10)
const keyword = ref('')

function tagType(name: string): 'primary' | 'success' | 'warning' | 'info' | 'danger' | undefined {
  if (name === 'admin') return 'success'
  if (name === 'editor') return 'info'
  return undefined
}

async function fetch() {
  loading.value = true
  const res = await getRoles({ page: page.value, pageSize: pageSize.value, keyword: keyword.value }, true)
  list.value = res.list
  total.value = res.total
  loading.value = false
}
function onPageChange(p: number) { page.value = p; fetch() }
function onSizeChange(s: number) { pageSize.value = s; page.value = 1; fetch() }

const showDialog = ref(false)
const dialogTitle = ref('新增角色')
const formRef = ref()
const form = ref<{ id?: number; name: string; desc: string }>({ name: '', desc: '' })
const rules = {
  name: [{ required: true, message: '请输入角色名', trigger: 'blur' }],
}
function openAdd() { dialogTitle.value = '新增角色'; form.value = { name: '', desc: '' }; showDialog.value = true }
function openEdit(row: SystemRole) { dialogTitle.value = '编辑角色'; form.value = { id: row.id, name: row.name, desc: row.desc }; showDialog.value = true }
async function onSubmit() {
  await formRef.value.validate()
  if (form.value.id) {
    await updateRole(form.value.id, { name: form.value.name, desc: form.value.desc }, true)
    ElMessage.success('更新成功')
  } else {
    await createRole({ name: form.value.name, desc: form.value.desc }, true)
    ElMessage.success('新增成功')
  }
  showDialog.value = false
  fetch()
}
async function onDelete(row: SystemRole) { await deleteRole(row.id, true); ElMessage.success('删除成功'); fetch() }

onMounted(fetch)
</script>

<style scoped>
.toolbar { display: flex; align-items: center; margin-bottom: 12px; }
.pagination { margin-top: 12px; display: flex; justify-content: flex-end; }
</style>
