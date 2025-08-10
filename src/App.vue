<script setup>
import { ref, computed, onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import Home from './pages/Home.vue'
import Problem from './pages/Problem.vue'
import Solution from './pages/Solution.vue'
import Cost from './pages/Cost.vue'
import Support from './pages/Support.vue'

// Minimal hash-based router (no dependency)
const route = ref(window.location.hash.replace('#', '') || '/');
const routes = {
  '/': Home,
  '/problem': Problem,
  '/solution': Solution,
  '/cost': Cost,
  '/support': Support,
}
const View = computed(() => routes[route.value] || Home)

onMounted(() => {
  window.addEventListener('hashchange', () => {
    route.value = window.location.hash.replace('#', '') || '/'
  })
})
</script>

<template>
  <NavBar />
  <main class="page">
    <component :is="View" />
  </main>
  <footer class="site-footer">
    <small>© {{ new Date().getFullYear() }} NimbusGuard — Wildfire Prevention via Cloud Seeding</small>
  </footer>
</template>

<style scoped>
.page { padding: 1rem; }
.site-footer { text-align:center; padding: 2rem 1rem; color: #666; }
</style>
