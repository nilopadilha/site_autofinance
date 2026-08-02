<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { AlertCircle, Loader2, Pencil, Plus, Trash2 } from 'lucide-vue-next';
import { vehicleService, type Vehicle } from '../services/api';

const vehicles = ref<Vehicle[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const deletingId = ref<string | null>(null);

const statusLabels: Record<Vehicle['status'], string> = {
  AVAILABLE: 'Disponível',
  RESERVED: 'Reservado',
  SOLD: 'Vendido',
};

const statusClasses: Record<Vehicle['status'], string> = {
  AVAILABLE: 'bg-success-soft text-success',
  RESERVED: 'bg-amber-50 text-amber-600',
  SOLD: 'bg-zinc-100 text-zinc-500',
};

const fetchVehicles = async () => {
  loading.value = true;
  error.value = null;
  try {
    vehicles.value = await vehicleService.getAll();
  } catch (err) {
    console.error('Erro ao buscar anúncios:', err);
    error.value = 'Não foi possível carregar os anúncios. Verifique se a API está online.';
  } finally {
    loading.value = false;
  }
};

onMounted(fetchVehicles);

const handleDelete = async (vehicle: Vehicle) => {
  const confirmed = window.confirm(`Excluir o anúncio "${vehicle.make} ${vehicle.model}"? Essa ação não pode ser desfeita.`);
  if (!confirmed) return;

  deletingId.value = vehicle.id;
  try {
    await vehicleService.remove(vehicle.id);
    vehicles.value = vehicles.value.filter((v) => v.id !== vehicle.id);
  } catch (err) {
    console.error('Erro ao excluir anúncio:', err);
    window.alert('Não foi possível excluir este anúncio. Tente novamente.');
  } finally {
    deletingId.value = null;
  }
};
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-12 sm:py-16">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold text-zinc-900">Gerenciar anúncios</h1>
        <p class="text-zinc-500 text-sm mt-1">
          <span v-if="!loading">{{ vehicles.length }} anúncio(s) cadastrado(s)</span>
          <span v-else>Carregando anúncios...</span>
        </p>
      </div>
      <router-link
        to="/anuncios/novo"
        class="flex items-center justify-center gap-2 bg-brand-red text-white px-5 py-3 rounded-lg font-bold text-sm hover:bg-brand-redDark transition-colors shadow-soft hover:shadow-soft-hover shrink-0"
      >
        <Plus :size="18" />
        Novo anúncio
      </router-link>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="bg-white rounded-xl border border-zinc-100 shadow-soft p-16 flex items-center justify-center">
      <Loader2 class="w-8 h-8 text-brand-red animate-spin" />
    </div>

    <!-- Error -->
    <div v-else-if="error" class="bg-white border border-red-100 p-10 text-center space-y-4 rounded-xl shadow-soft">
      <AlertCircle class="w-12 h-12 text-brand-red mx-auto" />
      <p class="text-zinc-700 font-semibold">{{ error }}</p>
      <button @click="fetchVehicles" class="bg-brand-red text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-brand-redDark transition-colors">
        Tentar novamente
      </button>
    </div>

    <!-- Empty -->
    <div v-else-if="vehicles.length === 0" class="bg-white border border-zinc-100 p-16 text-center space-y-4 rounded-xl shadow-soft">
      <p class="text-zinc-400 font-semibold">Nenhum anúncio cadastrado ainda.</p>
      <router-link to="/anuncios/novo" class="inline-block text-brand-red font-bold text-sm hover:text-brand-redDark transition-colors">
        Criar o primeiro anúncio
      </router-link>
    </div>

    <!-- List -->
    <div v-else class="space-y-3">
      <div
        v-for="vehicle in vehicles"
        :key="vehicle.id"
        class="bg-white rounded-xl border border-zinc-100 shadow-soft p-4 flex flex-col sm:flex-row sm:items-center gap-4"
      >
        <img
          :src="vehicle.images[0]"
          :alt="`${vehicle.make} ${vehicle.model}`"
          class="w-full sm:w-24 h-40 sm:h-16 object-cover rounded-lg border border-zinc-100 shrink-0"
        />

        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="font-bold text-zinc-900 truncate">{{ vehicle.make }} {{ vehicle.model }}</h3>
            <span :class="['text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0', statusClasses[vehicle.status]]">
              {{ statusLabels[vehicle.status] }}
            </span>
          </div>
          <p class="text-xs text-zinc-500 mt-0.5 truncate">
            {{ vehicle.year }} • {{ vehicle.mileage.toLocaleString('pt-BR') }} km • {{ vehicle.location }}
          </p>
        </div>

        <div class="text-left sm:text-right shrink-0">
          <p class="font-bold text-zinc-900">R$ {{ vehicle.price.toLocaleString('pt-BR') }}</p>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <router-link
            :to="`/anuncios/${vehicle.id}/editar`"
            class="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-500 hover:border-brand-red hover:text-brand-red transition-colors"
            aria-label="Editar anúncio"
          >
            <Pencil :size="16" />
          </router-link>
          <button
            @click="handleDelete(vehicle)"
            :disabled="deletingId === vehicle.id"
            class="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-500 hover:border-brand-red hover:text-brand-red transition-colors disabled:opacity-50"
            aria-label="Excluir anúncio"
          >
            <Loader2 v-if="deletingId === vehicle.id" :size="16" class="animate-spin" />
            <Trash2 v-else :size="16" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
