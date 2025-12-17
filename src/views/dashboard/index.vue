<template>
  <div>
    <h1>Dashboard</h1>
    <p>Welcome, {{ userStore.userInfo.username }}</p>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'Dashboard' })
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
</script>
