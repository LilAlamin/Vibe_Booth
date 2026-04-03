<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import html2canvas from 'html2canvas'
import confetti from 'canvas-confetti'

const router = useRouter()

// Refs
const videoRef = ref(null)
const canvasRef = ref(null)
const streamRef = ref(null)
const capturedPhotos = ref([])
const countdown = ref(0)
const isCapturing = ref(false)
const selectedFilter = ref('classic')
const selectedFrame = ref(null)
const showTemplateMenu = ref(false)
const showFrameModal = ref(true) // Show frame selection modal at start
const cameraError = ref('')
const processedFrameImage = ref(null)
const detectedSlots = ref([])
const isProcessingTemplate = ref(false)

// Frame themes - now with custom image frames from Canva
const frames = [
  { 
    id: 'headlines', 
    name: 'Headlines', 
    icon: 'newspaper', 
    type: 'custom',
    image: '/frames/1.png',
    photoSlots: [],
    count: 3,
    dynamicTexts: [
      {
        render: () => {
          const now = new Date();
          const pD = now.toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: '2-digit' }).toUpperCase();
          const pT = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
          return `${pD} | ${pT}`;
        },
        top: '6%',
        left: '74.5%',
        width: '21%',
        color: '#444444',
        cssFontSize: '0.8rem',
        canvasFont: (width) => `bold ${Math.floor(width * 0.015)}px "Times New Roman", Times, serif`,
        align: 'center'
      }
    ]
  },
  { 
    id: 'frame2', 
    name: 'Design 2', 
    icon: 'grid_view', 
    type: 'custom',
    image: '/frames/2.png',
    photoSlots: [],
    count: 3
  },
  { 
    id: 'frame3', 
    name: 'Design 3', 
    icon: 'collections', 
    type: 'custom',
    image: '/frames/3.png',
    photoSlots: [],
    count: 3,
    forceCount: 3
  }
]

// Filters with CSS classes
const filters = [
  { id: 'classic', name: 'Classic', class: '' },
  { id: 'cyberlime', name: 'Cyberlime', class: 'filter-cyberlime' },
  { id: 'noir', name: 'Noir', class: 'filter-noir' },
  { id: 'glow', name: '80s Glow', class: 'filter-glow' },
  { id: 'analog', name: 'Analog', class: 'filter-analog' },
  { id: 'heatmap', name: 'Heat Map', class: 'filter-heatmap' }
]

const currentFrame = computed(() => 
  frames.find(f => f.id === selectedFrame.value)
)

const needsMorePhotos = computed(() => {
  if (!currentFrame.value) return true
  return capturedPhotos.value.length < currentFrame.value.count
})

const isCustomFrame = computed(() => 
  currentFrame.value?.type === 'custom'
)

// Select frame and close modal
const confirmFrameSelection = async (frameId) => {
  selectedFrame.value = frameId
  capturedPhotos.value = []
  const frame = frames.find(f => f.id === frameId)
  if (frame && frame.type === 'custom') {
    await processCustomTemplate(frame)
  }
  // Remove modal after processing
  showFrameModal.value = false
}

