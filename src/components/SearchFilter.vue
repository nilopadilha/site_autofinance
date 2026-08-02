<script setup lang="ts">
import { ref } from 'vue';
import { Search, CarFront, Bike, Wallet, ClipboardCheck, ChevronDown } from 'lucide-vue-next';

const props = defineProps<{
  availableMakes: string[];
}>();

const emit = defineEmits<{
  submit: [];
}>();

const query = defineModel<string>('query', { default: '' });
const make = defineModel<string>('make', { default: '' });
const maxPrice = defineModel<number | null>('maxPrice', { default: null });

const activeTab = ref<'comprar' | 'vender' | 'servicos'>('comprar');
const vehicleType = ref<'carros' | 'motos'>('carros');

const priceOptions = [
  { label: 'Qualquer valor', value: null },
  { label: 'Até R$ 50.000', value: 50000 },
  { label: 'Até R$ 100.000', value: 100000 },
  { label: 'Até R$ 150.000', value: 150000 },
  { label: 'Até R$ 200.000', value: 200000 },
  { label: 'Acima de R$ 200.000', value: 999999999 },
];

const quickFilters: { label: string; make?: string; maxPrice?: number }[] = [
  { label: 'Automático' },
  { label: 'SUV' },
  { label: 'Até 60 mil', maxPrice: 60000 },
];

const applyQuickFilter = (filter: (typeof quickFilters)[number]) => {
  if (filter.maxPrice) maxPrice.value = filter.maxPrice;
  if (filter.make) make.value = filter.make;
  if (!filter.maxPrice && !filter.make) query.value = filter.label;
  emit('submit');
};

const handleSubmit = () => {
  emit('submit');
};
</script>

