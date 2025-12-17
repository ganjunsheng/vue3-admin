<template>
  
  <div v-if="visible" class="strength-bar">
    <div class="segment weak" :class="{ active: level >= 1 }"></div>
    <div class="segment medium" :class="{ active: level >= 2 }"></div>
    <div class="segment strong" :class="{ active: level >= 3 }"></div>
  </div>
  <div v-if="visible && labelText" class="strength-single" :class="labelClass">{{ labelText }}</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ password: string }>()

function calcStrength(pwd: string) {
  const len = pwd.length
  const hasLower = /[a-z]/.test(pwd)
  const hasUpper = /[A-Z]/.test(pwd)
  const hasNumber = /\d/.test(pwd)
  const hasSpecial = /[^A-Za-z0-9]/.test(pwd)
  const categories = [hasLower, hasUpper, hasNumber, hasSpecial].filter(Boolean).length
  if (len >= 8 && categories >= 3) return 3
  if (len >= 6 && categories >= 2) return 2
  if (len > 0) return 1
  return 0
}

const level = computed(() => calcStrength(props.password || ''))
const visible = computed(() => !!(props.password && props.password.length))
const labelText = computed(() => (level.value === 1 ? '弱' : level.value === 2 ? '中' : level.value === 3 ? '强' : ''))
const labelClass = computed(() => (level.value === 1 ? 'weak' : level.value === 2 ? 'medium' : level.value === 3 ? 'strong' : ''))

</script>

<style scoped>
.strength-bar {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border: 1px solid #dcdfe6;
  border-radius: 12px;
  background: #fff;
  width: 130px;
  margin: 0;
  box-shadow: inset 0 0 0 1px #eee;
}
.segment {
  flex: 1 0 0;
  height: 14px;
  border-radius: 10px;
  background: #e5e7eb;
  transition: background-color 0.2s ease;
}
.segment.weak.active { background: #f56c6c; }
.segment.medium.active { background: #e6a23c; }
.segment.strong.active { background: #67c23a; }
.strength-single {
  font-size: 12px;
  margin-top: 4px;
  color: #606266;
}
.strength-single.weak { color: #f56c6c; }
.strength-single.medium { color: #e6a23c; }
.strength-single.strong { color: #67c23a; }
</style>
