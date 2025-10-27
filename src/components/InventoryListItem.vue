<template>
  <div class="container">
    <div class="left-col">
      <div class="title">
        <span>{{ vehicle.year }}</span> 
        <span>{{ vehicle.brand }}</span> 
        <span>{{ vehicle.model }}</span> 
      </div> 
      <div class="price">
        <span>$</span>
        <span>{{ vehicle.price }}</span>
      </div>
    </div>
    <div class="right-col">
      <DeleteVehicleButton :uid="vehicle.uid" />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { type Vehicle } from '../stores/inventory.ts'

  import DeleteVehicleButton from '../components/DeleteVehicleButton.vue'

  const props = defineProps<{
    vehicle: Vehicle
  }>()

</script>

<style scoped>
  .container {
    position: relative;
    top: 0;
    left: 0;
    margin: 0.3rem 0 0 0.3rem;
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 0.3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
  }

  .left-col {
    position: relative;
    top: 0;
    left: 0;
  }

  .title {
    display: flex;
    gap: 0.2rem;
    font-size: 1.2rem;
  }

  .right-col {
    position: relative;
    top: 0;
    left: 0;
    width: 1.5rem;
    height: 100%;
  }

  .price {
    font-size: 1.3rem;
    letter-spacing: 0.1rem;
  }
</style>
