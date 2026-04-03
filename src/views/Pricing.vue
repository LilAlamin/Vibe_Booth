<script setup>
import { computed } from 'vue'
import TheNavbar from '@/components/TheNavbar.vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <div class="bg-surface text-on-surface min-h-screen flex flex-col selection:bg-black selection:text-white">
    <!-- TopAppBar -->
    <TheNavbar />
    <main class="flex-grow pt-32 pb-20 px-6 max-w-4xl mx-auto w-full flex items-center justify-center text-center">
        <div>
            <h1 class="text-6xl md:text-8xl font-headline font-black uppercase text-primary mb-6 tracking-tighter">PRICING</h1>
            <p class="text-xl md:text-2xl font-body text-zinc-500 mx-auto mb-16 leading-relaxed">
                Capture your moments without limits. Our platform is currently 100% free to use for everyone. No hidden fees, just pure vibes.
            </p>
            <div class="inline-block bg-primary text-white font-headline md:text-3xl px-12 py-6 rounded-full font-black tracking-widest transform rotate-3 shadow-2xl hover:rotate-0 transition-transform duration-500 shadow-primary/20 cursor-default">
                $0.00 / FOREVER
            </div>
            <div class="mt-24">
                <RouterLink to="/camera" class="text-primary font-headline font-bold text-lg uppercase tracking-widest border border-primary px-8 py-4 rounded-full hover:bg-primary/5 transition-colors">
                    Start Using For Free
                </RouterLink>
            </div>
        </div>
    </main>
           <!-- Footer -->
    <footer class="mt-auto w-full border-t border-zinc-200 bg-white">
      <div class="max-w-7xl mx-auto px-8 py-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-6">
          <div class="text-lg font-black font-headline uppercase tracking-tight text-zinc-900">VIBE_BOOTH</div>
          <div class="flex items-center gap-8">
            <RouterLink to="/pricing" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">Pricing</RouterLink>
            <RouterLink to="/support" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">Support</RouterLink>
            <a href="#" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">Privacy</a>
          </div>
          <p class="text-zinc-400 text-sm">&copy; {{ currentYear }} VIBE_BOOTH</p>
        </div>
      </div>
    </footer>
  </div>
</template>
