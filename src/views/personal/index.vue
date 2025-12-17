<template>
  <div class="profile">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>Personal Center</span>
        </div>
      </template>
      <div class="profile-body">
        <el-avatar :size="80" :src="userStore.userInfo.avatar" />
        <div class="info">
          <p>Username: {{ userStore.userInfo.username }}</p>
          <p>Roles: {{ userStore.userInfo.roles.join(', ') }}</p>
        </div>
        <div class="actions">
          <el-button type="primary" @click="toDashboard">Go Dashboard</el-button>
          <el-button @click="logout">Logout</el-button>
        </div>
      </div>
    </el-card>
  </div>
  
</template>

<script setup lang="ts">
defineOptions({ name: 'Personal' })
import { useUserStore } from '@/store/modules/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

function logout() {
  userStore.logout()
  router.push('/login')
}

function toDashboard() {
  router.push('/dashboard')
}
</script>

<style scoped>
.profile {
  max-width: 800px;
  margin: 0 auto;
}
.profile-body {
  display: flex;
  align-items: center;
  gap: 24px;
}
.actions {
  margin-left: auto;
}
</style>
