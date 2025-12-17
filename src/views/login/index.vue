<template>
  <div class="login-container">
    <div class="login-box">
      <div class="brand">
        <el-avatar :size="48" src="https://avatars.githubusercontent.com/u/6128107?s=200&v=4" />
        <div class="brand-text">
          <h1>{{ appTitle }}</h1>
          <p>{{ $t('login.subtitle') }}</p>
        </div>
      </div>
      <el-card class="login-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <span>{{ $t('login.title') }}</span>
          </div>
        </template>
        <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
          <el-form-item :label="$t('login.username')" prop="username">
            <el-input v-model="form.username" placeholder="admin" />
          </el-form-item>
          <el-form-item :label="$t('login.password')" prop="password">
            <el-input v-model="form.password" type="password" show-password placeholder="Admin123" />
          </el-form-item>
          <div class="form-extra">
            <el-checkbox v-model="remember">{{ $t('login.rememberMe') }}</el-checkbox>
            <el-link type="primary" :underline="false" @click="openForgot">{{ $t('login.forgotPassword') }}</el-link>
          </div>
          <el-form-item>
            <el-button type="primary" @click="onSubmit" :loading="loading" class="submit-btn">{{ $t('login.loginBtn') }}</el-button>
          </el-form-item>
          <div class="switch-line">
            <span>{{ $t('login.toRegisterTip') }}</span>
            <el-link type="primary" :underline="false" @click="openRegister">{{ $t('login.toRegister') }}</el-link>
          </div>
        </el-form>
      </el-card>
      <el-dialog v-model="showRegister" width="520px" destroy-on-close>
        <template #header>
          <div class="dialog-title">{{ $t('login.registerTitle') }}</div>
        </template>
        <RegisterForm @success="onRegisterSuccess" />
      </el-dialog>
      <el-dialog v-model="showForgot" width="500px" destroy-on-close>
        <template #header>
          <div class="dialog-title">{{ $t('login.forgotTitle') }}</div>
        </template>
        <ForgotPasswordForm @success="onForgotSuccess" />
      </el-dialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { ElMessage } from 'element-plus'
import RegisterForm from './components/RegisterForm.vue'
import ForgotPasswordForm from './components/ForgotPasswordForm.vue'
const appTitle = import.meta.env.VITE_APP_TITLE || '管理系统'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref()
const loading = ref(false)

const form = reactive({
  username: '',
  password: ''
})
const remember = ref(true)
const showRegister = ref(false)
const showForgot = ref(false)

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { validator: (_: any, value: string, callback: any) => { if (!value) return callback(); const ok = /^[\x21-\x7E]+$/.test(value); ok ? callback() : callback(new Error('仅支持英文大小写、数字和常用符号')); }, trigger: 'blur' }
  ]
}

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true
      try {
        await userStore.login(form)
        await userStore.getUserInfo()
        ElMessage.success('登录成功')
        router.push('/')
      } catch (error) {
        console.error(error)
        ElMessage.error('登录失败')
      } finally {
        loading.value = false
      }
    }
  })
}

function openRegister() {
  showRegister.value = true
}
function openForgot() {
  showForgot.value = true
}
function onRegisterSuccess() {
  showRegister.value = false
}
function onForgotSuccess() {
  showForgot.value = false
}
</script>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: radial-gradient(ellipse at top left, #2d3a4b 0%, #1f2d3d 50%, #0d1b2a 100%);
}
.login-box {
  width: 420px;
}
.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #fff;
  margin-bottom: 16px;
}
.brand-text {
  text-align: center;
}
.brand-text h1 {
  margin: 0;
  font-size: 24px;
}
.brand-text p {
  margin: 4px 0 0;
  font-size: 14px;
  opacity: 0.8;
}
.login-card {
  width: 100%;
}
.card-header {
  display: flex;
  justify-content: center;
}
.card-header span {
  font-weight: 700;
  font-size: 22px;
}
.dialog-title {
  text-align: center;
  font-weight: 600;
  font-size: 18px;
  color: #000;
}
/* ensure dialog body text is black */
:deep(.el-dialog__body) {
  color: #000;
}
:deep(.el-form-item__label) {
  color: #000;
}
.submit-btn {
  width: 100%;
}
.form-extra {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.switch-line {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: -8px;
  font-size: 12px;
}
</style>
