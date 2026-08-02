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
        'relative overflow-hidden group cursor-pointer transition-all duration-300 rounded-2xl shadow-soft hover:shadow-soft-hover',
        bgColor
      ]"
    >
      <div class="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-0"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-[220px] px-5 sm:px-8 py-8 gap-6 sm:gap-8 text-center md:text-left">
        <div class="flex-1 space-y-3 z-10">
          <div class="inline-block bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full mb-1">
            Oferta Especial
          </div>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
            {{ title }}
          </h2>
          <p class="text-zinc-200 text-sm max-w-md">
            {{ subtitle }}
          </p>
          <div class="pt-4">
            <button class="bg-white text-zinc-900 px-6 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 mx-auto md:mx-0 hover:bg-zinc-100 hover:gap-3 transition-all">
              {{ cta }}
              <ChevronRight :size="18" />
            </button>
          </div>
        </div>

        <div class="relative flex-1 flex justify-end items-center right-0 md:absolute md:right-8 lg:right-16 h-full opacity-90 group-hover:scale-105 transition-transform duration-500">
          <img 
            :src="image" 
            alt="Promo" 
            class="h-48 md:h-56 object-contain drop-shadow-xl"
          />
        </div>
      </div>
    </div>
  </div>
</template>
