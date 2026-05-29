import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',              redirect: '/home' },
    { path: '/login',         component: () => import('../views/LoginView.vue') },
    { path: '/home',          component: () => import('../views/HomeView.vue') },
    { path: '/sucursales',    component: () => import('../views/SucursalesView.vue') },
    { path: '/agentes',       component: () => import('../views/AgentesView.vue') },
    { path: '/metricas',      component: () => import('../views/MetricasView.vue') },
    { path: '/incidentes',    component: () => import('../views/IncidentesView.vue') },
    { path: '/configuracion', component: () => import('../views/ConfiguracionView.vue') },
  ],
})

// Guard: redirect to login if no token
router.beforeEach((to) => {
  const publicRoutes = ['/login']
  const token = localStorage.getItem('token')
  //if (!publicRoutes.includes(to.path) && !token) {
  //  return '/login'
  //}
})

export default router