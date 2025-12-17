<template>
  <div>
    <div class="toolbar">
      <slot name="toolbar"></slot>
    </div>
    <el-form :model="form" :inline="true" class="search-form">
      <template v-for="item in searchSchema" :key="item.field">
        <el-form-item :label="item.label">
          <el-select v-if="item.component==='select'" v-model="form[item.field]" v-bind="item.props || {}">
            <el-option v-for="opt in (item.options||[])" :key="opt.value" :label="opt.label" :value="opt.value" />
          </el-select>
          <el-input v-else v-model="form[item.field]" v-bind="item.props || {}" />
        </el-form-item>
      </template>
      <el-form-item>
        <el-button type="primary" @click="onSearch">查询</el-button>
        <el-button @click="onReset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="list" v-loading="loading" style="width: 100%">
      <template v-for="col in columns" :key="col.prop">
        <el-table-column :prop="col.prop" :label="col.label" :width="col.width">
          <template #default="scope">
            <slot :name="'col:'+col.prop" :row="scope.row" :value="scope.row[col.prop]">{{ scope.row[col.prop] }}</slot>
          </template>
        </el-table-column>
      </template>
      <el-table-column v-if="hasRowActions" label="操作" :width="actionWidth">
        <template #default="scope">
          <slot name="row-actions" :row="scope.row"></slot>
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
        :page-sizes="pageSizeOptions"
        @size-change="onSizeChange"
        @current-change="onPageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'

type SearchItem = { field: string; label: string; component: 'input' | 'select'; props?: Record<string, any>; options?: Array<{ label: string; value: string }> }
type ColumnItem = { prop: string; label: string; width?: number }

const props = defineProps({
  searchSchema: { type: Array as () => SearchItem[], default: () => [] },
  columns: { type: Array as () => ColumnItem[], default: () => [] },
  fetch: { type: Function as unknown as () => (params: any) => Promise<{ list: any[]; total: number }>, required: true },
  pageSizeOptions: { type: Array as () => number[], default: () => [10, 20, 50, 100] },
  actionWidth: { type: Number, default: 220 },
  hasRowActions: { type: Boolean, default: true }
})

const emits = defineEmits(['loaded'])

const form = reactive<Record<string, any>>({})
const list = ref<any[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(10)
const loading = ref(false)


async function fetchData() {
  loading.value = true
  const params = { ...form, page: page.value, pageSize: pageSize.value }
  const res = await props.fetch(params)
  list.value = res.list
  total.value = res.total
  loading.value = false
  emits('loaded', res)
}

function onSearch() {
  page.value = 1
  fetchData()
}
function onReset() {
  Object.keys(form).forEach((k) => (form[k] = ''))
  page.value = 1
  fetchData()
}
function onPageChange(p: number) {
  page.value = p
  fetchData()
}
function onSizeChange(s: number) {
  pageSize.value = s
  page.value = 1
  fetchData()
}

watch(() => props.searchSchema, () => {
  props.searchSchema.forEach((i) => {
    if (!(i.field in form)) form[i.field] = ''
  })
}, { immediate: true })

defineExpose({ reload: fetchData })

fetchData()
</script>

<style scoped>
.toolbar { display: flex; align-items: center; margin-bottom: 12px }
.search-form { margin-bottom: 12px }
.pagination { margin-top: 12px; display: flex; justify-content: flex-end }
</style>
