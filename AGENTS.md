# Agent Guidelines for Photobooth-vibe

## Project Overview
Vue 3 photobooth web application with real-time camera effects, custom frames from Canva, and photo export functionality.

**Stack**: Vue 3 + Vite + Tailwind CSS + Vue Router  
**Language**: JavaScript (no TypeScript)  
**State**: Local component state (no Vuex/Pinia)  
**Node Version**: ^20.19.0 || >=22.12.0

---

## Build & Development Commands

### Essential Commands
```bash
npm install              # Install dependencies
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Production build → dist/
npm run preview          # Preview production build
```

### No Linting/Testing
⚠️ **This project has no linting, formatting, or testing setup.**  
- No ESLint, Prettier, or Vitest configured
- No test commands available
- Manual code review required

---

## Code Style Guidelines

### 1. Component Structure
**Always use `<script setup>` Composition API:**

```vue
<script setup>
// 1. Imports (ordered: Vue core → Router → External → Local)
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import html2canvas from 'html2canvas'

// 2. Router/composables
const router = useRouter()

// 3. Reactive state
const myState = ref(null)

// 4. Computed properties
const computedValue = computed(() => ...)

// 5. Functions
const handleClick = () => { ... }

// 6. Lifecycle hooks
onMounted(() => { ... })
</script>

<template>
  <!-- Template here -->
</template>

<style scoped>
/* Only for animations, filters, pseudo-elements */
</style>
```

**Never use Options API** (`export default { data, methods }`).

### 2. Import Organization
```javascript
// Group 1: Vue core
import { ref, computed, onMounted } from 'vue'

// Group 2: Router
import { useRouter } from 'vue-router'

// Group 3: External libraries
import html2canvas from 'html2canvas'
import confetti from 'canvas-confetti'

// Group 4: Local components
import MyComponent from '@/components/MyComponent.vue'
```

### 3. Naming Conventions
| Type | Convention | Example |
|------|------------|---------|
| **Files** | PascalCase.vue | `Camera.vue`, `LandingPage.vue` |
| **Icons** | IconName.vue | `IconSupport.vue` |
| **Config** | lowercase.config.js | `vite.config.js` |
| **Variables** | camelCase | `capturedPhotos`, `selectedFilter` |
| **Functions** | camelCase verbs | `startCamera()`, `capturePhoto()` |
| **Computed** | camelCase | `currentFrame`, `needsMorePhotos` |
| **Constants** | camelCase arrays | `frames`, `filters` |

### 4. Styling with Tailwind CSS
**Primary approach: Tailwind utility classes (95% of styling)**

```vue
<div class="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all">
  <button class="bg-primary text-white px-6 py-2 rounded-full font-headline font-bold">
    Click Me
  </button>
</div>
```

**Use scoped styles ONLY for:**
- CSS animations (`@keyframes`)
- Filter effects (`.filter-cyberlime`)
- Pseudo-elements (`.frame-vintage::before`)

**Custom Tailwind tokens available:**
- **Colors**: 62 Material Design 3 tokens (`primary`, `secondary`, `tertiary`, `surface`, `on-primary`, etc.)
- **Fonts**: `font-headline` (Plus Jakarta Sans), `font-body` (Be Vietnam Pro)
- **Custom values**: Use arbitrary values freely (`text-[10px]`, `tracking-[0.2em]`)

**Icons**: Use Material Symbols (outlined variant)
```vue
<span class="material-symbols-outlined">photo_camera</span>
```

### 5. Error Handling
**Pattern: Try-catch with reactive error state**

```javascript
const errorMessage = ref('')

const fetchData = async () => {
  try {
    errorMessage.value = ''
    const result = await someAsyncOperation()
    // ... success logic
  } catch (error) {
    console.error('Operation failed:', error)
    errorMessage.value = 'User-friendly error message in Indonesian'
  }
}
```

**Display errors conditionally:**
```vue
<div v-if="errorMessage" class="text-error">{{ errorMessage }}</div>
```

### 6. State Management
**No centralized store.** Use:
- **Local state**: `ref()`, `computed()`
- **Persistence**: `localStorage` for session data
- **Route params**: Query params for passing data between routes

```javascript
// Store in localStorage
localStorage.setItem('photoboothResult', finalImage)

// Navigate with query params
router.push({ path: '/results', query: { filter: 'noir' } })

// Read from localStorage
const result = localStorage.getItem('photoboothResult')
```

### 7. Routing Patterns
**All routes eagerly loaded (no lazy loading):**

```javascript
import Camera from '@/views/Camera.vue'

const routes = [
  { path: '/camera', name: 'camera', component: Camera }
]
```

**Navigate programmatically:**
```javascript
import { useRouter } from 'vue-router'
const router = useRouter()

router.push('/camera')
router.push({ name: 'camera', query: { filter: 'noir' } })
```

---

## Project-Specific Patterns

### Custom Frames System
Frames support two types:
1. **CSS frames**: Styled with Tailwind classes
2. **Custom frames**: PNG images with transparent photo slots

```javascript
const frames = [
  {
    id: 'headlines',
    name: 'Headlines',
    type: 'custom',
    image: '/frames/Headlines.png',
    photoSlots: [
      { top: '20%', left: '50%', width: '47%', height: '52%' }
    ],
    count: 3
  }
]
```

### Canvas & Image Processing
Use `html2canvas` for exports:
```javascript
const canvas = await html2canvas(element, {
  backgroundColor: null,
  scale: 2,
  useCORS: true  // Required for images from /public
})
```

### Camera Access
```javascript
const stream = await navigator.mediaDevices.getUserMedia({
  video: { 
    width: { ideal: 1920 },
    height: { ideal: 1080 },
    facingMode: 'user'
  }
})
```

---

## Path Aliases
```javascript
import Component from '@/components/Component.vue'  // ✅ Use @/ alias
import Component from '../components/Component.vue' // ❌ Avoid relative
```

---

## Common Pitfalls

### ❌ Don't Do This:
```javascript
// Don't use Options API
export default { 
  data() { return {} },
  methods: {}
}

// Don't add TypeScript
const myFunc = (val: string): void => {}

// Don't create global stores
// store/index.js - NO!

// Don't lazy load routes
const Camera = () => import('@/views/Camera.vue')
```

### ✅ Do This Instead:
```javascript
// Use script setup
<script setup>
const myState = ref('')
const handleClick = () => {}
</script>

// Keep JavaScript
const myFunc = (val) => {}

// Use local state
const state = ref({ photos: [] })

// Eager load routes
import Camera from '@/views/Camera.vue'
```

---

## File Structure Reference
```
src/
├── assets/          # CSS, fonts, images
├── components/      # Reusable components
│   └── icons/      # Icon components
├── router/         # Vue Router config
├── views/          # Page components
├── App.vue         # Root component
└── main.js         # Entry point

public/
└── frames/         # Custom frame PNG files
```

---

## Dependencies Reference

### Production
- `vue` - Framework
- `vue-router` - Routing
- `html2canvas` - Image export
- `canvas-confetti` - Celebration effects

### Development
- `vite` - Build tool
- `tailwindcss` - Styling
- `@vitejs/plugin-vue` - Vue support
- `vite-plugin-vue-devtools` - DevTools

---

## Notes for AI Agents
- **Language**: Mixed English/Indonesian (error messages in Indonesian)
- **Large files**: Camera.vue is 1000+ lines (complex image processing logic)
- **No tests**: Manual testing required
- **Accessibility**: Not a focus (no ARIA patterns observed)
- **Browser support**: Modern browsers only (uses native canvas, mediaDevices APIs)
