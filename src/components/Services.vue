<script setup lang="ts">
import { Wallet, ShieldCheck, Zap } from 'lucide-vue-next';

const services = [
  {
    title: 'Financiamento',
    desc: 'Taxas exclusivas e aprovação online em poucos minutos.',
    icon: Wallet
  },
  {
    title: 'Avaliação Expressa',
    desc: 'Saiba o valor do seu carro na hora, com segurança e transparência.',
    icon: Zap
  },
  {
    title: 'Vistoria Cautelar',
    desc: 'Procedência 100% verificada e garantia estendida para sua tranquilidade.',
    icon: ShieldCheck
  }
];
</script>

<template>
  <section id="servicos" class="bg-zinc-50 py-20 border-t border-zinc-200">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
          v-for="service in services" 
          :key="service.title"
          class="bg-white p-8 rounded-xl space-y-5 shadow-soft hover:shadow-soft-hover transition-shadow duration-300 group border border-zinc-100"
        >
          <div class="bg-red-50 text-brand-red w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
            <component :is="service.icon" :size="32" />
          </div>
          <h3 class="text-xl font-bold text-zinc-900">{{ service.title }}</h3>
          <p class="text-zinc-500 text-sm leading-relaxed">
            {{ service.desc }}
          </p>
          <a href="#" class="inline-block text-brand-red font-bold text-sm hover:text-red-700 transition-colors">
            Saiba mais &rarr;
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
