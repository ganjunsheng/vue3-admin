<template>
  <section class="app-main">
    <router-view />
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.app-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f0f2f5;
  box-sizing: border-box;
  min-height: 0;
  width: 100%;
}
/* fade-transform */

</style>
