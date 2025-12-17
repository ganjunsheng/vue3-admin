<template>
  <el-form :model="form" :rules="rules" ref="formRef" label-width="90px">
    <el-form-item :label="$t('login.username')" prop="username">
      <el-input v-model="form.username" placeholder="请输入用户名" />
    </el-form-item>
    <el-form-item :label="$t('login.email')" prop="email">
      <el-input v-model="form.email" placeholder="请输入邮箱" />
    </el-form-item>
    <el-form-item :label="$t('login.password')" prop="password">
      <el-input v-model="form.password" type="password" placeholder="以字母开头，长度在6~18之间，包含字母、数字和特殊符号" />
      <PasswordStrength :password="form.password" />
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
  </el-form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PasswordStrength from './PasswordStrength.vue'

const emit = defineEmits(['success'])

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
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { validator: (_: any, value: string, callback: any) => { if (!value) return callback(); const ok = /^(?=^[A-Za-z])(?=.{6,18}$)(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9])[\x21-\x7E]+$/.test(value); ok ? callback() : callback(new Error('以字母开头，长度6~18，需包含字母、数字和符号')); }, trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: (_: any, value: string, callback: any) => { value === form.password ? callback() : callback(new Error('两次输入密码不一致')) }, trigger: 'blur' }
  ]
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
        emit('success')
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
.submit-btn {
  width: 100%;
}
.pwd-strength {
  margin-top: 6px;
  font-size: 12px;
}
.pwd-strength span { font-weight: 600; }
.pwd-strength.weak span { color: #f56c6c !important; }
.pwd-strength.medium span { color: #e6a23c !important; }
.pwd-strength.strong span { color: #67c23a !important; }
</style>
