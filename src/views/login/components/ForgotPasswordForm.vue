<template>
  <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
    <el-form-item :label="$t('login.username')" prop="username">
      <el-input v-model="form.username" placeholder="请输入用户名" />
    </el-form-item>
    <el-form-item :label="$t('login.newPassword')" prop="newPassword">
      <el-input v-model="form.newPassword" type="password" placeholder="以字母开头，长度在6~18之间，包含字母、数字和特殊符号" />
      <PasswordStrength :password="form.newPassword" />
    </el-form-item>
    <el-form-item :label="$t('login.confirmNewPassword')" prop="confirmNewPassword">
      <el-input v-model="form.confirmNewPassword" type="password" placeholder="请再次输入新密码" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="onSubmit" :loading="loading" class="submit-btn">{{ $t('login.resetBtn') }}</el-button>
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

const form = reactive({
  username: '',
  newPassword: '',
  confirmNewPassword: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { validator: (_: any, value: string, callback: any) => { if (!value) return callback(); const ok = /^(?=^[A-Za-z])(?=.{6,18}$)(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9])[\x21-\x7E]+$/.test(value); ok ? callback() : callback(new Error('以字母开头，长度6~18，需包含字母、数字和符号')); }, trigger: 'blur' }
  ],
  confirmNewPassword: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    { validator: (_: any, value: string, callback: any) => { value === form.newPassword ? callback() : callback(new Error('两次输入密码不一致')) }, trigger: 'blur' }
  ]
}

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true
      try {
        ElMessage.success('密码重置成功')
        emit('success')
      } catch (error) {
        console.error(error)
        ElMessage.error('密码重置失败')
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
