<script setup lang="ts">
import { ref } from 'vue';
import { Search, MapPin, ChevronDown, CarFront, Bike } from 'lucide-vue-next';

const activeTab = ref('comprar');
const vehicleType = ref('carros');
</script>

<template>
  <div class="w-full relative z-30">
    <div class="bg-white border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <!-- Tabs -->
      <div class="flex border-b-2 border-zinc-100">
        <button 
          @click="activeTab = 'comprar'"
          :class="['flex-1 py-5 font-black uppercase italic tracking-tighter text-xl transition-all relative overflow-hidden', 
          activeTab === 'comprar' ? 'text-black' : 'text-zinc-300 hover:text-zinc-500']"
        >
          Comprar
          <div v-if="activeTab === 'comprar'" class="absolute bottom-0 left-0 w-full h-1 bg-brand-red"></div>
        </button>
        <button 
          @click="activeTab = 'vender'"
          :class="['flex-1 py-5 font-black uppercase italic tracking-tighter text-xl transition-all relative overflow-hidden', 
          activeTab === 'vender' ? 'text-black' : 'text-zinc-300 hover:text-zinc-500']"
        >
          Vender
          <div v-if="activeTab === 'vender'" class="absolute bottom-0 left-0 w-full h-1 bg-brand-red"></div>
        </button>
        <button 
          @click="activeTab = 'servicos'"
          :class="['flex-1 py-5 font-black uppercase italic tracking-tighter text-xl transition-all relative overflow-hidden', 
          activeTab === 'servicos' ? 'text-black' : 'text-zinc-300 hover:text-zinc-500']"
        >
          Serviços
          <div v-if="activeTab === 'servicos'" class="absolute bottom-0 left-0 w-full h-1 bg-brand-red"></div>
        </button>
      </div>

      <!-- Search Content -->
      <div class="p-8 space-y-8">
        <div class="flex gap-8">
          <button 
            @click="vehicleType = 'carros'"
            :class="['flex items-center gap-3 font-black uppercase text-xs tracking-widest transition-colors', vehicleType === 'carros' ? 'text-brand-red' : 'text-zinc-400']"
          >
            <CarFront :size="20" />
            Carros
          </button>
          <button 
            @click="vehicleType = 'motos'"
            :class="['flex items-center gap-3 font-black uppercase text-xs tracking-widest transition-colors', vehicleType === 'motos' ? 'text-brand-red' : 'text-zinc-400']"
          >
            <Bike :size="20" />
            Motos
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div class="md:col-span-6 lg:col-span-7 relative group">
            <div class="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-brand-red transition-colors">
              <Search :size="22" />
            </div>
            <input 
              type="text" 
              placeholder="Marca ou modelo do veículo..." 
              class="w-full bg-zinc-50 border-2 border-zinc-100 p-5 pl-14 font-bold focus:outline-none focus:border-black focus:bg-white transition-all text-lg"
            />
          </div>
          <div class="md:col-span-3 lg:col-span-3 relative group">
            <div class="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-brand-red transition-colors">
              <MapPin :size="22" />
            </div>
            <input 
              type="text" 
              placeholder="Localização" 
              class="w-full bg-zinc-50 border-2 border-zinc-100 p-5 pl-14 font-bold focus:outline-none focus:border-black focus:bg-white transition-all text-lg"
            />
          </div>
          <button class="md:col-span-3 lg:col-span-2 bg-black text-white font-black uppercase italic tracking-tighter text-lg hover:bg-brand-red transition-all py-5 px-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
            Explorar
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-6 pt-2">
          <span class="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-300">Sugestões:</span>
          <div class="flex flex-wrap gap-4">
            <a href="#" class="text-xs font-bold uppercase text-zinc-500 hover:text-brand-red transition-colors underline decoration-zinc-200 underline-offset-4 decoration-2">Blindados</a>
            <a href="#" class="text-xs font-bold uppercase text-zinc-500 hover:text-brand-red transition-colors underline decoration-zinc-200 underline-offset-4 decoration-2">Até 10.000km</a>
            <a href="#" class="text-xs font-bold uppercase text-zinc-500 hover:text-brand-red transition-colors underline decoration-zinc-200 underline-offset-4 decoration-2">IPVA Pago</a>
            <a href="#" class="text-xs font-bold uppercase text-zinc-500 hover:text-brand-red transition-colors underline decoration-zinc-200 underline-offset-4 decoration-2">Colecionáveis</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
