<template>
  <div v-if="!item.meta || !item.meta.hidden">
    <template v-if="hasOneShowingChild(item.children, item) && (!onlyOneChild.children || onlyOneChild.noShowingChildren) && !item.meta?.alwaysShow">
      <el-menu-item :index="getIndexPath(item)" :route="{ path: getIndexPath(item) }">
        <el-icon v-if="onlyOneChild.meta?.icon || item.meta?.icon">
          <component :is="(onlyOneChild.meta?.icon || item.meta?.icon) as any" />
        </el-icon>
        <template #title>{{ $t((onlyOneChild.meta?.title) as string) }}</template>
      </el-menu-item>
    </template>

    <el-sub-menu v-else :index="resolvePath(item.path)">
      <template #title>
        <el-icon v-if="item.meta?.icon"><component :is="item.meta.icon as any" /></el-icon>
        <span class="submenu-title" @click.stop="onTitleClick(item)">{{ $t((item.meta?.title) as string) }}</span>
      </template>
      <sidebar-item
        v-for="child in item.children"
        :key="child.path"
        :item="child"
        :base-path="resolvePath(item.path)"
      />
    </el-sub-menu>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({
  name: 'SidebarItem'
})

const props = defineProps({
  item: { type: Object, required: true },
  basePath: { type: String, default: '' }
})

const onlyOneChild = ref<any>(null)

function hasOneShowingChild(children: any[] = [], parent: any) {
  const showingChildren = children.filter((item: any) => {
    if (item.meta?.hidden) {
      return false
    } else {
      onlyOneChild.value = item
      return true
    }
  })

  if (showingChildren.length === 1) {
    return true
  }

  if (showingChildren.length === 0) {
    onlyOneChild.value = { ...parent, path: '', noShowingChildren: true }
    return true
  }

  return false
}

function resolvePath(routePath: string) {
  if (isExternal(routePath)) {
    return routePath
  }
  if (isExternal(props.basePath)) {
    return props.basePath
  }
  
  const separator = '/'
  const parent = props.basePath.endsWith(separator) ? props.basePath.slice(0, -1) : props.basePath
  const child = routePath.startsWith(separator) ? routePath.slice(1) : routePath
  
  if (!parent && !child) return separator // root
  if (!parent) return separator + child
  if (!child) return parent
  return parent + separator + child
}

function isExternal(path: string) {
  return /^(https?:|mailto:|tel:)/.test(path)
}

function joinPath(parent: string, child: string) {
  const sep = '/'
  const p = parent.endsWith(sep) ? parent.slice(0, -1) : parent
  const c = child.startsWith(sep) ? child.slice(1) : child
  if (!p && !c) return sep
  if (!p) return sep + c
  if (!c) return p
  return p + sep + c
}

function getIndexPath(route: any) {
  const parentResolved = resolvePath(route.path)
  if (onlyOneChild.value?.noShowingChildren) return parentResolved
  return joinPath(parentResolved, onlyOneChild.value?.path || '')
}
const router = useRouter()
function onTitleClick(route: any) {
  const target = resolvePath(route.path)
  router.push(target)
}
</script>
