<script setup lang="ts">
import { computed } from 'vue';
import { MapPin, Heart, ShieldCheck } from 'lucide-vue-next';
import { useFavoritesStore } from '../stores/favorites';
import type { Vehicle } from '../services/api';

const props = defineProps<{
  vehicle: Vehicle;
}>();

const favorites = useFavoritesStore();

const isFavorite = computed(() => favorites.isFavorite(props.vehicle.id));

const toggleFavorite = (event: MouseEvent) => {
  event.stopPropagation();
  favorites.toggle(props.vehicle.id);
};

// Estimativa simples de parcela (48x, taxa aproximada) apenas para referência visual.
const installment = computed(() => Math.round((props.vehicle.price * 1.25) / 48));

const statusLabel = computed(() => {
  if (props.vehicle.status === 'SOLD') return 'Vendido';
  if (props.vehicle.status === 'RESERVED') return 'Reservado';
  return null;
});
</script>

<template>
  <div
    class="bg-white h-full group cursor-pointer overflow-hidden flex flex-col rounded-xl border border-zinc-200 shadow-soft hover:shadow-card-lift hover:-translate-y-0.5 transition-all duration-300"
  >
    <!-- Imagem -->
    <div class="relative overflow-hidden aspect-[4/3]">
      <img
        :src="vehicle.images[0]"
        :alt="`${vehicle.make} ${vehicle.model}`"
        loading="lazy"
        :class="['w-full h-full object-cover group-hover:scale-105 transition-transform duration-500', statusLabel && 'opacity-70 grayscale-[30%]']"
      />

      <!-- Status overlay -->
      <div v-if="statusLabel" class="absolute inset-0 bg-zinc-900/40 flex items-center justify-center">
        <span class="bg-zinc-900 text-white text-sm font-bold uppercase tracking-wide px-4 py-1.5 rounded-full">
          {{ statusLabel }}
        </span>
      </div>

      <!-- Badges -->
      <div class="absolute bottom-3 left-3 flex flex-wrap gap-2">
        <span class="bg-zinc-900/80 backdrop-blur-sm text-white px-2 py-1 text-xs font-medium rounded">
          {{ vehicle.year }}
        </span>
      </div>

      <!-- Favorite -->
      <button
        @click="toggleFavorite"
        :aria-pressed="isFavorite"
        :aria-label="isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
        class="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-soft hover:scale-110 transition-transform"
      >
        <Heart :size="18" :class="isFavorite ? 'fill-brand-red text-brand-red' : 'text-zinc-500'" />
      </button>
    </div>

    <!-- Informações -->
    <div class="p-4 flex-grow flex flex-col justify-between gap-4">
      <div>
        <div class="text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wide">{{ vehicle.make }}</div>
        <h3 class="text-lg font-bold text-zinc-800 leading-tight group-hover:text-brand-red transition-colors line-clamp-2">
          {{ vehicle.model }}
        </h3>
        <div class="text-xs text-zinc-500 mt-1 line-clamp-1">
          {{ vehicle.transmission }} • {{ vehicle.fuelType }} • {{ vehicle.mileage.toLocaleString('pt-BR') }} km
        </div>

        <div v-if="vehicle.highlights?.length" class="flex flex-wrap gap-1.5 mt-2">
          <span
            v-for="tag in vehicle.highlights.slice(0, 2)"
            :key="tag"
            class="inline-flex items-center gap-1 bg-success-soft text-success text-[11px] font-semibold px-2 py-0.5 rounded-full"
          >
            <ShieldCheck :size="11" />
            {{ tag }}
          </span>
        </div>
      </div>

      <div>
        <div class="flex items-end justify-between mb-3">
          <div>
            <div class="text-2xl font-bold text-zinc-900 leading-none">
              R$ {{ vehicle.price.toLocaleString('pt-BR') }}
            </div>
            <div class="text-xs text-zinc-400 mt-1">ou 48x de R$ {{ installment.toLocaleString('pt-BR') }}</div>
          </div>
        </div>

        <div class="flex items-center justify-between text-xs text-zinc-500 border-t border-zinc-100 pt-3">
          <div class="flex items-center gap-1">
            <MapPin :size="14" />
            <span class="truncate max-w-[140px]">{{ vehicle.location }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
