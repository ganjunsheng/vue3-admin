<template>
  <div class="register-container">
    <div class="register-box">
      <el-card class="register-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <span>{{ $t('login.registerTitle') }}</span>
          </div>
        </template>
        <el-form :model="form" :rules="rules" ref="formRef" label-width="90px">
          <el-form-item :label="$t('login.username')" prop="username">
            <el-input v-model="form.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item :label="$t('login.email')" prop="email">
            <el-input v-model="form.email" placeholder="请输入邮箱" />
          </el-form-item>
          <el-form-item :label="$t('login.password')" prop="password">
            <el-input v-model="form.password" type="password" placeholder="请输入密码" />
          </el-form-item>
          <el-form-item :label="$t('login.confirmPassword')" prop="confirmPassword">
            <el-input v-model="form.confirmPassword" type="password" placeholder="请再次输入密码" />
          </el-form-item>
          <el-form-item>
            <el-checkbox v-model="agree">{{ $t('login.agreeClause') }}</el-checkbox>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSubmit" :loading="loading" class="submit-btn">{{ $t('login.registerBtn') }}</el-button>
          </el-form-item>
          <div class="switch-line">
            <span>{{ $t('login.goLogin') }}</span>
            <el-link type="primary" :underline="false" @click="toLogin">{{ $t('login.title') }}</el-link>
          </div>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref()
const loading = ref(false)
const agree = ref(true)

const form = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  email: [
    { validator: (_: any, value: string, callback: any) => { if (!value) return callback(); const re = /^[\w.!#$%&'*+/=?^_`{|}~-]+@[\w-]+(\.[\w-]+)+$/; re.test(value) ? callback() : callback(new Error('邮箱格式不正确')) }, trigger: ['blur', 'change'] }
  ],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }, { min: 6, message: '密码至少6位', trigger: 'blur' }],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: (_: any, value: string, callback: any) => { value === form.password ? callback() : callback(new Error('两次输入密码不一致')) }, trigger: 'blur' }
  ]
}

function toLogin() {
  router.push('/login')
}

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      if (!agree.value) {
        ElMessage.warning('请先阅读并同意用户协议')
        return
      }
      loading.value = true
      try {
        ElMessage.success('注册成功')
        router.push('/login')
      } catch (error) {
        console.error(error)
        ElMessage.error('注册失败')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped>
.register-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: radial-gradient(ellipse at top left, #2d3a4b 0%, #1f2d3d 50%, #0d1b2a 100%);
}
.register-box {
  width: 500px;
}
.register-card {
  width: 100%;
}
.submit-btn {
  width: 100%;
}
.switch-line {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: -8px;
}
</style>
