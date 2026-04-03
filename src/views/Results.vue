<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const captureAgain = () => {
  router.push('/camera')
}
</script>

<template>
  <div class="bg-surface text-on-surface selection:bg-black selection:text-white min-h-screen flex flex-col">
    <!-- TopAppBar -->
    <nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_24px_40px_-4px_rgba(44,47,48,0.08)]">
      <div class="flex justify-between items-center px-12 py-6 max-w-[1920px] mx-auto">
        <RouterLink to="/" class="text-2xl font-black tracking-tighter text-zinc-900 uppercase font-['Plus_Jakarta_Sans']">
          VIBE_BOOTH
        </RouterLink>
        <div class="hidden md:flex gap-8 items-center">
          <a class="text-zinc-500 hover:text-zinc-800 transition-all duration-300 font-bold uppercase text-sm tracking-widest" href="#">Gallery</a>
          <RouterLink to="/pricing" class="text-zinc-500 hover:text-zinc-800 transition-all duration-300 font-bold uppercase text-sm tracking-widest">Pricing</RouterLink>
          <RouterLink to="/support" class="text-zinc-500 hover:text-zinc-800 transition-all duration-300 font-bold uppercase text-sm tracking-widest">Support</RouterLink>
        </div>
        <button  @click="captureAgain" class="bg-black text-white font-bold px-8 py-3 rounded-full hover:opacity-80 transition-all duration-300 scale-95 active:scale-90 uppercase text-sm tracking-tighter">
          Start Capturing
        </button>
      </div>
    </nav>
    <main class="flex-grow pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <!-- Left: Editorial Result Header (Mobile Only) -->
      <div class="lg:hidden mb-8">
        <h1 class="text-6xl font-headline font-black tracking-[-0.04em] uppercase text-black leading-tight">THE SHOT.</h1>
        <p class="text-on-surface-variant font-body mt-2">Captured in high-definition vibe.</p>
      </div>
      <!-- Center: The 4-Frame Strip -->
      <div class="lg:col-span-5 flex justify-center">
        <div class="bg-[#1a1a1a] p-4 rounded-xl photo-strip-shadow relative group">
          <div class="flex flex-col gap-4 w-full max-w-[320px] bg-white p-3">
            <img alt="Studio portrait" class="w-full aspect-[3/4] object-cover grayscale brightness-110 contrast-125" data-alt="Fashion-forward close up portrait of a young person with vibrant neon lighting and soft editorial shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC22nxDK0YvBGzFPF6YWUyKdn-an6dPBdZiproYJGMVJwXkmHlTq6rbQubHTwM9L4uU_yL7smFK3oZgXhgMBR423yUZvwJBI3chdEgRwEI-yK5FC8aK6idrt6Eq-m5bDwRE-N3oQuOvAlzPxxyS5DXmVmHLtVku7sjrudYHeYNsGXF957q5YA9ZismhZNHRjYBNgx1EVHClIfg72mwTrWNUjLItgH8YZknmTmxeHvoReU-RE1kutg2fmIycya-AxMhw2SU__0MQq8sM"/>
            <img alt="Fashion pose" class="w-full aspect-[3/4] object-cover grayscale brightness-110 contrast-125" data-alt="Medium shot of a trendy person posing in a high-fashion streetwear outfit against a minimalist studio background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl0wsppBDUPr1n6wjMVTleYrL0tMeQ08yOi9xqB5XCsmK4tjDAAMmtGO9QqaEqx4dO3UEYJOAQ1PPdHlsgT2RkdTYhu8ures9nm8GbFfLFDxOUYkSHStIU8M1hw0n-fof_z6rEXHpsZKGuToFqGi599eUi_TlJVNANusi6a9E3KM93laKCeA17R7qJ3Tu9QitIxiXT0b488hS_-VAXjhAf5GCBpBpScR6IvXADU5iWL69zrqFiSVLhr8nVemp5y60nHCUh7_YMbyzz"/>
            <img alt="Artistic profile" class="w-full aspect-[3/4] object-cover grayscale brightness-110 contrast-125" data-alt="Artistic profile view of a stylish individual with sharp jawline and editorial hair style under dramatic studio lights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBi55_f9AXv2NIhK8SxtBAwAy7aTA-b0AEkxXcyzybXSNapoqm5V9H1STum44LlQhJZe93lmirISnFOxd27syE9UOpN3Z04wrnER37jnjqOQ5IMdUdZ4AmFghPSErrOM94iFQGlFpBCleeChh_f9Shu7Q4a1Captscl0cVoFmArLuvahSPHhz9Izun4vJ3q-sF3AI-vifBbQ1MlSb6l2JToULF6GiYMHzX78nEVc4xG-SaE_2K81PEnZxtoyiGdEhwo8pvXyxyi6giH"/>
            <img alt="Candid smile" class="w-full aspect-[3/4] object-cover grayscale brightness-110 contrast-125" data-alt="Expressive candid moment of a young woman laughing with high contrast black and white editorial photography style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUv7xxU-b58i40ay84co0rVv8Lz50U-HgES4aXYIRYd_xzifFyq0ziNzEaFRZcaAqOXK8bwZUnYU1sgMZztEaolfmfubYkp0huvmv1QzdQkofvfHjym7WAsClf_4gPPmYh_WG-K4VmoHKBb9aI2AtB3aGUwQvunDSwt3kQqoDfFg0XWEISqDF4mQ-7NffvZrSl8mxs18yHLU5C63NzC-RJOTPdUS9zkIhtLogbnXU2s6gooZc0DUlkwEsAvJDVG09G2vJmxPZXxi_v"/>
            <div class="pt-4 pb-2 border-t border-black/10 flex justify-between items-center">
              <span class="text-[10px] font-black tracking-widest text-black/40 uppercase">VIBE_BOOTH // STUDIO_01</span>
              <span class="text-[10px] font-medium text-black/40">2024.11.24</span>
            </div>
          </div>
          <!-- Glossy Overlay Effect -->
          <div class="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none rounded-xl"></div>
        </div>
      </div>
      <!-- Right: Actions & High-End Controls -->
      <div class="lg:col-span-7 flex flex-col gap-10">
        <div class="hidden lg:block">
          <h1 class="text-8xl font-headline font-black tracking-[-0.06em] uppercase text-black leading-[0.85]">
            THE<br/>VIBE.
          </h1>
          <p class="text-on-surface-variant font-body mt-6 text-xl max-w-md">
            Your session is locked. Ready to broadcast your energy to the world?
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Action Cards -->
          <div class="flex flex-col gap-4">
            <button class="group w-full flex items-center justify-between bg-black text-white p-6 rounded-lg font-headline font-bold uppercase tracking-tighter text-xl hover:bg-neutral-800 transition-all active:scale-[0.98]">
              <span>Download Image</span>
              <span class="material-symbols-outlined text-3xl">download</span>
            </button>
            <button class="group w-full flex items-center justify-between bg-white text-black p-6 rounded-lg font-headline font-bold uppercase tracking-tighter text-xl border-2 border-black hover:bg-neutral-50 transition-all active:scale-[0.98]">
              <span>Print Physical</span>
              <span class="material-symbols-outlined text-3xl">print</span>
            </button>
            <button @click="captureAgain" class="group w-full flex items-center justify-between bg-[#004ee8] text-white p-6 rounded-lg font-headline font-bold uppercase tracking-tighter text-xl hover:opacity-90 transition-all active:scale-[0.98]">
              <span>Capture Again</span>
              <span class="material-symbols-outlined text-3xl">replay</span>
            </button>
          </div>
          <!-- QR Code Section -->
          <div class="bg-white p-8 rounded-lg flex flex-col items-center justify-center border border-black/5 shadow-xl shadow-black/[0.03]">
            <div class="bg-white p-4 rounded-xl mb-6 shadow-sm border border-neutral-100">
              <!-- Simulated QR Code with CSS -->
              <div class="w-32 h-32 relative bg-white overflow-hidden">
                <div class="absolute inset-0 flex flex-wrap">
                  <div class="w-1/4 h-1/4 bg-black border-2 border-white"></div>
                  <div class="w-1/4 h-1/4 bg-white"></div>
                  <div class="w-1/4 h-1/4 bg-black"></div>
                  <div class="w-1/4 h-1/4 bg-black"></div>
                  <div class="w-1/4 h-1/4 bg-white"></div>
                  <div class="w-1/4 h-1/4 bg-black border-2 border-white"></div>
                  <div class="w-1/4 h-1/4 bg-white"></div>
                  <div class="w-1/4 h-1/4 bg-black"></div>
                  <div class="w-1/4 h-1/4 bg-black"></div>
                  <div class="w-1/4 h-1/4 bg-white"></div>
                  <div class="w-1/4 h-1/4 bg-black border-2 border-white"></div>
                  <div class="w-1/4 h-1/4 bg-white"></div>
                  <div class="w-1/4 h-1/4 bg-black"></div>
                  <div class="w-1/4 h-1/4 bg-black"></div>
                  <div class="w-1/4 h-1/4 bg-white"></div>
                  <div class="w-1/4 h-1/4 bg-black border-2 border-white"></div>
                </div>
              </div>
            </div>
            <div class="text-center">
              <h3 class="font-headline font-bold text-black uppercase tracking-tighter text-lg">Scan to Download</h3>
              <p class="text-on-surface-variant text-sm mt-1 font-body">Direct to your phone camera</p>
            </div>
          </div>
        </div>
        <!-- Social Share Bar -->
        <div class="flex items-center gap-6 pt-6 border-t border-black/5">
          <span class="font-headline font-bold uppercase tracking-widest text-xs text-neutral-400">Instant Broadcast:</span>
          <div class="flex gap-4">
            <a class="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all" href="#">
              <span class="material-symbols-outlined">share</span>
            </a>
            <a class="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all" href="#">
              <span class="material-symbols-outlined">camera_alt</span>
            </a>
          </div>
        </div>
      </div>
    </main>
    <!-- Footer from COMPONENTS_7 -->
    <footer class="bg-zinc-50 w-full py-12 px-12 border-t border-zinc-200 mt-auto">
      <div class="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-[1920px] mx-auto">
        <div class="text-lg font-black text-zinc-900 font-['Plus_Jakarta_Sans']">VIBE_BOOTH</div>
        <div class="flex gap-8">
          <a class="text-zinc-500 hover:text-blue-600 transition-colors font-bold uppercase text-xs tracking-widest" href="#">Instagram</a>
          <a class="text-zinc-500 hover:text-blue-600 transition-colors font-bold uppercase text-xs tracking-widest" href="#">Twitter</a>
          <a class="text-zinc-500 hover:text-blue-600 transition-colors font-bold uppercase text-xs tracking-widest" href="#">LinkedIn</a>
        </div>
        <div class="text-zinc-500 font-bold text-xs tracking-widest uppercase">
          © 2024 VIBE_BOOTH. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.photo-strip-shadow {
  box-shadow: 0 30px 60px -12px rgba(0,0,0,0.25), 0 18px 36px -18px rgba(0,0,0,0.3);
}
</style>