// Auto detect white holes or Canva illustration placeholders in templates
const processCustomTemplate = async (frame) => {
  isProcessingTemplate.value = true
  try {
    const img = new Image()
    img.crossOrigin = "Anonymous"
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
      img.src = frame.image
    })

    const canvas = document.createElement('canvas')
    const w = img.width
    const h = img.height
    if(w === 0 || h === 0) return
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)

    const imgData = ctx.getImageData(0, 0, w, h)
    const data = imgData.data
    const slots = []
    
    // Quick pass to check Canva presence
    let canvaPixelCount = 0
    const isDefiniteCanva = (r, g, b) => {
      if (b > 210 && g > 190 && b > r + 15) return true // Sky / Light Blue Block
      if (g > 150 && r < 220 && b < 150 && g > b + 15) return true // Green Hill
      return false
    }
    
    // Step by 4 pixels to be fast
    for (let i = 0; i < data.length; i += 16) {
      if (data[i+3] > 0 && isDefiniteCanva(data[i], data[i+1], data[i+2])) {
        canvaPixelCount++
      }
    }

    if (canvaPixelCount > (w * h / 4) * 0.01) {
      // --- CANVA PLACEHOLDER DETECTOR MODE ---
      const rowCounts = new Int32Array(h)
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4
          if (data[idx+3] > 0 && isDefiniteCanva(data[idx], data[idx+1], data[idx+2])) {
            rowCounts[y]++
          }
        }
      }
      
      const yIntervals = []
      let inInterval = false, startY = 0
      for (let y = 0; y < h; y++) {
        if (rowCounts[y] > w * 0.05) {
          if (!inInterval) { startY = y; inInterval = true }
        } else {
          if (inInterval) {
            if (y - startY > h * 0.05) yIntervals.push({ startY, endY: y })
            inInterval = false
          }
        }
      }
      if (inInterval && h - startY > h * 0.05) yIntervals.push({ startY, endY: h - 1 })

      for (const yInt of yIntervals) {
        const colCounts = new Int32Array(w)
        for (let y = yInt.startY; y <= yInt.endY; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4
            if (data[idx+3] > 0 && isDefiniteCanva(data[idx], data[idx+1], data[idx+2])) {
              colCounts[x]++
            }
          }
        }
        
        const xIntervals = []
        let inX = false, startX = 0
        for (let x = 0; x < w; x++) {
          if (colCounts[x] > (yInt.endY - yInt.startY) * 0.05) {
            if (!inX) { startX = x; inX = true }
          } else {
            if (inX) {
              if (x - startX > w * 0.02) xIntervals.push({ startX, endX: x })
              inX = false
            }
          }
        }
        if (inX && w - startX > w * 0.02) xIntervals.push({ startX, endX: w - 1 })

        for (const xInt of xIntervals) {
           const minX = xInt.startX
           const maxX = xInt.endX
           
           slots.push({
             pixelLeft: minX, pixelTop: yInt.startY, pixelWidth: maxX - minX, pixelHeight: yInt.endY - yInt.startY,
             left: ((minX / w) * 100).toFixed(2) + '%', top: ((yInt.startY / h) * 100).toFixed(2) + '%',
             width: (((maxX - minX) / w) * 100).toFixed(2) + '%', height: (((yInt.endY - yInt.startY) / h) * 100).toFixed(2) + '%'
           })
           
           // Key out the canva placeholder while preserving overlapping decorations
           for (let cy = yInt.startY; cy <= yInt.endY; cy++) {
             for (let cx = minX; cx <= maxX; cx++) {
               const idx = (cy * w + cx) * 4
               const r = data[idx], g = data[idx+1], b = data[idx+2]
               let clr = false
               if (r > 230 && g > 230 && b > 230) clr = true // Clouds
               else if (b > r + 10 && b > 180) clr = true // Sky
               else if (g > b + 10 && g > 130) clr = true // Green hills
               // Double check
               if (clr) data[idx+3] = 0
             }
           }
        }
      }
    } else {
      // --- ORIGINAL BLANK HOLE DETECTOR MODE ---
      const visited = new Uint8Array(w * h)
      // Scan by leaping to boost speed
      for (let y = 0; y < h; y += 3) {
        for (let x = 0; x < w; x += 3) {
          const idx = (y * w + x) * 4
          const a = data[idx+3]
          const r = data[idx], g = data[idx+1], b = data[idx+2]
          
          // Detect transparent OR white/very light box
          const isHole = (a < 30) || (a > 200 && r > 245 && g > 245 && b > 245)
          
          if (isHole && visited[y * w + x] === 0) {
            let rx = x
            while (rx < w) {
              const ridx = (y * w + rx) * 4
              if (!(data[ridx+3] < 30 || (data[ridx] > 245 && data[ridx+1] > 245 && data[ridx+2] > 245))) break
              rx++
            }
            const maxX = rx - 1
            
            let dy = y
            while (dy < h) {
              const didx = (dy * w + x) * 4
              if (!(data[didx+3] < 30 || (data[didx] > 245 && data[didx+1] > 245 && data[didx+2] > 245))) break
              dy++
            }
            const maxY = dy - 1

            const width = maxX - x
            const height = maxY - y
            
            if (width > w * 0.04 && height > h * 0.04 && width < w * 0.95) {
               slots.push({
                 left: ((x / w) * 100).toFixed(2) + '%',
                 top: ((y / h) * 100).toFixed(2) + '%',
                 width: ((width / w) * 100).toFixed(2) + '%',
                 height: ((height / h) * 100).toFixed(2) + '%',
                 pixelLeft: x, pixelTop: y, pixelWidth: width, pixelHeight: height
               })
               
               // Paint hole transparent
               for (let cy = y; cy <= maxY; cy++) {
                 for (let cx = x; cx <= maxX; cx++) {
                   if (cy < h && cx < w) {
                     visited[cy * w + cx] = 1
                     data[(cy * w + cx) * 4 + 3] = 0 // Transparent alpha
                   }
                 }
               }
            }
          }
        }
      }
    }
    
    // Sort top-to-bottom, left-to-right
    slots.sort((a,b) => (Math.abs(a.pixelTop - b.pixelTop) > 30) ? a.pixelTop - b.pixelTop : a.pixelLeft - b.pixelLeft)
    
    // Check if we need to force a certain number of largest slots
    if (frame.forceCount && slots.length > frame.forceCount) {
      slots.sort((a, b) => (b.pixelWidth * b.pixelHeight) - (a.pixelWidth * a.pixelHeight))
      const limitedSlots = slots.slice(0, frame.forceCount)
      limitedSlots.sort((a,b) => (Math.abs(a.pixelTop - b.pixelTop) > 30) ? a.pixelTop - b.pixelTop : a.pixelLeft - b.pixelLeft)
      slots.splice(0, slots.length, ...limitedSlots)
    }
    
    ctx.putImageData(imgData, 0, 0)
    processedFrameImage.value = canvas.toDataURL('image/png')
    detectedSlots.value = slots
    frame.photoSlots = slots
    frame.count = slots.length
  } catch (e) {
    console.error("Frame Processing Failed: ", e)
  } finally {
    isProcessingTemplate.value = false
  }
}

