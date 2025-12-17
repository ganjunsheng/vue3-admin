<template>
  <router-view v-slot="{ Component }">
    <template v-if="isKeepAlive">
      <keep-alive :include="includeList" :exclude="excludeList">
        <component :is="Component" :key="keepKey" />
      </keep-alive>
    </template>
    <template v-else>
      <component :is="Component" :key="routeKey" />
    </template>
  </router-view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/store/modules/app'

const route = useRoute()
const appStore = useAppStore()
const includeList = computed(() => appStore.keepAliveInclude)
const excludeList = computed(() => appStore.keepAliveExclude)
const lastMatched = computed(() => route.matched[route.matched.length - 1])
const isKeepAlive = computed(() => !!lastMatched.value?.meta?.keepAlive)
const keepKey = computed(() => (lastMatched.value?.name as string) || route.path)
const routeKey = computed(() => route.fullPath)
</script>

<style>
html, body, #app {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

/* no page transition */
</style>
