<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { AlertCircle, ImagePlus, Loader2, Save, X } from 'lucide-vue-next';
import { BODY_TYPES, vehicleService, type BodyType, type VehicleStatus } from '../services/api';

const props = defineProps<{ id?: string }>();
const router = useRouter();

const isEditMode = computed(() => Boolean(props.id));

const form = reactive({
  make: '',
  model: '',
  year: new Date().getFullYear(),
  price: 0,
  mileage: 0,
  fuelType: 'Flex',
  transmission: 'Automático',
  color: '',
  description: '',
  status: 'AVAILABLE' as VehicleStatus,
  bodyType: 'Hatch' as BodyType,
  location: '',
  highlightsText: '',
});

const existingImages = ref<string[]>([]);
const newImageFiles = ref<File[]>([]);
const newImagePreviews = ref<string[]>([]);

const loading = ref(false);
const loadingVehicle = ref(false);
const error = ref<string | null>(null);
const success = ref(false);

const fuelOptions = ['Flex', 'Gasolina', 'Diesel', 'Elétrico', 'Híbrido', 'GNV'];
const transmissionOptions = ['Manual', 'Automático', 'CVT', 'Automatizado'];
const statusOptions: { value: VehicleStatus; label: string }[] = [
  { value: 'AVAILABLE', label: 'Disponível' },
  { value: 'RESERVED', label: 'Reservado' },
  { value: 'SOLD', label: 'Vendido' },
];

const loadVehicle = async () => {
  if (!props.id) return;
  loadingVehicle.value = true;
  error.value = null;
  try {
    const vehicle = await vehicleService.getById(props.id);
    form.make = vehicle.make;
    form.model = vehicle.model;
    form.year = vehicle.year;
    form.price = vehicle.price;
    form.mileage = vehicle.mileage;
    form.fuelType = vehicle.fuelType;
    form.transmission = vehicle.transmission;
    form.color = vehicle.color;
    form.description = vehicle.description;
    form.status = vehicle.status;
    form.bodyType = vehicle.bodyType;
    form.location = vehicle.location;
    form.highlightsText = vehicle.highlights?.join(', ') || '';
    existingImages.value = vehicle.images || [];
  } catch (err) {
    console.error('Erro ao carregar veículo:', err);
    error.value = 'Não foi possível carregar os dados deste anúncio.';
  } finally {
    loadingVehicle.value = false;
  }
};

onMounted(loadVehicle);

const handleFileSelect = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files || []);
  files.forEach((file) => {
    newImageFiles.value.push(file);
    newImagePreviews.value.push(URL.createObjectURL(file));
  });
  input.value = '';
};

const removeNewImage = (index: number) => {
  URL.revokeObjectURL(newImagePreviews.value[index]);
  newImagePreviews.value.splice(index, 1);
  newImageFiles.value.splice(index, 1);
};

const highlights = computed(() =>
  form.highlightsText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
);

