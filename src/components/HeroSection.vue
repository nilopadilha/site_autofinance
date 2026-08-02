<script setup lang="ts">
import { ShieldCheck, Star, Award } from 'lucide-vue-next';

const stats = [
  { icon: Award, label: '15 anos de mercado' },
  { icon: ShieldCheck, label: 'Procedência 100% verificada' },
  { icon: Star, label: '4.9/5 em avaliações' },
];
</script>

<template>
  <section class="relative min-h-[440px] flex items-center justify-center overflow-hidden bg-zinc-900 pb-28">
    <!-- Background Image -->
    <div class="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920"
        alt=""
        class="w-full h-full object-cover opacity-50"
        loading="eager"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-zinc-900/50"></div>
    </div>

    <div class="relative z-10 text-center px-4 max-w-4xl w-full pt-16 animate-fade-in-up">
      <div class="inline-flex items-center gap-2 bg-white/10 text-white/90 text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full mb-5 border border-white/20">
        Curadoria premium de veículos
      </div>
      <h1 class="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
        Encontre o carro certo,<br class="hidden md:block" /> com quem você confia
      </h1>
      <p class="text-zinc-300 text-base md:text-lg max-w-2xl mx-auto mb-8">
        Veículos revisados, procedência verificada e financiamento facilitado. Compra e venda sem dor de cabeça.
      </p>

      <div class="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 gap-y-3 text-zinc-200 text-xs sm:text-sm font-medium">
        <div v-for="stat in stats" :key="stat.label" class="flex items-center gap-2">
          <component :is="stat.icon" :size="18" class="text-brand-red" />
          {{ stat.label }}
        </div>
      </div>
    </div>
  </section>
</template>
