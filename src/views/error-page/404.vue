<template>
  <div class="not-found">
    <h1>404</h1>
    <p>Page not found</p>
    <el-button type="primary" @click="$router.push('/')">Back Home</el-button>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
}
h1 {
  font-size: 64px;
  margin: 0 0 16px;
}
</style>

