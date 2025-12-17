import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebar = ref({
    opened: true,
  })
  const keepAliveInclude = ref<string[]>(['Dashboard', 'Personal'])
  const keepAliveExclude = ref<string[]>(['Login'])

  function toggleSidebar() {
    sidebar.value.opened = !sidebar.value.opened
  }

  function closeSidebar() {
    sidebar.value.opened = false
  }

  return {
    sidebar,
    keepAliveInclude,
    keepAliveExclude,
    toggleSidebar,
    closeSidebar,
  }
})
