<script setup lang="ts">
import { ref } from 'vue';
import { X, Send, ShieldCheck, MessageCircle, AlertCircle, Loader2 } from 'lucide-vue-next';
import { leadService, type Vehicle } from '../services/api';

const props = defineProps<{
  vehicle: Vehicle
}>();

const emit = defineEmits(['close']);

const name = ref('');
const phone = ref('');
const loading = ref(false);
const error = ref<string | null>(null);

const handleSubmit = async () => {
  if (!name.value || !phone.value) {
    error.value = 'Por favor, preencha todos os campos.';
    return;
  }

  loading.value = true;
  error.value = null;
  try {
    const response = await leadService.submit({
      name: name.value,
      phone: phone.value,
      vehicleId: props.vehicle.id,
      origin: 'Site Principal'
    });

    // Redireciona para o WhatsApp gerado pelo backend
    if (response.whatsappLink) {
      window.location.href = response.whatsappLink;
    } else {
      throw new Error('Link do WhatsApp não recebido.');
    }
  } catch (err: any) {
    console.error('Erro ao enviar lead:', err);
    error.value = 'Ocorreu um erro ao processar sua solicitação. Tente novamente.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" @click="$emit('close')"></div>

    <div class="relative bg-white text-zinc-900 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-soft-hover animate-fade-in-up">
      <button
        @click="$emit('close')"
        aria-label="Fechar"
        class="absolute top-5 right-5 text-zinc-400 hover:text-zinc-700 transition-colors z-10"
      >
        <X :size="22" />
      </button>

      <div class="flex flex-col md:flex-row">
        <!-- Sidebar Info -->
        <div class="md:w-2/5 bg-zinc-50 p-6 sm:p-8 flex flex-col justify-between border-r border-zinc-100">
          <div class="space-y-6">
            <div class="w-11 h-11 bg-brand-red text-white rounded-lg flex items-center justify-center">
              <MessageCircle :size="22" />
            </div>
            <div class="space-y-1.5">
              <h3 class="text-xs font-bold uppercase tracking-wide text-zinc-400">Interesse no veículo</h3>
              <p class="text-xl font-bold leading-tight text-zinc-900">{{ vehicle.make }} <span class="text-brand-red">{{ vehicle.model }}</span></p>
            </div>
            <div class="pt-4 border-t border-zinc-200">
              <div class="flex items-center gap-2 text-xs font-semibold text-zinc-500">
                <ShieldCheck :size="15" class="text-success" />
                Dados protegidos conforme a LGPD
              </div>
            </div>
          </div>
          <div class="mt-8 hidden md:block" v-if="vehicle.images && vehicle.images.length > 0">
            <img :src="vehicle.images[0]" class="w-full h-32 object-cover rounded-lg" :alt="`${vehicle.make} ${vehicle.model}`" />
          </div>
        </div>

        <!-- Form Area -->
        <div class="md:w-3/5 p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
          <div class="space-y-2">
            <h2 class="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight">Fale com um especialista</h2>
            <p class="text-zinc-500 text-sm">Preencha os dados e vamos te chamar no WhatsApp em instantes.</p>
          </div>

          <div class="space-y-5">
            <!-- Error Feedback -->
            <div v-if="error" class="bg-red-50 border border-red-100 rounded-lg p-3.5 flex items-center gap-3">
              <AlertCircle class="text-brand-red shrink-0" :size="18" />
              <p class="text-xs font-semibold text-brand-red">{{ error }}</p>
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-zinc-500">Nome completo</label>
              <input
                v-model="name"
                type="text"
                placeholder="Seu nome aqui"
                class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
              />
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-zinc-500">WhatsApp</label>
              <input
                v-model="phone"
                type="tel"
                placeholder="(00) 00000-0000"
                class="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
              />
            </div>

            <button
              @click="handleSubmit"
              :disabled="loading"
              class="w-full bg-brand-red text-white py-3.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-brand-redDark transition-colors shadow-soft hover:shadow-soft-hover disabled:opacity-70"
            >
              <span v-if="!loading" class="flex items-center gap-2">
                Iniciar conversa
                <Send :size="16" />
              </span>
              <span v-else class="flex items-center gap-2">
                <Loader2 class="animate-spin" :size="16" />
                Processando...
              </span>
            </button>
          </div>

          <p class="text-[11px] text-zinc-400 text-center">
            Prometemos não enviar spam. Seus dados estão seguros conosco.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
