<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next';

interface BannerProps {
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  bgColor?: string;
}

withDefaults(defineProps<BannerProps>(), {
  bgColor: 'bg-zinc-900'
});
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <div 
      :class="[
        'relative overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-2xl border-4 border-black',
        bgColor
      ]"
    >
      <!-- Background Decorative Elements -->
      <div class="absolute top-0 right-0 w-1/2 h-full bg-brand-red skew-x-[-15deg] translate-x-32 z-0 opacity-90"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-[180px] px-8 py-6 gap-8">
        <div class="flex-1 space-y-4">
          <div class="inline-block bg-white text-black text-[10px] font-black uppercase px-2 py-0.5 mb-2">
            Oferta Exclusiva
          </div>
          <h2 class="text-4xl md:text-5xl font-black text-white leading-none uppercase italic tracking-tighter">
            {{ title }}
          </h2>
          <p class="text-zinc-300 text-sm font-medium uppercase tracking-widest">
            {{ subtitle }}
          </p>
        </div>

        <div class="relative flex-1 flex justify-center items-center">
          <img 
            :src="image" 
            alt="Promo" 
            class="h-40 object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-700"
          />
        </div>

        <div class="flex-shrink-0">
          <button class="bg-white text-black px-8 py-4 font-black uppercase flex items-center gap-3 hover:bg-black hover:text-white transition-all border-2 border-white">
            {{ cta }}
            <ChevronRight :size="20" />
          </button>
        </div>
      </div>

      <!-- Animated Border Bottom -->
      <div class="absolute bottom-0 left-0 h-1.5 bg-white w-0 group-hover:w-full transition-all duration-700"></div>
    </div>
  </div>
</template>

<style scoped>
.italic {
  font-style: italic;
}
</style>
