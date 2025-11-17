<template>
  <ClientOnly>
    <BFormCheckbox v-model="isDarkMode" button @click="changeColor">
      Switch to {{ isDarkMode ? 'Light' : 'Dark' }}
    </BFormCheckbox>
  </ClientOnly>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { BButton, useColorMode } from 'bootstrap-vue-next'

const mode = useColorMode()

const isDarkMode = computed(() => {
  return mode.value === 'dark'
})

const changeColor = () => {
  mode.value = mode.value === 'dark' ? 'light' : 'dark'
}
</script>
