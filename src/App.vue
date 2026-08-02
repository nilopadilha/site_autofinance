<script setup lang="ts">
import Navbar from './components/Navbar.vue';
import SiteFooter from './components/SiteFooter.vue';
</script>

<template>
  <div class="min-h-screen bg-[#f8f8f8] font-inter text-black overflow-x-hidden flex flex-col">
    <Navbar />
    <main class="flex-1">
      <router-view />
    </main>
    <SiteFooter />
  </div>
</template>
