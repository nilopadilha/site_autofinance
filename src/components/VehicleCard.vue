<script setup lang="ts">
import { Fuel, Gauge, Settings, Calendar, ArrowUpRight } from 'lucide-vue-next';

defineProps<{
  vehicle: any;
  isLarge?: boolean;
}>();
</script>

<template>
  <div class="bg-white h-full group cursor-pointer overflow-hidden flex flex-col border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(227,6,19,1)] hover:-translate-y-1 transition-all duration-300">
    <div class="relative overflow-hidden aspect-video" :class="{ 'aspect-[21/9]': isLarge }">
      <img 
        :src="vehicle.images[0]" 
        :alt="vehicle.model"
        class="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out"
      />
      <div class="absolute top-4 left-4 flex flex-col gap-2">
        <span class="bg-black text-white px-3 py-1 text-[10px] font-black uppercase border-2 border-white">
          {{ vehicle.year }}
        </span>
        <span v-if="vehicle.price > 1000000" class="bg-brand-red text-white px-3 py-1 text-[10px] font-black uppercase border-2 border-white">
          Coleção
        </span>
      </div>
      
      <!-- Overlay on Hover -->
      <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <div class="bg-white p-3 rounded-full scale-50 group-hover:scale-100 transition-transform duration-500">
          <ArrowUpRight :size="24" class="text-black" />
        </div>
      </div>
    </div>

    <div class="p-5 flex-grow flex flex-col justify-between">
      <div class="space-y-1">
        <div class="flex justify-between items-start">
          <span class="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{{ vehicle.make }}</span>
          <span class="text-[10px] font-black text-brand-red uppercase">Disponível</span>
        </div>
        <h3 class="text-2xl font-black text-black leading-tight uppercase italic group-hover:text-brand-red transition-colors">
          {{ vehicle.model }}
        </h3>
      </div>

      <div class="grid grid-cols-2 gap-4 my-6">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-zinc-50 flex items-center justify-center border border-zinc-200">
            <Calendar :size="14" class="text-zinc-400" />
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-zinc-400 font-bold uppercase">Ano</span>
            <span class="text-xs font-black">{{ vehicle.year }}</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-zinc-50 flex items-center justify-center border border-zinc-200">
            <Gauge :size="14" class="text-zinc-400" />
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-zinc-400 font-bold uppercase">KM</span>
            <span class="text-xs font-black">{{ vehicle.mileage.toLocaleString() }}</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-zinc-50 flex items-center justify-center border border-zinc-200">
            <Settings :size="14" class="text-zinc-400" />
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-zinc-400 font-bold uppercase">Câmbio</span>
            <span class="text-xs font-black truncate w-20">{{ vehicle.transmission }}</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-zinc-50 flex items-center justify-center border border-zinc-200">
            <Fuel :size="14" class="text-zinc-400" />
          </div>
          <div class="flex flex-col">
            <span class="text-[9px] text-zinc-400 font-bold uppercase">Combustível</span>
            <span class="text-xs font-black">{{ vehicle.fuelType }}</span>
          </div>
        </div>
      </div>

      <div class="flex justify-between items-center border-t border-zinc-100 pt-4">
        <div class="flex flex-col">
          <span class="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">Valor de Venda</span>
          <span class="text-2xl font-black text-black">
            <span class="text-xs mr-1">R$</span>{{ vehicle.price.toLocaleString('pt-BR') }}
          </span>
        </div>
        <div class="w-10 h-10 bg-black flex items-center justify-center text-white group-hover:bg-brand-red transition-colors">
          <ArrowUpRight :size="18" />
        </div>
      </div>
    </div>
  </div>
</template>