// Start camera
const startCamera = async () => {
  try {
    cameraError.value = ''
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { 
        width: { ideal: 1920 },
        height: { ideal: 1080 },
        facingMode: 'user'
      },
      audio: false
    })
    
    if (videoRef.value) {
      videoRef.value.srcObject = stream
      streamRef.value = stream
    }
  } catch (error) {
    console.error('Camera access error:', error)
    cameraError.value = 'Tidak dapat mengakses kamera. Pastikan Anda memberikan izin akses kamera.'
  }
}

// Stop camera
const stopCamera = () => {
  if (streamRef.value) {
    streamRef.value.getTracks().forEach(track => track.stop())
    streamRef.value = null
  }
}

// Capture single photo
const captureSinglePhoto = () => {
  if (!videoRef.value || !canvasRef.value) return null
  
  const video = videoRef.value
  const canvas = canvasRef.value
  const context = canvas.getContext('2d')
  
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  
  // Apply filter and mirror horizontally
  context.filter = getFilterCSS(selectedFilter.value)
  context.translate(canvas.width, 0)
  context.scale(-1, 1)
  
  context.drawImage(video, 0, 0, canvas.width, canvas.height)
  
  // Reset
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.filter = 'none'
  
  return canvas.toDataURL('image/png')
}

// Get CSS filter for canvas
const getFilterCSS = (filterId) => {
  switch(filterId) {
    case 'cyberlime': return 'hue-rotate(90deg) saturate(2) contrast(1.2)'
    case 'noir': return 'grayscale(100%) contrast(1.3)'
    case 'glow': return 'saturate(1.5) contrast(1.1) brightness(1.1)'
    case 'analog': return 'sepia(40%) contrast(1.1)'
    case 'heatmap': return 'hue-rotate(180deg) saturate(3)'
    default: return 'none'
  }
}

// Countdown and capture
const startCountdown = () => {
  if (isCapturing.value) return
  
  isCapturing.value = true
  countdown.value = 3
  
  const countInterval = setInterval(() => {
    countdown.value--
    
    if (countdown.value === 0) {
      clearInterval(countInterval)
      capturePhoto()
      countdown.value = 0
      isCapturing.value = false
    }
  }, 1000)
}

// Capture photo based on template
const capturePhoto = () => {
  const photo = captureSinglePhoto()
  if (photo) {
    capturedPhotos.value.push(photo)
    
    // Confetti effect!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
  }
}

