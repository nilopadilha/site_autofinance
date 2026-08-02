<script setup lang="ts">
import VehicleCard from './VehicleCard.vue';
import type { Vehicle } from '../services/api';

defineProps<{
  vehicles: Vehicle[]
}>();

defineEmits<{
  select: [vehicle: Vehicle];
}>();
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    <div 
      v-for="vehicle in vehicles" 
      :key="vehicle.id"
    >
      <VehicleCard 
        :vehicle="vehicle" 
        @click="$emit('select', vehicle)"
      />
    </div>
  </div>
</template>
