<script setup lang="ts">
// In a real app, these would be SVG imports
const banks = ['Santander', 'Itaú', 'Bradesco', 'BV', 'Safra', 'Pan'];
</script>

<template>
  <section class="py-20 bg-white overflow-hidden border-t border-zinc-200">
    <div class="max-w-7xl mx-auto px-4">
      <p class="text-center text-zinc-500 text-sm font-bold uppercase tracking-wider mb-2">Bancos Parceiros</p>
      <p class="text-center text-zinc-400 text-sm mb-10">Melhores taxas de financiamento do mercado</p>
      <div class="flex flex-wrap justify-center items-center gap-6 sm:gap-10 md:gap-20">
        <div 
          v-for="bank in banks" 
          :key="bank"
          class="text-2xl md:text-3xl font-bold text-zinc-300 hover:text-brand-red transition-colors cursor-default"
        >
          {{ bank }}
        </div>
      </div>
    </div>
  </section>
</template>
