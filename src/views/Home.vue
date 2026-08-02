<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { ArrowRight, AlertCircle, X, Award, Users, Clock } from 'lucide-vue-next';
import HeroSection from '../components/HeroSection.vue';
import SearchFilter from '../components/SearchFilter.vue';
import CategoryGrid from '../components/CategoryGrid.vue';
import BentoGrid from '../components/BentoGrid.vue';
import VehicleCardSkeleton from '../components/VehicleCardSkeleton.vue';
import Services from '../components/Services.vue';
import Partners from '../components/Partners.vue';
import LeadModal from '../components/LeadModal.vue';
import BannerAd from '../components/BannerAd.vue';
import { vehicleService, type Vehicle } from '../services/api';

const vehicles = ref<Vehicle[]>([]);
const selectedVehicle = ref<Vehicle | null>(null);
const isModalOpen = ref(false);
const loading = ref(true);
const error = ref<string | null>(null);

const fetchVehicles = async () => {
  loading.value = true;
  error.value = null;
  try {
    const data = await vehicleService.getAll();
    vehicles.value = data;
  } catch (err: any) {
    console.error('Erro ao buscar veículos:', err);
    error.value = 'Não foi possível carregar o estoque. Verifique se a API está online.';
  } finally {
    loading.value = false;
  }
};

onMounted(fetchVehicles);

const openModal = (vehicle: Vehicle) => {
  selectedVehicle.value = vehicle;
  isModalOpen.value = true;
};

// --- Busca e filtros ---
const query = ref('');
const make = ref('');
const maxPrice = ref<number | null>(null);
const selectedCategory = ref<string | null>(null);

const availableMakes = computed(() =>
  Array.from(new Set(vehicles.value.map((v) => v.make))).sort()
);

const filteredVehicles = computed(() => {
  return vehicles.value.filter((v) => {
    if (selectedCategory.value && v.bodyType !== selectedCategory.value) return false;
    if (make.value && v.make !== make.value) return false;
    if (maxPrice.value && v.price > maxPrice.value) return false;
    if (query.value) {
      const haystack = `${v.make} ${v.model} ${v.transmission} ${v.fuelType} ${v.bodyType}`.toLowerCase();
      if (!haystack.includes(query.value.toLowerCase())) return false;
    }
    return true;
  });
});

const hasActiveFilters = computed(
  () => Boolean(query.value || make.value || maxPrice.value || selectedCategory.value)
);

const scrollToStock = () => {
  document.getElementById('estoque')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const handleSearchSubmit = () => {
  scrollToStock();
};

const clearFilters = () => {
  query.value = '';
  make.value = '';
  maxPrice.value = null;
  selectedCategory.value = null;
};

watch(selectedCategory, (value) => {
  if (value) scrollToStock();
});

const stats = [
  { icon: Users, value: '12.000+', label: 'Clientes atendidos' },
  { icon: Award, value: '15 anos', label: 'De experiência no mercado' },
  { icon: Clock, value: '24h', label: 'Tempo médio de resposta' },
];
</script>

<template>
  <div>
    <HeroSection />

    <!-- Search Overlay -->
    <div class="relative z-20 -mt-16 sm:-mt-20 md:-mt-24 max-w-7xl mx-auto px-4">
      <SearchFilter
        v-model:query="query"
        v-model:make="make"
        v-model:max-price="maxPrice"
        :available-makes="availableMakes"
        @submit="handleSearchSubmit"
      />
    </div>

    <!-- Trust stats -->
    <section class="max-w-7xl mx-auto px-4 py-14">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="flex items-center gap-4 bg-white rounded-xl border border-zinc-100 shadow-soft p-5"
        >
          <div class="w-11 h-11 rounded-lg bg-red-50 text-brand-red flex items-center justify-center shrink-0">
            <component :is="stat.icon" :size="22" />
          </div>
          <div>
            <p class="text-lg font-bold text-zinc-900 leading-none">{{ stat.value }}</p>
            <p class="text-xs text-zinc-500 mt-1">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Promotion Banner -->
    <BannerAd
      title="Trilha da Conquista"
      subtitle="Taxas especiais para financiamento de veículos seminovos. Comece 2026 acelerando."
      cta="Simular Agora"
      image="https://www.mitsubishimotors.com.br/assets/img/models/l200-triton-gl/colors/solid-white.png"
    />

    <!-- Categories -->
    <section class="py-16 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 mb-8">
        <h2 class="text-2xl font-bold text-zinc-900 mb-1">O que você procura?</h2>
        <p class="text-zinc-500 text-sm">Encontre veículos por categoria</p>
      </div>
      <CategoryGrid v-model="selectedCategory" />
    </section>

    <!-- Main Inventory -->
    <section id="estoque" class="max-w-7xl mx-auto px-4 py-16 sm:py-24 border-t border-zinc-200">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h2 class="text-2xl font-bold text-zinc-900 mb-1">Carros em Destaque</h2>
          <p class="text-zinc-500 text-sm">
            <span v-if="!loading">{{ filteredVehicles.length }} veículo(s) encontrado(s) — </span>
            As melhores ofertas separadas para você
          </p>
        </div>
        <button
          v-if="hasActiveFilters"
          @click="clearFilters"
          class="text-zinc-500 font-bold text-sm flex items-center gap-2 hover:text-brand-red transition-colors"
        >
          <X :size="16" />
          Limpar filtros
        </button>
        <button
          v-else
          @click="fetchVehicles"
          class="text-brand-red font-bold text-sm flex items-center gap-2 hover:text-brand-redDark transition-colors"
        >
          Atualizar estoque
          <ArrowRight :size="16" />
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <VehicleCardSkeleton v-for="n in 8" :key="n" />
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-white border border-red-100 p-8 sm:p-12 text-center space-y-6 rounded-xl shadow-soft">
        <AlertCircle class="w-14 h-14 text-brand-red mx-auto" />
        <h3 class="text-xl font-bold text-zinc-900">{{ error }}</h3>
        <button @click="fetchVehicles" class="bg-brand-red text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-redDark transition-colors">
          Tentar Novamente
        </button>
      </div>

      <!-- Empty State: no stock at all -->
      <div v-else-if="vehicles.length === 0" class="py-20 text-center">
        <p class="text-xl font-bold text-zinc-300">Nenhum veículo disponível no momento.</p>
      </div>

      <!-- Empty State: filters returned nothing -->
      <div v-else-if="filteredVehicles.length === 0" class="py-20 text-center space-y-4">
        <p class="text-xl font-bold text-zinc-400">Nenhum veículo encontrado com esses filtros.</p>
        <button @click="clearFilters" class="text-brand-red font-bold text-sm hover:text-brand-redDark transition-colors">
          Limpar filtros e ver todo o estoque
        </button>
      </div>

      <BentoGrid v-else :vehicles="filteredVehicles" @select="openModal" />
    </section>

    <!-- Secondary Promo -->
    <div class="bg-white py-12 border-y border-zinc-200 my-16 sm:my-20">
      <BannerAd
        title="Venda seu Carro"
        subtitle="Avaliação online em 2 minutos. Pagamento à vista e segurança total na transação."
        cta="Quero Vender"
        image="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600"
        bgColor="bg-zinc-100 !text-black border-zinc-300"
        class="!py-0"
      />
    </div>

    <Services />
    <Partners />

    <LeadModal
      v-if="isModalOpen && selectedVehicle"
      :vehicle="selectedVehicle"
      @close="isModalOpen = false"
    />
  </div>
</template>
