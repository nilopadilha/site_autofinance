<script setup lang="ts">
import { ref } from 'vue';
import { X, Send, ShieldCheck, MessageCircle, AlertCircle } from 'lucide-vue-next';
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
    <div class="absolute inset-0 bg-black/60 backdrop-blur-md" @click="$emit('close')"></div>
    
    <div class="relative bg-white text-black w-full max-w-xl overflow-hidden shadow-[24px_24px_0px_0px_rgba(0,0,0,1)] border-2 border-black">
      <div class="absolute top-0 left-0 w-full h-2 bg-brand-red"></div>
      
      <button @click="$emit('close')" class="absolute top-6 right-6 text-zinc-300 hover:text-black transition-colors z-10">
        <X :size="28" />
      </button>

      <div class="flex flex-col md:flex-row h-full">
        <!-- Sidebar Info -->
        <div class="md:w-2/5 bg-zinc-50 p-8 flex flex-col justify-between border-r border-zinc-100">
          <div class="space-y-6">
            <div class="w-12 h-12 bg-black text-white flex items-center justify-center">
              <MessageCircle :size="24" />
            </div>
            <div class="space-y-2">
              <h3 class="text-xs font-black uppercase tracking-widest text-zinc-400">Interesse no Veículo</h3>
              <p class="text-2xl font-black uppercase italic leading-tight">{{ vehicle.make }} <span class="text-brand-red">{{ vehicle.model }}</span></p>
            </div>
            <div class="pt-4 border-t border-zinc-200">
              <div class="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase">
                <ShieldCheck :size="14" class="text-green-500" />
                Dados Protegidos
              </div>
            </div>
          </div>
          <div class="mt-8 hidden md:block" v-if="vehicle.images && vehicle.images.length > 0">
            <img :src="vehicle.images[0]" class="w-full h-32 object-cover border-2 border-black" />
          </div>
        </div>

        <!-- Form Area -->
        <div class="md:w-3/5 p-8 md:p-12 space-y-10">
          <div class="space-y-2">
            <h2 class="text-4xl font-black uppercase italic tracking-tighter leading-none">Consultoria <br/>Especializada</h2>
            <p class="text-zinc-500 text-sm font-medium">Preencha os dados e um de nossos especialistas entrará em contato.</p>
          </div>

          <div class="space-y-6">
            <!-- Error Feedback -->
            <div v-if="error" class="bg-red-50 border-l-4 border-brand-red p-4 flex items-center gap-3">
              <AlertCircle class="text-brand-red" :size="20" />
              <p class="text-xs font-bold text-brand-red uppercase">{{ error }}</p>
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-black uppercase tracking-widest text-zinc-400">Nome Completo</label>
              <input 
                v-model="name"
                type="text" 
                placeholder="Seu nome aqui"
                class="w-full bg-zinc-50 border-b-2 border-zinc-200 p-4 font-bold focus:outline-none focus:border-brand-red transition-all"
              />
            </div>

            <div class="space-y-1">
              <label class="text-[10px] font-black uppercase tracking-widest text-zinc-400">WhatsApp</label>
              <input 
                v-model="phone"
                type="tel" 
                placeholder="(00) 00000-0000"
                class="w-full bg-zinc-50 border-b-2 border-zinc-200 p-4 font-bold focus:outline-none focus:border-brand-red transition-all"
              />
            </div>

            <button 
              @click="handleSubmit"
              :disabled="loading"
              class="w-full bg-black text-white py-6 text-sm font-black uppercase italic tracking-widest flex items-center justify-center gap-4 hover:bg-brand-red transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"
            >
              <span v-if="!loading">Iniciar Conversa</span>
              <span v-else class="flex items-center gap-2">
                <Loader2 class="animate-spin" :size="18" />
                Processando...
              </span>
              <Send v-if="!loading" :size="18" />
            </button>
          </div>

          <p class="text-[9px] text-zinc-400 font-bold uppercase tracking-tighter text-center">
            Prometemos não enviar spam. Seus dados estão seguros conosco conforme a LGPD.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
