<template>
<div class="page-title">Inventory</div>
  <div class="page-content">
    <Container class="left-col">
      <div class="inventory-list">
        <div v-if="vehicles.length > 0">
          <InventoryListItem
            v-for="vehicle in vehicles"
            :vehicle="vehicle"
            :key="vehicle.uid"
            @click="selectedVehicle = vehicle"
          />
        </div>
        <div v-else>Add Inventory</div>
      </div>
    </Container>
    <Container class="right-col">
      <div v-if="selectedVehicle">
        <div class="vehicle-title">
          {{ selectedVehicle.year }} {{ selectedVehicle.brand }} {{ selectedVehicle.model }}
        </div>
        <div>VIN: {{ selectedVehicle.vin }}</div>
        <div>ODO: {{ selectedVehicle.odo }}</div>
        <div class="vehicle-price">$ {{ selectedVehicle.price }}</div>
      </div>
      <div v-else>Select A Vechile</div>
    </Container>
  </div>
</template>

<script setup lang="ts">
import { ref, type Ref } from 'vue'
import { storeToRefs } from 'pinia'

import { useInventoryStore } from '../stores/inventory.ts'

import Container from '../components/Container.vue'
import InventoryListItem from '../components/InventoryListItem.vue'
import DeleteVehicleButton from '../components/DeleteVehicleButton.vue'

const inventoryStore = useInventoryStore()
const { vehicles, selectedVehicle } = storeToRefs(inventoryStore)
</script>

<style scoped>
.page-title {
  font-size: 3rem;
}

.page-content {
  position: relative;
  top: 2rem;
  left: 0;
  display: flex;
  max-width: 95vw;
  height: 85vh;
}

.left-col {
  position: relative;
  top: 0;
  left: 0;
  width: 16rem;
  height: 100%;
  border: 1px solid #ccc;
  border-radius: 1rem;
}
.right-col {
  position: relative;
  top: 0;
  left: 4rem;
  height: 100%;
  width: 100%;
}

.vehicle-title {
  font-size: 1.5rem;
}
.vehicle-price {
  font-size: 2rem;
}
</style>
