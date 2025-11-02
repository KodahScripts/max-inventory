<template>
  <div class="nav">
    <RouterLink to='/'>Home</RouterLink>
    <RouterLink to='/add'>Add</RouterLink>
  </div>
  <RouterView />
</template>

<script setup lang="ts">
  import { RouterLink, RouterView } from 'vue-router'
</script>

<style scoped>
.nav {
  position: relative;
  top: 0;
  left: 0;
  display: flex;
  justify-content: space-between;
}
</style>
