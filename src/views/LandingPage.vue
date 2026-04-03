<script setup>
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import TheNavbar from '@/components/TheNavbar.vue'

const router = useRouter()

const currentYear = computed(() => new Date().getFullYear())

const startCapturing = () => {
  router.push('/camera')
}
</script>

<template>
  <div class="bg-surface text-on-background min-h-screen">
    <!-- TopAppBar -->
    <TheNavbar />
    <main class="pt-24">
      <!-- Hero Section -->
      <section class="relative min-h-[85vh] flex items-center px-8 overflow-hidden bg-surface">
        <div class="grid lg:grid-cols-2 gap-16 items-center w-full max-w-7xl mx-auto">
          <div class="z-10">
            <h1 class="font-headline text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em] uppercase mb-8 text-zinc-900">
              YOUR MOMENT,<br/>
              <span class="text-primary italic">ELEVATED.</span>
            </h1>
            <p class="text-on-surface-variant text-xl max-w-md mb-10 leading-relaxed font-medium">
              The web platform for the next generation of memories. High-gloss aesthetics, instant vibes, shared everywhere.
            </p>
            <div class="flex gap-4">
              <button @click="startCapturing" class="bg-primary text-white px-10 py-5 rounded-full font-headline font-black text-lg uppercase tracking-tight hover:scale-105 transition-all duration-300 active:scale-95 flex items-center gap-3 shadow-xl shadow-blue-600/20">
                Start Capturing
                <span class="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
          <div class="relative">
            <div class="relative aspect-[4/5] rounded-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-700 shadow-2xl border border-zinc-100">
              <img alt="Gen-Z person in stylish photobooth" class="w-full h-full object-cover" data-alt="Fashionable young woman in a neon-lit photobooth with futuristic sunglasses and high-gloss aesthetic, vibrant green lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5mOXBTSH4RJ-0z7nZCtyFLJkQOUX7u0N-NZ-yE6Yqfp-G61zWTAY6bZVLuy8qOiVzdvtC0KE8hvWbLFlx5Su9-FtvDWIQhZTPqiqhAIKKxTR8toK_Sv4Abu1WSvNYI9KhY6hkLDadeH6TEufXIigKWZ311pP9MArpOwY450Tqodo9Z5f94in2B4dQjASKr_qj-sDQX3TbkVcxKVPvUaFwc1dxyo3ejvfjSFWvx2ISSgJdeNFV0mj9tof_TmLhys7ILHOkKm2WanNt"/>
              <div class="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
            </div>
            <!-- Floating UI Element -->
            <div class="absolute -bottom-8 -left-8 bg-white/90 p-6 rounded-2xl backdrop-blur-xl border border-zinc-200 shadow-2xl max-w-[220px]">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                  <span class="material-symbols-outlined text-white text-base">flash_on</span>
                </div>
                <span class="font-headline font-extrabold text-xs uppercase tracking-widest text-zinc-900">LIVE_EDIT</span>
              </div>
              <p class="text-[11px] text-zinc-600 leading-tight font-medium">Instant filters applied with neural precision. No wait, just vibes.</p>
            </div>
          </div>
        </div>
      </section>
      <!-- Gallery Preview (Bento Grid) -->
      <section id="gallery" class="py-32 px-8 bg-zinc-50/50">
        <div class="max-w-7xl mx-auto">
          <div class="flex justify-between items-end mb-16">
            <h2 class="font-headline text-5xl font-extrabold uppercase tracking-tighter text-zinc-900">THE GALLERY</h2>
            <p class="text-primary font-bold uppercase tracking-widest text-xs">Scroll to explore strips</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <!-- Photo Strip 1 -->
            <div class="md:col-span-2 row-span-2 bg-white rounded-2xl p-6 flex flex-col gap-6 shadow-sm border border-zinc-100 hover:shadow-xl transition-all duration-500">
              <div class="aspect-[3/4] rounded-xl overflow-hidden bg-zinc-100">
                <img alt="Photobooth strip item 1" class="w-full h-full object-cover" data-alt="Minimalist portrait of two trendy friends laughing in a photobooth with high contrast black and white styling" src="/gallery-1.png"/>
              </div>
              <div class="flex justify-between items-center">
                <span class="font-headline font-black text-primary tracking-tight">#VIBE_001</span>
                <span class="text-zinc-400 text-xs font-bold uppercase">Dec 2024</span>
              </div>
            </div>
            <!-- Photo Strip 2 -->
            <div class="bg-white rounded-2xl p-4 flex flex-col gap-3 shadow-sm border border-zinc-100 hover:shadow-xl transition-all duration-500">
              <div class="aspect-square rounded-xl overflow-hidden bg-zinc-100">
                <img alt="Photobooth strip item 2" class="w-full h-full object-cover" data-alt="Close up aesthetic shot of a cool young person with electric blue lighting and grainy film texture" src="/gallery-2.png"/>
              </div>
            </div>
            <!-- Photo Strip 3 -->
            <div class="bg-white rounded-2xl p-4 flex flex-col gap-3 shadow-sm border border-zinc-100 hover:shadow-xl transition-all duration-500 transform md:translate-y-12">
              <div class="aspect-square rounded-xl overflow-hidden bg-zinc-100">
                <img alt="Photobooth strip item 3" class="w-full h-full object-cover" data-alt="Portrait of a young man wearing futuristic accessories in a dark studio with lime green neon highlights" src="/gallery-3.png"/>
              </div>
            </div>
            <!-- Photo Strip 4 -->
            <div class="md:col-span-2 bg-white rounded-2xl p-6 flex gap-6 items-center shadow-sm border border-zinc-100 hover:shadow-xl transition-all duration-500">
              <div class="w-1/2 aspect-square rounded-xl overflow-hidden bg-zinc-100">
                <img alt="Photobooth strip item 4" class="w-full h-full object-cover" data-alt="Group of friends having fun and making faces at a party with warm ambient lighting and motion blur" src="/gallery-4.png"/>
              </div>
              <div class="w-1/2">
                <h3 class="font-headline font-black text-2xl uppercase leading-tight mb-3 text-zinc-900">SHARED MOMENTS</h3>
                <p class="text-sm text-zinc-500 font-medium">Collaboration made easy. Capture with friends, edit in real-time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- How It Works Section -->
      <section class="py-32 px-8 bg-surface">
        <div class="max-w-7xl mx-auto">
          <div class="mb-24 text-center">
            <h2 class="font-headline text-6xl font-black uppercase tracking-tighter mb-4 text-zinc-900 italic">NO LINES. ALL VIBES.</h2>
            <p class="text-primary font-headline font-bold uppercase tracking-[0.2em] text-sm">The Workflow</p>
          </div>
          <div class="grid md:grid-cols-3 gap-16">
            <!-- Step 1 -->
            <div class="relative group">
              <div class="text-[9rem] font-headline font-black text-zinc-100 absolute -top-20 -left-6 select-none group-hover:text-blue-50 transition-colors duration-500">01</div>
              <div class="relative pt-12">
                <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 border border-zinc-100 shadow-lg group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <span class="material-symbols-outlined text-4xl text-zinc-900 group-hover:text-white">photo_camera</span>
                </div>
                <h3 class="font-headline text-3xl font-extrabold uppercase mb-4 tracking-tight text-zinc-900">Capture</h3>
                <p class="text-zinc-500 leading-relaxed font-medium">High-fidelity web capturing technology. Use your phone or webcam with our pro-grade browser engine.</p>
              </div>
            </div>
            <!-- Step 2 -->
            <div class="relative group">
              <div class="text-[9rem] font-headline font-black text-zinc-100 absolute -top-20 -left-6 select-none group-hover:text-blue-50 transition-colors duration-500">02</div>
              <div class="relative pt-12">
                <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 border border-zinc-100 shadow-lg group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <span class="material-symbols-outlined text-4xl text-zinc-900 group-hover:text-white">auto_fix_high</span>
                </div>
                <h3 class="font-headline text-3xl font-extrabold uppercase mb-4 tracking-tight text-zinc-900">Edit</h3>
                <p class="text-zinc-500 leading-relaxed font-medium">Apply our signature 'Electric Editorial' presets. Grain, glow, and grade like a professional studio.</p>
              </div>
            </div>
            <!-- Step 3 -->
            <div class="relative group">
              <div class="text-[9rem] font-headline font-black text-zinc-100 absolute -top-20 -left-6 select-none group-hover:text-blue-50 transition-colors duration-500">03</div>
              <div class="relative pt-12">
                <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 border border-zinc-100 shadow-lg group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <span class="material-symbols-outlined text-4xl text-zinc-900 group-hover:text-white">ios_share</span>
                </div>
                <h3 class="font-headline text-3xl font-extrabold uppercase mb-4 tracking-tight text-zinc-900">Share</h3>
                <p class="text-zinc-500 leading-relaxed font-medium">Export photobooth strips in 4K resolution. Instant socials integration for the feed that never sleeps.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- CTA Section -->
      <section class="py-32 px-8">
        <div class="max-w-7xl mx-auto bg-primary rounded-[2.5rem] p-16 md:p-32 relative overflow-hidden flex flex-col items-center text-center shadow-2xl shadow-blue-600/30">
          <div class="absolute top-0 right-0 w-80 h-80 bg-blue-400 blur-[120px] opacity-40"></div>
          <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-400 blur-[160px] opacity-30"></div>
          <h2 class="font-headline text-5xl md:text-8xl font-black text-white uppercase leading-[0.9] tracking-tighter mb-16 z-10">
            READY TO<br/>START THE VIBE?
          </h2>
          <button @click="startCapturing" class="bg-white text-primary px-16 py-8 rounded-full font-headline font-black text-3xl uppercase tracking-tighter hover:scale-110 transition-all duration-300 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-10">
            Launch Booth
          </button>
        </div>
      </section>
    </main>
    <!-- Footer -->
    <footer class="w-full border-t border-zinc-200 bg-white">
      <div class="max-w-7xl mx-auto px-8 py-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-6">
          <!-- Brand -->
          <div class="text-lg font-black font-headline uppercase tracking-tight text-zinc-900">VIBE_BOOTH</div>
          
          <!-- Links -->
          <div class="flex items-center gap-8">
            <RouterLink to="/pricing" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">Pricing</RouterLink>
            <RouterLink to="/support" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">Support</RouterLink>
            <a href="#" class="text-zinc-500 hover:text-zinc-900 text-sm transition-colors">Privacy</a>
          </div>
          
          <!-- Copyright -->
          <p class="text-zinc-400 text-sm">
            &copy; {{ currentYear }} VIBE_BOOTH
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>
