<template>
  <div class="header-container">
    <div class="left">
      <el-icon class="hamburger" @click="toggleSidebar">
        <component :is="appStore.sidebar.opened ? 'Fold' : 'Expand'" />
      </el-icon>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/' }">{{ $t('route.home') }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ $t(route.meta.title as string) }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="right">
      <el-dropdown trigger="click" @command="handleLanguageCommand" style="margin-right: 20px; cursor: pointer;">
        <span class="el-dropdown-link">
          {{ locale === 'zh-cn' ? '中文' : 'English' }}
          <el-icon class="el-icon--right"><arrow-down /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="zh-cn" :disabled="locale === 'zh-cn'">中文</el-dropdown-item>
            <el-dropdown-item command="en" :disabled="locale === 'en'">English</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <el-dropdown trigger="click" @command="handleCommand">
        <span class="el-dropdown-link">
          {{ userStore.userInfo.username || $t('common.user') }}
          <el-icon class="el-icon--right"><arrow-down /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">{{ $t('route.profile') }}</el-dropdown-item>
            <el-dropdown-item command="logout" divided>{{ $t('route.logout') }}</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { useAppStore } from '@/store/modules/app'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const appStore = useAppStore()
const { locale } = useI18n()

function toggleSidebar() {
  appStore.toggleSidebar()
}

function handleLanguageCommand(lang: string) {
  locale.value = lang
}

function handleCommand(command: string) {
  if (command === 'logout') {
    userStore.logout()
    router.push('/login')
  } else if (command === 'profile') {
    router.push('/personal/index')
  }
}
</script>

<style scoped>
.header-container {
  height: 50px;
  border-bottom: 1px solid #dcdfe6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background-color: #fff;
}
.left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.hamburger {
  font-size: 20px;
  cursor: pointer;
  color: #000;
}
.el-dropdown-link {
  cursor: pointer;
  display: flex;
  align-items: center;
}
</style>
