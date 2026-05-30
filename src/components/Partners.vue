<script setup lang="ts">
// In a real app, these would be SVG imports
const banks = ['Santander', 'Itaú', 'Bradesco', 'BV', 'Safra', 'Pan'];
</script>

<template>
  <section class="py-24 bg-white overflow-hidden border-t-4 border-black">
    <div class="max-w-7xl mx-auto px-4">
      <p class="text-center text-zinc-400 font-black uppercase tracking-[0.3em] mb-12">Bancos Parceiros & Instituições Financeiras</p>
      <div class="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60">
        <div 
          v-for="bank in banks" 
          :key="bank"
          class="heading-tech text-4xl text-zinc-400 grayscale hover:grayscale-0 hover:text-brand-red transition-all cursor-default"
        >
          {{ bank }}
        </div>
      </div>
    </div>
  </section>
</template>
