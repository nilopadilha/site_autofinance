<script setup lang="ts">
import { Instagram, Facebook, Youtube } from 'lucide-vue-next';
</script>

<template>
  <footer class="bg-white text-zinc-600 py-16 px-4 mt-12 border-t border-zinc-200">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
      <div class="space-y-6">
        <img src="../assets/imagens/logo_autofinance.png" alt="Logo" class="h-8 w-auto" />
        <p class="text-zinc-500 text-sm leading-relaxed">
          A plataforma mais segura e inteligente para comprar e vender o seu veículo.
        </p>
        <div class="flex gap-3">
          <a href="#" class="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 hover:bg-brand-red hover:text-white transition-colors">
            <Instagram :size="18" />
          </a>
          <a href="#" class="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 hover:bg-brand-red hover:text-white transition-colors">
            <Facebook :size="18" />
          </a>
          <a href="#" class="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 hover:bg-brand-red hover:text-white transition-colors">
            <Youtube :size="18" />
          </a>
        </div>
      </div>

      <div>
        <h4 class="font-bold text-zinc-900 mb-6">Comprar e Vender</h4>
        <ul class="space-y-3 text-sm">
          <li><router-link to="/#estoque" class="hover:text-brand-red transition-colors">Carros Usados e Seminovos</router-link></li>
          <li><router-link to="/#estoque" class="hover:text-brand-red transition-colors">Carros Novos</router-link></li>
          <li><router-link to="/anuncios/novo" class="hover:text-brand-red transition-colors">Anunciar meu carro</router-link></li>
          <li><router-link to="/#servicos" class="hover:text-brand-red transition-colors">Serviços AutoFinance</router-link></li>
        </ul>
      </div>

      <div>
        <h4 class="font-bold text-zinc-900 mb-6">Serviços</h4>
        <ul class="space-y-3 text-sm">
          <li><a href="#" class="hover:text-brand-red transition-colors">Tabela FIPE</a></li>
          <li><router-link to="/#servicos" class="hover:text-brand-red transition-colors">Financiamento</router-link></li>
          <li><router-link to="/#estoque" class="hover:text-brand-red transition-colors">Catálogo de Carros 0km</router-link></li>
          <li><a href="#" class="hover:text-brand-red transition-colors">Seguro Auto</a></li>
        </ul>
      </div>

      <div>
        <h4 class="font-bold text-zinc-900 mb-6">Institucional</h4>
        <ul class="space-y-3 text-sm mb-6">
          <li><a href="#" class="hover:text-brand-red transition-colors">Sobre a AutoFinance</a></li>
          <li><a href="#" class="hover:text-brand-red transition-colors">Trabalhe conosco</a></li>
          <li><a href="#" class="hover:text-brand-red transition-colors">Ajuda e Contato</a></li>
          <li><router-link to="/anuncios" class="hover:text-brand-red transition-colors">Gerenciar anúncios</router-link></li>
        </ul>
      </div>
    </div>

    <div class="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-400 text-xs text-center md:text-left">
      <span>© 2026 AutoFinance. Todos os direitos reservados.</span>
      <div class="flex flex-wrap justify-center gap-6">
        <a href="#" class="hover:text-zinc-600 transition-colors">Termos de uso</a>
        <a href="#" class="hover:text-zinc-600 transition-colors">Política de Privacidade</a>
        <a href="#" class="hover:text-zinc-600 transition-colors">Política de Cookies</a>
      </div>
    </div>
  </footer>
</template>
