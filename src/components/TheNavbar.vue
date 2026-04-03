<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_24px_40px_-4px_rgba(44,47,48,0.08)]">
    <div class="flex justify-between items-center px-6 md:px-12 py-4 md:py-6 max-w-[1920px] mx-auto">
      <!-- Logo -->
      <RouterLink to="/" class="text-xl md:text-2xl font-black tracking-tighter text-zinc-900 uppercase font-headline">
        VIBE_BOOTH
      </RouterLink>
      
      <!-- Nav Links -->
      <div class="hidden md:flex gap-8 items-center">
        <RouterLink 
          to="/#gallery" 
          class="font-headline font-bold uppercase text-sm tracking-widest transition-all duration-300"
          :class="isActive('/') && route.hash === '#gallery' ? 'text-zinc-900 border-b-2 border-primary pb-1' : 'text-zinc-500 hover:text-zinc-800'"
        >
          Gallery
        </RouterLink>
        <RouterLink 
          to="/pricing" 
          class="font-headline font-bold uppercase text-sm tracking-widest transition-all duration-300"
          :class="isActive('/pricing') ? 'text-zinc-900 border-b-2 border-primary pb-1' : 'text-zinc-500 hover:text-zinc-800'"
        >
          Pricing
        </RouterLink>
        <RouterLink 
          to="/support" 
          class="font-headline font-bold uppercase text-sm tracking-widest transition-all duration-300"
          :class="isActive('/support') ? 'text-zinc-900 border-b-2 border-primary pb-1' : 'text-zinc-500 hover:text-zinc-800'"
        >
          Support
        </RouterLink>
      </div>
      
      <!-- CTA Button -->
      <RouterLink 
        to="/camera" 
        class="bg-primary text-white font-bold px-6 md:px-8 py-2.5 md:py-3 font-headline rounded-full hover:opacity-80 transition-all duration-300 scale-95 active:scale-90 uppercase text-xs tracking-widest"
      >
        Start Capturing
      </RouterLink>
    </div>
  </nav>
</template>
