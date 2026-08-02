<script setup lang="ts">
import { ref } from 'vue';
import { Menu, X, MessageCircle, User, Heart, ChevronDown } from 'lucide-vue-next';
import { useFavoritesStore } from '../stores/favorites';

const favorites = useFavoritesStore();

const isMobileOpen = ref(false);
const isBuyMenuOpen = ref(false);

const buyLinks = [
  { label: 'Carros usados e seminovos', to: '/#estoque' },
  { label: 'Carros 0km', to: '/#estoque' },
  { label: 'Picapes e utilitários', to: '/#estoque' },
  { label: 'SUVs', to: '/#estoque' },
];

const closeMobile = () => {
  isMobileOpen.value = false;
};
</script>

<template>
  <nav class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-zinc-200 shadow-nav px-4 py-3 text-zinc-800">
    <div class="max-w-7xl mx-auto flex justify-between items-center">
      <div class="flex items-center gap-8">
        <router-link to="/" class="flex items-center group cursor-pointer shrink-0">
          <img src="../assets/imagens/logo_autofinance.png" alt="AutoFinance Logo" class="h-8 w-auto group-hover:opacity-90 transition-opacity" />
        </router-link>

        <div class="hidden lg:flex items-center gap-6 font-medium text-sm text-zinc-600">
          <div
            class="relative"
            @mouseenter="isBuyMenuOpen = true"
            @mouseleave="isBuyMenuOpen = false"
          >
            <button class="flex items-center gap-1 py-2 hover:text-brand-red transition-colors" aria-haspopup="true" :aria-expanded="isBuyMenuOpen">
              Comprar
              <ChevronDown :size="16" :class="['transition-transform', isBuyMenuOpen && 'rotate-180']" />
            </button>
            <Transition
              enter-active-class="transition duration-150 ease-out"
              enter-from-class="opacity-0 -translate-y-1"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-100 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-1"
            >
              <div v-if="isBuyMenuOpen" class="absolute top-full left-0 pt-2 w-64">
                <div class="bg-white rounded-xl shadow-soft-hover border border-zinc-100 py-2 overflow-hidden">
                  <router-link
                    v-for="link in buyLinks"
                    :key="link.label"
                    :to="link.to"
                    class="block px-4 py-2.5 text-sm text-zinc-600 hover:bg-zinc-50 hover:text-brand-red transition-colors"
                  >
                    {{ link.label }}
                  </router-link>
                </div>
              </div>
            </Transition>
          </div>
          <router-link to="/anuncios/novo" class="hover:text-brand-red transition-colors">Vender</router-link>
          <router-link to="/#servicos" class="hover:text-brand-red transition-colors">Serviços</router-link>
          <router-link to="/anuncios" class="hover:text-brand-red transition-colors">Gerenciar anúncios</router-link>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <a href="#" class="hidden lg:flex items-center gap-2 text-zinc-600 hover:text-brand-red transition-colors text-sm font-medium mr-2 relative" aria-label="Ver favoritos">
          <Heart :size="20" />
          Favoritos
          <span
            v-if="favorites.count > 0"
            class="absolute -top-2 -right-3 bg-brand-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
          >
            {{ favorites.count }}
          </span>
        </a>
        <button class="hidden sm:flex items-center gap-2 text-zinc-600 hover:text-brand-red transition-colors text-sm font-medium">
          <User :size="20" />
          Entrar
        </button>
        <router-link
          to="/anuncios/novo"
          class="hidden lg:block bg-brand-red text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-brand-redDark transition-colors shadow-soft hover:shadow-soft-hover"
        >
          Anunciar veículo
        </router-link>
        <button
          @click="isMobileOpen = true"
          class="p-2 text-zinc-600 hover:text-brand-red lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu :size="24" />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isMobileOpen" class="fixed inset-0 z-[60] lg:hidden">
        <div class="absolute inset-0 bg-black/50" @click="closeMobile"></div>
        <Transition
          appear
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="translate-x-full"
          enter-to-class="translate-x-0"
        >
          <div class="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-soft-hover flex flex-col">
            <div class="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
              <img src="../assets/imagens/logo_autofinance.png" alt="AutoFinance Logo" class="h-7 w-auto" />
              <button @click="closeMobile" aria-label="Fechar menu" class="p-2 text-zinc-500 hover:text-brand-red">
                <X :size="24" />
              </button>
            </div>
            <div class="flex-1 overflow-y-auto px-5 py-6 space-y-1 text-zinc-700 font-medium">
              <router-link @click="closeMobile" to="/#estoque" class="block py-3 border-b border-zinc-50">Comprar</router-link>
              <router-link @click="closeMobile" to="/anuncios/novo" class="block py-3 border-b border-zinc-50">Vender</router-link>
              <router-link @click="closeMobile" to="/#servicos" class="block py-3 border-b border-zinc-50">Serviços</router-link>
              <router-link @click="closeMobile" to="/anuncios" class="block py-3 border-b border-zinc-50">Gerenciar anúncios</router-link>
              <a @click="closeMobile" href="#" class="flex items-center gap-2 py-3 border-b border-zinc-50">
                <Heart :size="18" /> Favoritos
                <span v-if="favorites.count > 0" class="ml-auto bg-brand-red text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {{ favorites.count }}
                </span>
              </a>
              <button class="flex items-center gap-2 py-3 w-full text-left">
                <User :size="18" /> Entrar
              </button>
            </div>
            <div class="p-5 border-t border-zinc-100 space-y-3">
              <router-link
                @click="closeMobile"
                to="/anuncios/novo"
                class="w-full flex items-center justify-center bg-brand-red text-white py-3 rounded-lg font-bold text-sm hover:bg-brand-redDark transition-colors"
              >
                Anunciar veículo
              </router-link>
              <a href="https://wa.me/5500000000000" class="w-full flex items-center justify-center gap-2 border border-zinc-200 text-zinc-700 py-3 rounded-lg font-bold text-sm hover:border-brand-red hover:text-brand-red transition-colors">
                <MessageCircle :size="18" /> Falar no WhatsApp
              </a>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </nav>
</template>
