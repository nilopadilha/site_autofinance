<script setup lang="ts">
import { Wallet, ShieldCheck, Zap } from 'lucide-vue-next';

const services = [
  {
    title: 'Financiamento Tech',
    desc: 'Taxas exclusivas e aprovação via IA em minutos.',
    icon: Wallet
  },
  {
    title: 'Consultoria Premium',
    desc: 'Personal Shopper para encontrar o seu setup ideal.',
    icon: Zap
  },
  {
    title: 'Garantia Blindada',
    desc: 'Procedência 100% verificada e garantia estendida.',
    icon: ShieldCheck
  }
];
</script>

<template>
  <section class="bg-zinc-100 py-24 border-y-4 border-black">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
          v-for="service in services" 
          :key="service.title"
          class="neo-brutal bg-white p-10 space-y-6 hover:-translate-y-3 hover:shadow-brutal-red hover:border-brand-red transition-all duration-300 group"
        >
          <div class="bg-brand-red w-20 h-20 flex items-center justify-center border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] group-hover:bg-black transition-colors duration-300">
            <component :is="service.icon" :size="40" class="text-white" />
          </div>
          <h3 class="heading-tech text-3xl text-black group-hover:text-brand-red transition-colors">{{ service.title }}</h3>
          <p class="text-zinc-600 leading-relaxed font-medium">
            {{ service.desc }}
          </p>
          <a href="#" class="inline-block text-brand-red font-black uppercase tracking-tighter border-b-2 border-transparent hover:border-brand-red transition-all">
            Saiba mais →
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