// Generate native high-res final image
const createNativeImage = async () => {
  if (isCustomFrame.value) {
    const img = new Image()
    img.src = processedFrameImage.value || currentFrame.value.image
    await new Promise(r => img.onload = r)
    
    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d', { alpha: false })
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0,0, canvas.width, canvas.height)
    
    for (let i = 0; i < detectedSlots.value.length; i++) {
      if (capturedPhotos.value[i]) {
         const slot = detectedSlots.value[i]
         const pImg = new Image()
         pImg.src = capturedPhotos.value[i]
         await new Promise(r => pImg.onload = r)
         
         const imgRatio = pImg.width / pImg.height
         const slotRatio = slot.pixelWidth / slot.pixelHeight
         let sx, sy, sw, sh
         if (imgRatio > slotRatio) {
            sh = pImg.height; sw = pImg.height * slotRatio; sy = 0; sx = (pImg.width - sw) / 2
         } else {
            sw = pImg.width; sh = pImg.width / slotRatio; sx = 0; sy = (pImg.height - sh) / 2
         }
         ctx.drawImage(pImg, sx, sy, sw, sh, slot.pixelLeft, slot.pixelTop, slot.pixelWidth, slot.pixelHeight)
      }
    }
    
    ctx.drawImage(img, 0, 0)
    
    if (currentFrame.value.dynamicTexts) {
      currentFrame.value.dynamicTexts.forEach(dText => {
        const x = (parseFloat(dText.left) / 100) * canvas.width;
        const y = (parseFloat(dText.top) / 100) * canvas.height;
        const w = (parseFloat(dText.width) / 100) * canvas.width;
        
        ctx.fillStyle = dText.color;
        ctx.font = dText.canvasFont(canvas.width);
        ctx.textAlign = dText.align || 'left';
        ctx.textBaseline = 'middle';
        
        const text = dText.render();
        let drawX = x;
        if (ctx.textAlign === 'center') drawX = x + (w / 2);
        else if (ctx.textAlign === 'right') drawX = x + w;

        ctx.fillText(text, drawX, y);
      });
    }
    
    return canvas.toDataURL('image/png', 1.0)
  }

  const photoGrid = document.getElementById('photo-grid-preview')
  const canvas = await html2canvas(photoGrid, { backgroundColor: null, scale: 2, useCORS: true })
  return canvas.toDataURL('image/png')
}

// Generate final photobooth image for Results
const generateFinalImage = async () => {
  try {
    const finalImage = await createNativeImage()
    
    // Store in localStorage for results page
    localStorage.setItem('photoboothResult', finalImage)
    localStorage.setItem('photoboothPhotos', JSON.stringify(capturedPhotos.value))
    localStorage.setItem('photoboothFrame', selectedFrame.value)
    localStorage.setItem('photoboothFilter', selectedFilter.value)
    
    // Navigate to results
    router.push({
      path: '/results',
      query: { 
        filter: selectedFilter.value,
        frame: selectedFrame.value
      }
    })
    
  } catch (error) {
    console.error('Error generating image:', error)
  }
}

// Select frame
const selectFrame = (frameId) => {
  selectedFrame.value = frameId
}

// Open frame modal to change frame
const openFrameModal = () => {
  showFrameModal.value = true
}

// Get frame classes based on selected frame (for CSS frames)
const getFrameClasses = () => {
  if (!currentFrame.value || currentFrame.value.type === 'custom') return ''
  
  const frameClasses = {
    'polaroid': 'bg-white shadow-lg',
    'vintage': 'bg-zinc-900 border-4 border-zinc-800',
    'retro': 'bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500',
    'kawaii': 'bg-pink-200 border-4 border-pink-300',
    'minimal': 'bg-white border border-zinc-200',
    'grunge': 'bg-zinc-800 border-4 border-zinc-700',
    'news': 'bg-zinc-900 border-4 border-red-600'
  }
  return frameClasses[selectedFrame.value] || ''
}

// Get photo slot classes based on frame
const getPhotoSlotClasses = (index) => {
  const baseClasses = []
  
  if (capturedPhotos.value[index]) {
    baseClasses.push('border-0')
  } else {
    baseClasses.push('border border-dashed')
    if (selectedFrame.value === 'grunge' || selectedFrame.value === 'vintage' || selectedFrame.value === 'news') {
      baseClasses.push('border-zinc-600')
    } else if (selectedFrame.value === 'kawaii') {
      baseClasses.push('border-pink-400')
    } else {
      baseClasses.push('border-zinc-300')
    }
  }
  
  return baseClasses.join(' ')
}

// Get grid columns based on frame count
const getGridCols = () => {
  if (!currentFrame.value) return 1
  const count = currentFrame.value.count
  if (count === 1) return 1
  if (count === 2) return 2
  if (count === 3) return 1 // vertical strip
  if (count === 4) return 2
  return 2
}

