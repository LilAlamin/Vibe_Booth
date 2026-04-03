<script setup>
import { computed } from 'vue'

import TheNavbar from '@/components/TheNavbar.vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <div class="bg-surface text-on-surface min-h-screen flex flex-col selection:bg-black selection:text-white">
    <!-- Navbar -->
    <TheNavbar />

    <!-- Main Content -->
    <main class="flex-grow pt-32 pb-20 px-6 max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center">
      <h1 class="text-6xl md:text-8xl font-headline font-black uppercase text-primary mb-6 tracking-tighter">
        SUPPORT
      </h1>

      <p class="text-xl md:text-2xl font-body text-zinc-500 mx-auto mb-12 leading-relaxed max-w-3xl">
        Running into issues, want to say hi, or interested in contributing to VIBE_BOOTH development?
        We welcome developers and designers to join the team.
        Our inbox is always open for the community.
      </p>

      <a 
        href="mailto:ronaldramadhani15@gmail.com" 
        class="bg-neutral-100 text-xl font-headline px-8 py-4 rounded-full font-black text-zinc-900 border border-zinc-200 hover:border-primary hover:bg-white transition-all shadow-sm flex items-center gap-4"
      >
        <span class="material-symbols-outlined">mail</span>
        ronaldramadhani15@gmail.com
      </a>
    </main>

    <!-- Footer -->
    <footer class="mt-auto w-full border-t border-zinc-200 bg-white">
      <div class="max-w-7xl mx-auto px-8 py-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-6">
          <div class="text-lg font-black font-headline uppercase tracking-tight text-zinc-900">
            VIBE_BOOTH
          </div>
          <div class="flex items-center gap-8">
            <RouterLink to="/pricing" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">
              Pricing
            </RouterLink>
            <RouterLink to="/support" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">
              Support
            </RouterLink>
            <a href="#" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">
              Privacy
            </a>
          </div>
          <p class="text-zinc-400 text-sm">&copy; {{ currentYear }} VIBE_BOOTH</p>
        </div>
      </div>
    </footer>
  </div>
</template>
