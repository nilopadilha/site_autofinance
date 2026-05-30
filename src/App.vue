<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Instagram, Facebook, Youtube, ArrowRight, AlertCircle, Loader2 } from 'lucide-vue-next';
import Navbar from './components/Navbar.vue';
import HeroSection from './components/HeroSection.vue';
import SearchFilter from './components/SearchFilter.vue';
import CategoryGrid from './components/CategoryGrid.vue';
import BentoGrid from './components/BentoGrid.vue';
import Services from './components/Services.vue';
import Partners from './components/Partners.vue';
import LeadModal from './components/LeadModal.vue';
import BannerAd from './components/BannerAd.vue';
import { vehicleService, type Vehicle } from './services/api';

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
    error.value = 'Não foi possível carregar o estoque. Verifique se o servidor está online.';
  } finally {
    loading.value = false;
  }
};

onMounted(fetchVehicles);

const openModal = (vehicle: Vehicle) => {
  selectedVehicle.value = vehicle;
  isModalOpen.value = true;
};
</script>

<template>
  <div class="min-h-screen bg-[#f8f8f8] font-inter text-black overflow-x-hidden">
    <Navbar />
    
    <main>
      <HeroSection />
      
      <!-- Search Overlay -->
      <div class="relative z-20 -mt-24 max-w-7xl mx-auto px-4">
        <SearchFilter />
      </div>

      <!-- Promotion Banner -->
      <BannerAd 
        title="Trilha da Conquista"
        subtitle="Taxas especiais para financiamento de veículos seminovos. Comece 2026 acelerando."
        cta="Simular Agora"
        image="https://www.mitsubishimotors.com.br/assets/img/models/l200-triton-gl/colors/solid-white.png"
      />

      <!-- Categories -->
      <section class="py-20">
        <div class="max-w-7xl mx-auto px-4 mb-10">
          <div class="flex items-center gap-4 mb-2">
            <div class="h-1 w-12 bg-brand-red"></div>
            <span class="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">Categorias Populares</span>
          </div>
          <h2 class="text-4xl font-black uppercase italic tracking-tighter">O que você procura?</h2>
        </div>
        <CategoryGrid />
      </section>

      <!-- Main Inventory -->
      <section id="estoque" class="max-w-7xl mx-auto px-4 py-24 border-t border-zinc-200">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <span class="bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-widest">Catálogo 2026</span>
              <span class="text-brand-red font-black text-[10px] uppercase tracking-widest">Disponibilidade Imediata</span>
            </div>
            <h2 class="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none">
              Nossa <span class="text-zinc-300">Garagem</span>
            </h2>
          </div>
          <button @click="fetchVehicles" class="bg-black text-white px-10 py-5 font-black uppercase italic flex items-center gap-4 hover:bg-brand-red transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]">
            Atualizar Estoque
            <ArrowRight :size="20" />
          </button>
        </div>
        
        <!-- Loading State -->
        <div v-if="loading" class="py-20 flex flex-col items-center justify-center gap-4">
          <Loader2 class="w-12 h-12 text-brand-red animate-spin" />
          <p class="font-black uppercase tracking-widest text-zinc-400">Carregando Máquinas...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="bg-white border-4 border-black p-12 text-center space-y-6 shadow-[12px_12px_0px_0px_rgba(227,6,19,0.1)]">
          <AlertCircle class="w-16 h-16 text-brand-red mx-auto" />
          <h3 class="text-3xl font-black uppercase italic tracking-tighter">{{ error }}</h3>
          <button @click="fetchVehicles" class="bg-black text-white px-8 py-4 font-black uppercase italic hover:bg-brand-red transition-all">
            Tentar Novamente
          </button>
        </div>

        <!-- Empty State -->
        <div v-else-if="vehicles.length === 0" class="py-20 text-center">
          <p class="text-2xl font-black uppercase italic text-zinc-300">Nenhum veículo disponível no momento.</p>
        </div>

        <BentoGrid v-else :vehicles="vehicles" @select="openModal" />
      </section>

      <!-- Secondary Promo -->
      <div class="bg-white py-12 border-y border-zinc-200 my-20">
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
    </main>

    <footer class="bg-white text-black py-24 px-4 mt-20 border-t-8 border-black">
      <!-- ... (footer content remains the same) -->
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div class="space-y-8">
          <img src="./assets/imagens/logo_autofinance.png" alt="Logo" class="h-10 w-auto" />
          <p class="text-zinc-500 text-sm leading-relaxed font-medium">
            Redefinindo a experiência de compra e venda de veículos premium com tecnologia, transparência e curadoria especializada.
          </p>
          <div class="flex gap-4">
            <a href="#" class="w-12 h-12 bg-zinc-50 flex items-center justify-center border-2 border-black hover:bg-brand-red hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
              <Instagram :size="20" />
            </a>
            <a href="#" class="w-12 h-12 bg-zinc-50 flex items-center justify-center border-2 border-black hover:bg-brand-red hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
              <Facebook :size="20" />
            </a>
            <a href="#" class="w-12 h-12 bg-zinc-50 flex items-center justify-center border-2 border-black hover:bg-brand-red hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
              <Youtube :size="20" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 class="font-black uppercase italic mb-8 text-xl tracking-tighter">Explorar</h4>
          <ul class="space-y-5 text-zinc-500 text-sm font-bold uppercase">
            <li><a href="#" class="hover:text-brand-red transition-colors flex items-center gap-2 group"><div class="w-0 group-hover:w-4 h-0.5 bg-brand-red transition-all"></div> Estoque Premium</a></li>
            <li><a href="#" class="hover:text-brand-red transition-colors flex items-center gap-2 group"><div class="w-0 group-hover:w-4 h-0.5 bg-brand-red transition-all"></div> Financiamento</a></li>
            <li><a href="#" class="hover:text-brand-red transition-colors flex items-center gap-2 group"><div class="w-0 group-hover:w-4 h-0.5 bg-brand-red transition-all"></div> Venda seu Carro</a></li>
            <li><a href="#" class="hover:text-brand-red transition-colors flex items-center gap-2 group"><div class="w-0 group-hover:w-4 h-0.5 bg-brand-red transition-all"></div> Blindagem</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-black uppercase italic mb-8 text-xl tracking-tighter">Empresa</h4>
          <ul class="space-y-5 text-zinc-500 text-sm font-bold uppercase">
            <li><a href="#" class="hover:text-brand-red transition-colors">Sobre a AutoFinance</a></li>
            <li><a href="#" class="hover:text-brand-red transition-colors">Nossas Lojas</a></li>
            <li><a href="#" class="hover:text-brand-red transition-colors">Trabalhe Conosco</a></li>
            <li><a href="#" class="hover:text-brand-red transition-colors">Blog & Notícias</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-black uppercase italic mb-8 text-xl tracking-tighter">Newsletter</h4>
          <p class="text-zinc-500 text-xs mb-6 font-medium">Receba ofertas exclusivas e lançamentos em primeira mão.</p>
          <div class="flex">
            <input type="email" placeholder="Seu e-mail" class="bg-zinc-100 border-2 border-black px-4 py-3 text-sm focus:outline-none flex-grow" />
            <button class="bg-black text-white px-4 py-3 hover:bg-brand-red transition-colors border-2 border-l-0 border-black">
              OK
            </button>
          </div>
        </div>
      </div>
      
      <div class="max-w-7xl mx-auto mt-24 pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-400 text-[10px] font-black uppercase tracking-widest">
        <span>© 2026 AutoFinance Veículos. Experiência Premium Garantida.</span>
        <div class="flex gap-8">
          <a href="#" class="hover:text-black transition-colors">Termos</a>
          <a href="#" class="hover:text-black transition-colors">Privacidade</a>
          <a href="#" class="hover:text-black transition-colors">Cookies</a>
        </div>
      </div>
    </footer>

    <LeadModal 
      v-if="isModalOpen && selectedVehicle" 
      :vehicle="selectedVehicle" 
      @close="isModalOpen = false" 
    />
  </div>
</template>