// Download current grid efficiently and exactly mapped
const downloadGrid = async () => {
  try {
    const finalImage = await createNativeImage()
    const link = document.createElement('a')
    link.download = `photobooth-${Date.now()}.png`
    link.href = finalImage
    link.click()
    
    confetti({ particleCount: 150, spread: 120, origin: { y: 0.5 } })
  } catch (error) {
    console.error('Download error:', error)
  }
}

// Reset photos
const resetPhotos = () => {
  capturedPhotos.value = []
}

// Change frame (resets photos)
const changeFrame = () => {
  showFrameModal.value = true
}

// Change filter
const changeFilter = (filterId) => {
  selectedFilter.value = filterId
}

// Lifecycle
onMounted(() => {
  startCamera()
})

onUnmounted(() => {
  stopCamera()
})
</script>

<template>
  <div class="bg-background text-on-background font-body selection:bg-primary selection:text-on-primary h-screen flex flex-col overflow-hidden">
    
    <!-- Frame Selection Modal -->
    <div v-if="showFrameModal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <!-- Modal Header -->
        <div class="p-4 border-b border-zinc-200 text-center relative">
          <h2 class="font-headline font-black text-xl text-zinc-900 uppercase tracking-tight">Choose Your Frame</h2>
          <p class="text-zinc-500 text-sm mt-1">Select a frame template before taking photos</p>
          <div v-if="isProcessingTemplate" class="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <span class="material-symbols-outlined animate-spin text-primary">sync</span>
            <span class="text-xs text-primary font-bold">Processing Template...</span>
          </div>
        </div>
        
        <!-- Frame Grid -->
        <div class="p-4 overflow-y-auto max-h-[60vh]">
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
            <button 
              v-for="frame in frames" 
              :key="frame.id"
              @click="confirmFrameSelection(frame.id)"
              class="group relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all hover:scale-[1.02] hover:shadow-lg"
              :class="selectedFrame === frame.id ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-zinc-200 hover:border-zinc-400'"
            >
              <!-- Custom frame preview -->
              <div v-if="frame.type === 'custom'" class="w-full h-full">
                <img :src="frame.image" class="w-full h-full object-cover" :alt="frame.name" />
              </div>
              
              <!-- CSS frame preview -->
              <div v-else class="w-full h-full p-2 bg-zinc-100">
                <div class="w-full h-full rounded-lg flex items-center justify-center" :class="frame.preview">
                  <span class="material-symbols-outlined text-3xl" :class="frame.id === 'grunge' || frame.id === 'vintage' ? 'text-zinc-400' : 'text-zinc-600'">{{ frame.icon }}</span>
                </div>
              </div>
              
              <!-- Frame name badge -->
              <div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-6">
                <div class="flex items-center justify-between">
                  <span class="font-headline font-bold text-white text-xs uppercase">{{ frame.name }}</span>
                  <span class="bg-white/20 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">{{ frame.count }} foto</span>
                </div>
              </div>
              
              <!-- Selected check -->
              <div v-if="selectedFrame === frame.id" class="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <span class="material-symbols-outlined text-white text-sm">check</span>
              </div>
            </button>
          </div>
        </div>
        
        <!-- Modal Footer -->
        <div class="p-4 border-t border-zinc-200 bg-zinc-50">
          <p class="text-center text-zinc-500 text-xs">
            <span class="material-symbols-outlined text-sm align-middle mr-1">info</span>
            Click on a frame to start taking photos
          </p>
        </div>
      </div>
    </div>

    <!-- Compact Header -->
    <header class="w-full z-50 bg-white/90 backdrop-blur-xl border-b border-zinc-200">
      <div class="flex justify-between items-center px-4 py-2 max-w-[1920px] mx-auto">
        <RouterLink to="/" class="text-lg font-black tracking-tighter text-zinc-900">
          VIBE_BOOTH
        </RouterLink>
        <div class="flex gap-2 items-center">
          <button v-if="selectedFrame" @click="changeFrame" class="bg-zinc-100 text-zinc-700 px-3 py-1.5 rounded-full font-headline font-bold text-xs uppercase tracking-tight hover:bg-zinc-200 transition-all duration-300 flex items-center gap-1">
            <span class="material-symbols-outlined text-sm">{{ currentFrame?.icon }}</span>
            {{ currentFrame?.name }}
          </button>
          <button v-if="capturedPhotos.length > 0" @click="resetPhotos" class="bg-zinc-200 text-zinc-700 px-4 py-1.5 rounded-full font-headline font-bold text-xs uppercase tracking-tight hover:bg-zinc-300 transition-all duration-300">
            Reset
          </button>
          <button v-if="capturedPhotos.length > 0 && !needsMorePhotos" @click="downloadGrid" class="bg-primary text-on-primary px-4 py-1.5 rounded-full font-headline font-extrabold text-xs uppercase tracking-tight active:scale-95 hover:opacity-80 transition-all duration-300">
            Download
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content - Compact Layout -->
    <main class="flex-1 flex flex-col lg:flex-row gap-3 p-3 overflow-hidden">
      <!-- Left Section: Camera + Controls -->
      <div class="flex-1 flex flex-col gap-2 min-h-0">
        <!-- Live Camera Preview Area -->
        <div class="relative flex-1 min-h-0 bg-black rounded-2xl overflow-hidden shadow-lg">
          <!-- Camera Error -->
          <div v-if="cameraError" class="absolute inset-0 flex items-center justify-center bg-zinc-100 z-30">
            <div class="text-center p-4">
              <span class="material-symbols-outlined text-4xl text-zinc-400">no_photography</span>
              <p class="mt-2 text-zinc-600 font-headline text-sm">{{ cameraError }}</p>
            </div>
          </div>

          <!-- Live Video Feed -->
          <video 
            ref="videoRef" 
            autoplay 
            playsinline
            :class="filters.find(f => f.id === selectedFilter)?.class"
            class="w-full h-full object-cover"
          ></video>

          <!-- Hidden canvas for capturing -->
          <canvas ref="canvasRef" class="hidden"></canvas>

          <!-- Countdown Overlay -->
          <div v-if="countdown > 0" class="absolute inset-0 flex items-center justify-center bg-black/50 z-40">
            <div class="text-white text-8xl font-black font-headline animate-ping">{{ countdown }}</div>
          </div>

          <!-- Grain Overlay -->
          <div class="grain-overlay"></div>

          <!-- Focus Corners - Smaller -->
          <div class="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-white/40 rounded-tl-lg"></div>
          <div class="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-white/40 rounded-tr-lg"></div>
          <div class="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-white/40 rounded-bl-lg"></div>
          <div class="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-white/40 rounded-br-lg"></div>

          <!-- Status Indicator - Compact -->
          <div v-if="currentFrame" class="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/70 backdrop-blur-xl px-3 py-1.5 rounded-full">
            <div class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span class="font-headline text-[10px] tracking-wider uppercase font-bold text-white">
              {{ currentFrame.name }} {{ capturedPhotos.length }}/{{ currentFrame.count }}
            </span>
          </div>
        </div>

        <!-- Controls Row: Shutter + Filters - All in One Line -->
        <div class="flex items-center gap-3 bg-white rounded-xl p-2 shadow-md border border-zinc-100">
          <!-- Shutter Button -->
          <button 
            @click="startCountdown" 
            :disabled="isCapturing || !selectedFrame || (!needsMorePhotos && capturedPhotos.length > 0)"
            class="w-14 h-14 rounded-full bg-white p-1 shadow-lg hover:shadow-xl active:scale-95 transition-all ring-2 ring-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          >
            <div class="w-full h-full rounded-full border-2 border-white ring-2 ring-primary bg-[#9cff93] flex items-center justify-center transition-all hover:bg-primary">
              <div class="w-3 h-3 bg-white rounded-full"></div>
            </div>
          </button>

          <!-- Filter Chips - Scrollable -->
          <div class="flex-1 flex gap-1.5 overflow-x-auto scrollbar-hide">
            <button 
              v-for="filter in filters" 
              :key="filter.id"
              @click="changeFilter(filter.id)"
              :class="selectedFilter === filter.id ? 'bg-primary text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'"
              class="px-3 py-1.5 rounded-full font-headline text-[10px] font-bold uppercase tracking-wide transition-all active:scale-95 whitespace-nowrap flex-shrink-0"
            >
              {{ filter.name }}
            </button>
          </div>
        </div>
      </div>

      <!-- Right Section: Preview Grid -->
      <div v-if="selectedFrame && capturedPhotos.length > 0" class="w-full lg:w-80 flex-shrink-0">
        <div class="bg-white rounded-xl p-3 shadow-md border border-zinc-100 h-full flex flex-col">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-headline font-black text-sm text-zinc-900 uppercase">Preview</h3>
            <span class="text-[10px] font-headline font-bold text-zinc-500">
              {{ capturedPhotos.length }}/{{ currentFrame.count }}
            </span>
          </div>
          
          <!-- Photo Grid with Frame -->
          <div 
            id="photo-grid-preview"
            class="rounded-xl flex-1 overflow-hidden relative"
            :class="isCustomFrame ? '' : getFrameClasses()"
          >
            <!-- Custom Frame (foto di belakang frame transparan) -->
            <template v-if="isCustomFrame">
              <div class="relative w-full">
                <!-- Photo slots positioned absolutely BEHIND the frame -->
                <div 
                  v-for="(slot, index) in currentFrame.photoSlots" 
                  :key="index"
                  class="absolute overflow-hidden z-10"
                  :style="{
                    top: slot.top,
                    left: slot.left,
                    width: slot.width,
                    height: slot.height
                  }"
                >
                  <img 
                    v-if="capturedPhotos[index]" 
                    :src="capturedPhotos[index]" 
                    class="w-full h-full object-cover"
                    alt="Captured photo"
                  />
                </div>
                <!-- Frame overlay image ON TOP -->
                <img 
                  :src="processedFrameImage || currentFrame.image" 
                  class="relative w-full h-auto z-20 drop-shadow-sm pointer-events-none"
                  :alt="currentFrame.name"
                  crossorigin="anonymous"
                />
                
                <!-- Dynamic Text Overlay Elements -->
                <div 
                  v-for="(dText, idx) in currentFrame.dynamicTexts || []" 
                  :key="'dtext-'+idx" 
                  class="absolute z-30 flex items-center justify-center font-headline whitespace-nowrap"
                  :style="{
                    top: dText.top,
                    left: dText.left,
                    width: dText.width,
                    color: dText.color,
                    fontSize: dText.cssFontSize,
                    transform: 'translateY(-50%)'
                  }"
                >
                  {{ dText.render() }}
                </div>
              </div>
            </template>
            
            <!-- CSS Frame -->
            <template v-else>
              <!-- Frame Header for specific frames -->
              <div v-if="selectedFrame === 'news'" class="bg-red-600 text-white px-2 py-1 text-center">
                <span class="font-headline font-black text-[10px] uppercase tracking-wider">BREAKING NEWS</span>
              </div>
              
              <div 
                :class="{
                  'grid gap-1': true,
                  'grid-cols-1': getGridCols() === 1,
                  'grid-cols-2': getGridCols() === 2,
                  'p-2': selectedFrame !== 'minimal',
                  'p-1': selectedFrame === 'minimal'
                }"
              >
                <div 
                  v-for="(photo, index) in currentFrame.count" 
                  :key="index"
                  class="relative bg-white rounded overflow-hidden"
                  :class="[
                    getPhotoSlotClasses(index),
                    currentFrame.count === 3 || currentFrame.count === 4 ? 'aspect-[4/3]' : 'aspect-square'
                  ]"
                >
                  <div 
                    v-if="capturedPhotos[index]" 
                    class="w-full h-full bg-cover bg-center bg-no-repeat"
                    :style="`background-image: url('${capturedPhotos[index]}')`"
                  ></div>
                  <div v-else class="absolute inset-0 flex items-center justify-center bg-zinc-100">
                    <span class="material-symbols-outlined text-2xl text-zinc-300">add_a_photo</span>
                  </div>
                </div>
              </div>
              
              <!-- Frame Footer based on type -->
              <div v-if="selectedFrame === 'polaroid'" class="bg-white px-2 py-2 text-center">
                <span class="font-headline font-bold text-[10px] text-zinc-400 uppercase tracking-wider">VIBE_BOOTH</span>
              </div>
              <div v-else-if="selectedFrame === 'vintage'" class="flex justify-center gap-1 py-1 bg-zinc-900">
                <div v-for="i in 8" :key="i" class="w-2 h-2 rounded-full bg-zinc-700"></div>
              </div>
              <div v-else-if="selectedFrame === 'kawaii'" class="bg-pink-200 px-2 py-1 text-center flex justify-center gap-1">
                <span class="text-xs">✨</span>
                <span class="font-headline font-bold text-[10px] text-pink-600">kawaii!</span>
                <span class="text-xs">💕</span>
              </div>
              <div v-else-if="selectedFrame === 'news'" class="bg-red-700 text-white px-2 py-1 text-center">
                <span class="font-headline font-bold text-[8px] uppercase">LIVE • {{ new Date().toLocaleDateString() }}</span>
              </div>
              <div v-else-if="selectedFrame === 'retro'" class="text-center py-1">
                <span class="font-headline font-black text-[10px] text-white uppercase tracking-[0.2em]">★ VIBE ★</span>
              </div>
            </template>
          </div>

          <!-- Progress / Actions -->
          <div class="mt-2">
            <div v-if="needsMorePhotos">
              <div class="w-full bg-zinc-200 rounded-full h-1.5 overflow-hidden">
                <div class="bg-primary h-1.5 rounded-full transition-all duration-500" :style="{ width: `${(capturedPhotos.length / currentFrame.count) * 100}%` }"></div>
              </div>
              <p class="text-center text-[10px] text-zinc-500 font-headline font-bold mt-1">
                {{ currentFrame.count - capturedPhotos.length }} more photo{{ currentFrame.count - capturedPhotos.length > 1 ? 's' : '' }}
              </p>
            </div>
            <div v-else class="flex gap-1.5">
              <button @click="generateFinalImage" class="flex-1 bg-primary text-white px-3 py-2 rounded-lg font-headline font-bold text-xs uppercase hover:opacity-90 transition-all active:scale-95">
                Done
              </button>
              <button @click="downloadGrid" class="flex-1 bg-zinc-100 text-zinc-700 px-3 py-2 rounded-lg font-headline font-bold text-xs uppercase hover:bg-zinc-200 transition-all active:scale-95">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Placeholder when no frame selected -->
      <div v-else-if="!showFrameModal && selectedFrame && capturedPhotos.length === 0" class="w-full lg:w-80 flex-shrink-0">
        <div class="bg-white rounded-xl p-4 shadow-md border border-zinc-100 h-full flex flex-col items-center justify-center text-center">
          <div class="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-3">
            <span class="material-symbols-outlined text-3xl text-zinc-400">photo_camera</span>
          </div>
          <h3 class="font-headline font-black text-sm text-zinc-900 uppercase mb-1">Ready to Capture</h3>
          <p class="text-zinc-500 text-xs">
            Using <strong>{{ currentFrame?.name }}</strong> frame<br/>
            Take {{ currentFrame?.count }} photo{{ currentFrame?.count > 1 ? 's' : '' }} to complete
          </p>
          <button @click="changeFrame" class="mt-3 text-primary text-xs font-bold hover:underline">
            Change Frame
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.grain-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none;
  z-index: 10;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3BaseFilter id='filter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/feFilter%3E%3Crect width='100%25' height='100%25' filter='url(%23filter)'/%3E%3C/svg%3E");
}

