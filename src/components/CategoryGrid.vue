<script setup lang="ts">
import {
  Car,
  Bike,
  Zap,
  Trophy,
  Gem,
  History,
  Compass,
  LayoutGrid
} from 'lucide-vue-next';

const selected = defineModel<string | null>({ default: null });

const categories = [
  { name: 'SUV', icon: Compass },
  { name: 'Hatch', icon: Car },
  { name: 'Sedan', icon: LayoutGrid },
  { name: 'Picape', icon: Trophy },
  { name: 'Premium', icon: Gem },
  { name: 'Motos', icon: Bike },
  { name: 'Híbridos', icon: Zap },
  { name: 'Antigos', icon: History },
];

const toggle = (name: string) => {
  selected.value = selected.value === name ? null : name;
};
</script>

<template>
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
      <button
        v-for="cat in categories"
        :key="cat.name"
        @click="toggle(cat.name)"
        :aria-pressed="selected === cat.name"
        :class="[
          'flex flex-col items-center justify-center gap-3 py-6 px-4 rounded-xl border shadow-sm hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300 group',
          selected === cat.name
            ? 'bg-brand-red border-brand-red text-white'
            : 'bg-white border-zinc-100 hover:border-brand-red/30'
        ]"
      >
        <div :class="['mb-2 transition-transform duration-300 group-hover:scale-110', selected === cat.name ? 'text-white' : 'text-brand-red']">
          <component :is="cat.icon" :size="32" stroke-width="1.5" />
        </div>
        <span :class="['font-medium text-sm transition-colors', selected === cat.name ? 'text-white' : 'text-zinc-700 group-hover:text-brand-red']">
          {{ cat.name }}
        </span>
      </button>
    </div>
  </div>
</template>
