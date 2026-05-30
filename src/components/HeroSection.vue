<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Sparkles } from 'lucide-vue-next';

const container = ref<HTMLElement | null>(null);

// Animación temporalmente deshabilitada para depuración
onMounted(() => {
  console.log('HeroSection mounted');
});
</script>

<template>
  <section class="relative min-h-[90vh] pt-20 pb-40 flex items-center justify-center overflow-hidden bg-white">
    <div ref="container" class="absolute inset-0 z-0 pointer-events-none"></div>
    
    <!-- Decorative Text Background -->
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none">
      <span class="text-[40vw] font-black italic uppercase leading-none">DRIVE</span>
    </div>

    <div class="relative z-10 text-center px-4 max-w-7xl">
      <div class="flex flex-col items-center space-y-8">
        <div class="inline-flex items-center gap-3 bg-zinc-50 border border-zinc-200 px-5 py-2 rounded-full shadow-sm">
          <Sparkles :size="14" class="text-brand-red animate-pulse" />
          <span class="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
            Curadoria Premium 2026
          </span>
        </div>
        
        <div class="space-y-4">
          <h1 class="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase italic leading-[0.85] tracking-tighter text-black">
            NÃO É SÓ <br/>
            <span class="text-brand-red">DIRIGIR</span>.
          </h1>
          <p class="text-zinc-400 text-lg md:text-2xl font-bold uppercase tracking-widest max-w-2xl mx-auto italic">
            É a experiência da liberdade.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row gap-6 pt-10">
          <a href="#estoque" class="bg-black text-white px-12 py-6 text-sm font-black uppercase italic tracking-widest hover:bg-brand-red transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]">
            Explorar Garagem
          </a>
          <button class="bg-white text-black border-2 border-black px-12 py-6 text-sm font-black uppercase italic tracking-widest hover:bg-zinc-50 transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]">
            Venda seu Veículo
          </button>
        </div>
      </div>
    </div>

    <!-- Floating Mouse Indicator -->
    <div class="absolute bottom-40 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-4 opacity-20">
      <div class="w-6 h-10 border-2 border-black rounded-full flex justify-center p-1">
        <div class="w-1 h-2 bg-black rounded-full animate-bounce"></div>
      </div>
      <span class="text-[10px] font-black uppercase tracking-widest">Scroll</span>
    </div>
  </section>
</template>