/* Filter Effects */
.filter-cyberlime {
  filter: hue-rotate(90deg) saturate(2) contrast(1.2);
}

.filter-noir {
  filter: grayscale(100%) contrast(1.3);
}

.filter-glow {
  filter: saturate(1.5) contrast(1.1) brightness(1.1);
  animation: glow-pulse 2s ease-in-out infinite;
}

.filter-analog {
  filter: sepia(40%) contrast(1.1);
}

.filter-heatmap {
  filter: hue-rotate(180deg) saturate(3);
}

@keyframes glow-pulse {
  0%, 100% {
    filter: saturate(1.5) contrast(1.1) brightness(1.1);
  }
  50% {
    filter: saturate(1.8) contrast(1.15) brightness(1.15);
  }
}

/* Video mirror effect for selfie mode */
video {
  transform: scaleX(-1);
}

/* Hide scrollbar for filter chips */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* Frame specific styles */
.frame-polaroid {
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}

.frame-vintage::before,
.frame-vintage::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 12px;
  background: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 8px,
    #1a1a1a 8px,
    #1a1a1a 16px
  );
}

.frame-retro {
  animation: retro-glow 2s ease-in-out infinite;
}

@keyframes retro-glow {
  0%, 100% { box-shadow: 0 0 10px rgba(236, 72, 153, 0.5), 0 0 20px rgba(168, 85, 247, 0.3); }
  50% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.7), 0 0 40px rgba(168, 85, 247, 0.5); }
}

.frame-grunge {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E");
}
</style>
