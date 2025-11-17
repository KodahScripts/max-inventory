<template>
  <BButton variant="outline-secondary">
    <BContainer>
      <BRow align-h="between">
        <BCol cols="8">
          <BRow align-h="start">
            <BCol col>{{ vehicle.year }}</BCol>
            <BCol col>{{ vehicle.brand }}</BCol>
            <BCol col>{{ vehicle.model }}</BCol>
          </BRow>
        </BCol>
        <BCol col>
          <span col class="fs-5">$ {{ vehicle.price }}</span>
        </BCol>
      </BRow>
      <BRow> </BRow>
    </BContainer>
  </BButton>
</template>

<script setup lang="ts">
import { BButton, BContainer, BRow, BCol } from 'bootstrap-vue-next'
import { type Vehicle } from '../stores/inventory.ts'

const props = defineProps<{
  vehicle: Vehicle
}>()
</script>
