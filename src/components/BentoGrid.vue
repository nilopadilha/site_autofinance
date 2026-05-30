<script setup lang="ts">
import VehicleCard from './VehicleCard.vue';

defineProps<{
  vehicles: any[]
}>();

defineEmits(['select']);
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
    <div 
      v-for="(vehicle, index) in vehicles" 
      :key="vehicle.id"
      :class="[
        'md:col-span-6 lg:col-span-4',
        index === 0 ? 'lg:col-span-8 lg:row-span-2' : '',
        index === 3 ? 'lg:col-span-6' : '',
        index === 4 ? 'lg:col-span-6' : ''
      ]"
    >
      <VehicleCard 
        :vehicle="vehicle" 
        :is-large="index === 0"
        @click="$emit('select', vehicle)"
      />
    </div>
  </div>
</template>
