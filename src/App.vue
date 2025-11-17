<template>
  <BApp>
    <BCard title="app" no-body>
      <BCardHeader header-tag="nav">
        <BNav card-header pills justify class="m-3 gap-3">
          <BNavItem
            v-for="page in pages"
            :key="`navLink=${page.name}`"
            :to="page.url"
            exact
            exact-active-class="active"
          >
            {{ displayName(page.name) }}
          </BNavItem>
          <BNavItem class="ms-auto">
            <DarkModeSwitch />
          </BNavItem>
        </BNav>
      </BCardHeader>
      <BCardBody>
        <BContainer>
          <RouterView />
        </BContainer>
      </BCardBody>
    </BCard>
  </BApp>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { BApp, BNav, BContainer, BNavItem } from 'bootstrap-vue-next'
import DarkModeSwitch from './components/DarkModeSwitch.vue'

const pages = ref([
  { url: '/', name: 'home' },
  { url: '/add', name: 'add-vehicle' },
])

function displayName(name: string): string {
  return name.replace('-', ' ').toUpperCase()
}
</script>