<template>
  <div class="w-full relative z-30">
    <div class="bg-white rounded-xl shadow-soft overflow-hidden">
      <!-- Tabs -->
      <div class="flex border-b border-zinc-100 bg-zinc-50/50">
        <button
          @click="activeTab = 'comprar'"
          :class="['flex-1 py-3 sm:py-4 font-bold text-xs sm:text-sm transition-all relative overflow-hidden',
          activeTab === 'comprar' ? 'text-brand-red bg-white' : 'text-zinc-500 hover:text-zinc-700']"
        >
          Comprar
          <div v-if="activeTab === 'comprar'" class="absolute bottom-0 left-0 w-full h-1 bg-brand-red"></div>
        </button>
        <button
          @click="activeTab = 'vender'"
          :class="['flex-1 py-3 sm:py-4 font-bold text-xs sm:text-sm transition-all relative overflow-hidden',
          activeTab === 'vender' ? 'text-brand-red bg-white' : 'text-zinc-500 hover:text-zinc-700']"
        >
          Vender
          <div v-if="activeTab === 'vender'" class="absolute bottom-0 left-0 w-full h-1 bg-brand-red"></div>
        </button>
        <button
          @click="activeTab = 'servicos'"
          :class="['flex-1 py-3 sm:py-4 font-bold text-xs sm:text-sm transition-all relative overflow-hidden',
          activeTab === 'servicos' ? 'text-brand-red bg-white' : 'text-zinc-500 hover:text-zinc-700']"
        >
          Serviços
          <div v-if="activeTab === 'servicos'" class="absolute bottom-0 left-0 w-full h-1 bg-brand-red"></div>
        </button>
      </div>

      <!-- Comprar -->
      <div v-if="activeTab === 'comprar'" class="p-4 sm:p-6 md:p-8">
        <div class="flex gap-6 mb-6">
          <button
            @click="vehicleType = 'carros'"
            :class="['flex items-center gap-2 font-bold text-sm transition-colors', vehicleType === 'carros' ? 'text-brand-red' : 'text-zinc-500 hover:text-zinc-700']"
          >
            <CarFront :size="20" />
            Carros
          </button>
          <button
            @click="vehicleType = 'motos'"
            :class="['flex items-center gap-2 font-bold text-sm transition-colors', vehicleType === 'motos' ? 'text-brand-red' : 'text-zinc-500 hover:text-zinc-700']"
          >
            <Bike :size="20" />
            Motos
          </button>
        </div>

        <form
          @submit.prevent="handleSubmit"
          class="flex flex-col md:flex-row border border-zinc-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-brand-red/20 focus-within:border-brand-red transition-all"
        >
          <div class="flex-grow flex items-center relative border-b md:border-b-0 md:border-r border-zinc-200 bg-white">
            <div class="pl-4 text-zinc-400">
              <Search :size="20" />
            </div>
            <input
              v-model="query"
              type="text"
              placeholder="Digite marca ou modelo do carro"
              class="w-full p-4 pl-3 text-zinc-800 focus:outline-none placeholder:font-normal placeholder:text-zinc-400 font-medium"
            />
          </div>

          <div class="flex-grow md:max-w-[220px] flex items-center relative bg-white border-b md:border-b-0 md:border-r border-zinc-200">
            <select
              v-model="make"
              class="w-full h-full p-4 pr-9 text-zinc-800 focus:outline-none font-medium bg-transparent appearance-none cursor-pointer"
              aria-label="Filtrar por marca"
            >
              <option value="">Todas as marcas</option>
              <option v-for="m in props.availableMakes" :key="m" :value="m">{{ m }}</option>
            </select>
            <ChevronDown :size="16" class="pointer-events-none absolute right-4 text-zinc-400" />
          </div>

          <div class="flex-grow md:max-w-[220px] flex items-center relative bg-white">
            <select
              :value="maxPrice ?? ''"
              @change="maxPrice = ($event.target as HTMLSelectElement).value ? Number(($event.target as HTMLSelectElement).value) : null"
              class="w-full h-full p-4 pr-9 text-zinc-800 focus:outline-none font-medium bg-transparent appearance-none cursor-pointer"
              aria-label="Filtrar por preço"
            >
              <option v-for="opt in priceOptions" :key="opt.label" :value="opt.value ?? ''">{{ opt.label }}</option>
            </select>
            <ChevronDown :size="16" class="pointer-events-none absolute right-4 text-zinc-400" />
          </div>

          <button type="submit" class="bg-brand-red text-white font-bold py-4 px-8 flex items-center justify-center hover:bg-brand-redDark transition-colors">
            Ver Ofertas
          </button>
        </form>

        <div class="flex flex-wrap items-center gap-3 mt-4 text-sm">
          <span class="font-medium text-zinc-400">Mais buscados:</span>
          <button
            v-for="filter in quickFilters"
            :key="filter.label"
            type="button"
            @click="applyQuickFilter(filter)"
            class="text-zinc-600 hover:text-brand-red transition-colors bg-zinc-100 hover:bg-red-50 px-3 py-1 rounded-full"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <!-- Vender -->
      <div v-else-if="activeTab === 'vender'" class="p-4 sm:p-6 md:p-8 text-center space-y-4">
        <h3 class="text-xl font-bold text-zinc-900">Quer vender seu veículo?</h3>
        <p class="text-zinc-500 text-sm max-w-md mx-auto">Avaliação online em minutos, com pagamento à vista e segurança total na transação.</p>
        <button class="bg-brand-red text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-redDark transition-colors">
          Avaliar meu carro
        </button>
      </div>

      <!-- Serviços -->
      <div v-else class="p-4 sm:p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href="#servicos" class="flex items-center gap-3 p-4 rounded-lg border border-zinc-200 hover:border-brand-red/40 hover:bg-red-50/40 transition-colors">
          <Wallet :size="22" class="text-brand-red shrink-0" />
          <div>
            <p class="font-bold text-zinc-800 text-sm">Financiamento</p>
            <p class="text-xs text-zinc-500">Simule sua taxa em minutos</p>
          </div>
        </a>
        <a href="#servicos" class="flex items-center gap-3 p-4 rounded-lg border border-zinc-200 hover:border-brand-red/40 hover:bg-red-50/40 transition-colors">
          <ClipboardCheck :size="22" class="text-brand-red shrink-0" />
          <div>
            <p class="font-bold text-zinc-800 text-sm">Vistoria Cautelar</p>
            <p class="text-xs text-zinc-500">Procedência 100% verificada</p>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>