const handleSubmit = async () => {
  error.value = null;

  if (!isEditMode.value && newImageFiles.value.length === 0) {
    error.value = 'Envie ao menos uma foto do veículo.';
    return;
  }

  loading.value = true;
  try {
    const payload = {
      make: form.make,
      model: form.model,
      year: Number(form.year),
      price: Number(form.price),
      mileage: Number(form.mileage),
      fuelType: form.fuelType,
      transmission: form.transmission,
      color: form.color,
      description: form.description,
      status: form.status,
      bodyType: form.bodyType,
      location: form.location,
      highlights: highlights.value,
      images: newImageFiles.value,
    };

    if (isEditMode.value && props.id) {
      await vehicleService.update(props.id, payload);
    } else {
      await vehicleService.create(payload);
    }

    success.value = true;
    setTimeout(() => router.push('/anuncios'), 900);
  } catch (err: any) {
    console.error('Erro ao salvar anúncio:', err);
    error.value =
      err?.response?.data?.message || 'Não foi possível salvar o anúncio. Verifique os dados e tente novamente.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-12 sm:py-16">
    <div class="mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold text-zinc-900">
        {{ isEditMode ? 'Editar anúncio' : 'Novo anúncio de veículo' }}
      </h1>
      <p class="text-zinc-500 text-sm mt-1">
        Preencha os dados do veículo para {{ isEditMode ? 'atualizar' : 'publicar' }} o anúncio no site.
      </p>
    </div>

    <div v-if="loadingVehicle" class="bg-white rounded-xl border border-zinc-100 shadow-soft p-12 flex items-center justify-center">
      <Loader2 class="w-8 h-8 text-brand-red animate-spin" />
    </div>

    <form v-else @submit.prevent="handleSubmit" class="space-y-6">
      <div v-if="error" class="bg-red-50 border border-red-100 rounded-lg p-4 flex items-center gap-3">
        <AlertCircle class="text-brand-red shrink-0" :size="20" />
        <p class="text-sm font-semibold text-brand-red">{{ error }}</p>
      </div>

      <div v-if="success" class="bg-success-soft border border-success/20 rounded-lg p-4 flex items-center gap-3">
        <Save class="text-success shrink-0" :size="20" />
        <p class="text-sm font-semibold text-success">Anúncio salvo com sucesso! Redirecionando...</p>
      </div>

      <!-- Dados do veículo -->
      <section class="bg-white rounded-xl border border-zinc-100 shadow-soft p-6 sm:p-8 space-y-5">
        <h2 class="text-lg font-bold text-zinc-900">Dados do veículo</h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Marca</label>
            <input v-model="form.make" required type="text" placeholder="Ex: Toyota" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Modelo</label>
            <input v-model="form.model" required type="text" placeholder="Ex: Corolla XEi 2.0" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Ano</label>
            <input v-model.number="form.year" required type="number" min="1950" :max="2100" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Cor</label>
            <input v-model="form.color" required type="text" placeholder="Ex: Prata Ice" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Preço (R$)</label>
            <input v-model.number="form.price" required type="number" min="0" step="100" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Quilometragem</label>
            <input v-model.number="form.mileage" required type="number" min="0" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Combustível</label>
            <select v-model="form.fuelType" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all">
              <option v-for="opt in fuelOptions" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Câmbio</label>
            <select v-model="form.transmission" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all">
              <option v-for="opt in transmissionOptions" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Categoria</label>
            <select v-model="form.bodyType" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all">
              <option v-for="opt in BODY_TYPES" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-zinc-500">Status</label>
            <select v-model="form.status" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all">
              <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
            </select>
          </div>

          <div class="space-y-1.5 sm:col-span-2">
            <label class="text-xs font-semibold text-zinc-500">Localização</label>
            <input v-model="form.location" required type="text" placeholder="Ex: São Paulo, SP" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>

          <div class="space-y-1.5 sm:col-span-2">
            <label class="text-xs font-semibold text-zinc-500">Destaques (separados por vírgula)</label>
            <input v-model="form.highlightsText" type="text" placeholder="Ex: Único dono, IPVA pago, Revisado" class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" />
          </div>
        </div>
      </section>

      <!-- Descrição -->
      <section class="bg-white rounded-xl border border-zinc-100 shadow-soft p-6 sm:p-8 space-y-3">
        <h2 class="text-lg font-bold text-zinc-900">Descrição</h2>
        <textarea
          v-model="form.description"
          required
          rows="5"
          placeholder="Conte os principais diferenciais do veículo: estado de conservação, histórico, itens de série..."
          class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all resize-none"
        ></textarea>
      </section>

      <!-- Fotos -->
      <section class="bg-white rounded-xl border border-zinc-100 shadow-soft p-6 sm:p-8 space-y-4">
        <div>
          <h2 class="text-lg font-bold text-zinc-900">Fotos</h2>
          <p class="text-xs text-zinc-500 mt-1">
            {{ isEditMode ? 'Enviar novas fotos substitui todas as fotos atuais deste anúncio.' : 'Envie ao menos uma foto do veículo.' }}
          </p>
        </div>

        <div v-if="isEditMode && existingImages.length && newImagePreviews.length === 0" class="space-y-2">
          <p class="text-xs font-semibold text-zinc-500">Fotos atuais</p>
          <div class="grid grid-cols-3 sm:grid-cols-4 gap-3">
            <img
              v-for="(img, i) in existingImages"
              :key="i"
              :src="img"
              class="w-full aspect-square object-cover rounded-lg border border-zinc-200"
              alt="Foto atual do veículo"
            />
          </div>
        </div>

        <div v-if="newImagePreviews.length" class="grid grid-cols-3 sm:grid-cols-4 gap-3">
          <div v-for="(preview, i) in newImagePreviews" :key="preview" class="relative group">
            <img :src="preview" class="w-full aspect-square object-cover rounded-lg border border-zinc-200" alt="Nova foto selecionada" />
            <button
              type="button"
              @click="removeNewImage(i)"
              class="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-zinc-900/70 text-white flex items-center justify-center hover:bg-brand-red transition-colors"
              aria-label="Remover foto"
            >
              <X :size="14" />
            </button>
          </div>
        </div>

        <label class="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-zinc-200 rounded-lg py-8 cursor-pointer hover:border-brand-red/40 hover:bg-red-50/30 transition-colors text-center">
          <ImagePlus :size="28" class="text-zinc-400" />
          <span class="text-sm font-semibold text-zinc-600">Clique para selecionar fotos</span>
          <span class="text-xs text-zinc-400">PNG ou JPG, até 8MB cada</span>
          <input type="file" accept="image/*" multiple class="hidden" @change="handleFileSelect" />
        </label>
      </section>

      <!-- Ações -->
      <div class="flex flex-col sm:flex-row gap-3 justify-end">
        <router-link
          to="/anuncios"
          class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-sm border border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:text-zinc-800 transition-colors"
        >
          <X :size="16" />
          Cancelar
        </router-link>
        <button
          type="submit"
          :disabled="loading"
          class="flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-bold text-sm bg-brand-red text-white hover:bg-brand-redDark transition-colors shadow-soft hover:shadow-soft-hover disabled:opacity-70"
        >
          <Loader2 v-if="loading" :size="16" class="animate-spin" />
          <Save v-else :size="16" />
          {{ isEditMode ? 'Salvar alterações' : 'Publicar anúncio' }}
        </button>
      </div>
    </form>
  </div>
</template>
