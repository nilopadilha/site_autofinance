<script setup lang="ts">
import { Search, Menu, MessageCircle, User } from 'lucide-vue-next';
</script>

<template>
  <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-200 px-4 py-4 text-black">
    <div class="max-w-7xl mx-auto flex justify-between items-center">
      <div class="flex items-center group cursor-pointer">
        <img src="../assets/imagens/logo_autofinance.png" alt="AutoFinance Logo" class="h-10 w-auto group-hover:scale-105 transition-transform duration-300" />
      </div>
      
      <div class="hidden lg:flex gap-10 font-black uppercase text-[10px] tracking-[0.2em]">
        <a href="#estoque" class="flex items-center gap-2 hover:text-brand-red transition-all group">
          <div class="w-1.5 h-1.5 bg-zinc-200 group-hover:bg-brand-red rounded-full transition-colors"></div>
          Estoque
        </a>
        <a href="#" class="flex items-center gap-2 hover:text-brand-red transition-all group">
          <div class="w-1.5 h-1.5 bg-zinc-200 group-hover:bg-brand-red rounded-full transition-colors"></div>
          Financiamento
        </a>
        <a href="#" class="flex items-center gap-2 hover:text-brand-red transition-all group">
          <div class="w-1.5 h-1.5 bg-zinc-200 group-hover:bg-brand-red rounded-full transition-colors"></div>
          Vender
        </a>
        <a href="#" class="flex items-center gap-2 hover:text-brand-red transition-all group">
          <div class="w-1.5 h-1.5 bg-zinc-200 group-hover:bg-brand-red rounded-full transition-colors"></div>
          Sobre
        </a>
      </div>

      <div class="flex items-center gap-4">
        <a href="https://wa.me/55000000000" target="_blank" class="hidden sm:flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 font-black uppercase text-[10px] tracking-widest hover:brightness-110 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px]">
          <MessageCircle :size="16" />
          Chat Online
        </a>
        <button class="flex items-center gap-2 bg-black text-white px-6 py-2 font-black uppercase text-[10px] tracking-widest hover:bg-brand-red transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px]">
          <User :size="16" />
          Login
        </button>
        <button class="p-2 hover:text-brand-red lg:hidden"><Menu :size="24" /></button>
      </div>
    </div>
  </nav>
</template>
