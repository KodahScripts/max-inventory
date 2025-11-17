<template>
  <div class="fs-5">Inventory</div>
  <BRow h-align="between">
    <BCol cols="4">
      <BRow v-if="vehicles.length > 0" v-for="vehicle in vehicles" :key="vehicle.uid" class="mb-2">
        <InventoryListItem :vehicle="vehicle" @click="selectedVehicle = vehicle" />
      </BRow>
    </BCol>
    <BCol col>
      <div v-if="selectedVehicle">
        <div class="vehicle-title">
          {{ selectedVehicle.year }} {{ selectedVehicle.brand }} {{ selectedVehicle.model }}
        </div>
        <div>VIN: {{ selectedVehicle.vin }}</div>
        <div>ODO: {{ selectedVehicle.odo }}</div>
        <div class="vehicle-price">$ {{ selectedVehicle.price }}</div>
      </div>
      <div v-else>Select A Vechile</div>
    </BCol>
  </BRow>
</template>

<script setup lang="ts">
import { ref, type Ref } from 'vue'
import { storeToRefs } from 'pinia'
import { BContainer, BRow, BCol } from 'bootstrap-vue-next'

import { useInventoryStore } from '../stores/inventory.ts'

import Container from '../components/Container.vue'
import InventoryListItem from '../components/InventoryListItem.vue'
import DeleteVehicleButton from '../components/DeleteVehicleButton.vue'

const inventoryStore = useInventoryStore()
const { vehicles, selectedVehicle } = storeToRefs(inventoryStore)
</script>
