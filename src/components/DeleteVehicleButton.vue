<template>
  <div class="delete-btn" @click="deleteVehicle(uid)">
    <Trash color="red" size="22" />
  </div>
</template>

<script setup lang="ts">
  import { Trash } from 'lucide-vue-next'

  import { useInventoryStore } from '../stores/inventory.ts'

  const props = defineProps<{
    uid: string;
  }>()

  const inventoryStore = useInventoryStore()
  const { deleteVehicle } = inventoryStore
</script>

<style scoped>
  .delete-btn {
    text-align: center;
  }
</style>
