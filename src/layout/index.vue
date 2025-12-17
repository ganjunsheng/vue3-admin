<template>
  <div class="app-wrapper">
    <Sidebar class="sidebar-container" :class="{ 'hide-sidebar': !appStore.sidebar.opened }" />
    <div class="main-container">
      <Header />
      <Main />
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from './components/Sidebar/index.vue'
import Header from './components/Header/index.vue'
import Main from './components/Main/index.vue'
import { useAppStore } from '@/store/modules/app'

const appStore = useAppStore()
</script>

<style scoped>
.app-wrapper {
  display: flex;
  width: 100%;
  height: 100%;
}
.sidebar-container {
  width: 200px;
  height: 100%;
  background-color: #304156;
  color: #fff;
  flex-shrink: 0;
  transition: width 0.28s;
}
.sidebar-container.hide-sidebar {
  width: 64px;
}
.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
  min-width: 0;
}
</style>
