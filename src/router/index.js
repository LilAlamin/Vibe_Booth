import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../views/LandingPage.vue'
import Camera from '../views/Camera.vue'
import Results from '../views/Results.vue'
import Pricing from '../views/Pricing.vue'
import Support from '../views/Support.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: LandingPage
    },
    {
      path: '/camera',
      name: 'camera',
      component: Camera
    },
    {
      path: '/results',
      name: 'results',
      component: Results
    },
    {
      path: '/pricing',
      name: 'pricing',
      component: Pricing
    },
    {
      path: '/support',
      name: 'support',
      component: Support
    }
  ]
})

export default router
