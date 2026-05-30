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
</script>

<template>
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
      <button 
        v-for="cat in categories" 
        :key="cat.name"
        class="flex flex-col items-center justify-center gap-4 p-8 bg-white border border-zinc-200 group transition-all duration-300 hover:border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1"
      >
        <div class="w-12 h-12 flex items-center justify-center bg-zinc-50 rounded-full group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
          <component :is="cat.icon" :size="24" stroke-width="2.5" />
        </div>
        <span class="font-black uppercase text-[10px] tracking-[0.2em] text-zinc-400 group-hover:text-black transition-colors">{{ cat.name }}</span>
      </button>
    </div>
  </div>
</template>
