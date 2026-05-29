<template>
  <!-- MOBILE FAB (solo visible en móvil) -->
  <button
    v-if="isMobile"
    class="sidebar__fab"
    @click="toggleSidebar"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  </button>

  <!-- SIDEBAR -->
  <aside 
    :class="[
      'sidebar', 
      { 
        'sidebar--collapsed': isDesktop && isCollapsed,
        'sidebar--mobile-open': isMobile && isMobileOpen 
      }
    ]"
  >
    <!-- TOGGLE BUTTON (solo desktop) -->
    <button 
      v-if="isDesktop" 
      class="sidebar__toggle" 
      @click="toggleSidebar"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>

    <!-- LOGO -->
    <div class="sidebar__logo">
      <!-- Versión expandida (con texto) -->
      <div v-show="!(isDesktop && isCollapsed)" class="sidebar__logo-expanded">
        <div class="sidebar__logo-mark">
          <span class="logo-dat">DAT</span><span class="logo-hua">HUA</span>
        </div>
        <p class="sidebar__logo-sub">Network Intelligence</p>
      </div>

      <!-- Versión colapsada (ícono/imagen centrada) -->
      <div v-show="isDesktop && isCollapsed" class="sidebar__logo-collapsed">
        <img 
          v-if="logoImage && logoImage.loaded" 
          :src="logoImage.url" 
          :alt="logoImage.alt"
          class="sidebar__logo-img"
          @error="handleImageError"
        />
        <svg 
          v-else 
          class="sidebar__logo-icon"
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          stroke-width="1.5"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </div>
    </div>

    <!-- NAVEGACIÓN -->
    <nav class="sidebar__nav">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="sidebar__item"
        @click="handleMobileClose"
      >
        <span class="sidebar__item-icon" v-html="item.icon" />
        <span v-show="isDesktop ? !isCollapsed : true" class="sidebar__item-label">
          {{ item.label }}
        </span>
        <span 
          v-if="item.badge" 
          v-show="isDesktop ? !isCollapsed : true" 
          class="sidebar__badge"
        >
          {{ item.badge }}
        </span>
      </RouterLink>
    </nav>

    <!-- SECCIÓN INFERIOR -->
    <div class="sidebar__bottom">
      <div class="sidebar__divider" />

      <!-- USUARIO -->
      <div class="sidebar__user">
        <div class="sidebar__avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </div>
        <div v-show="isDesktop ? !isCollapsed : true" class="sidebar__user-info">
          <span class="sidebar__user-name">{{ userName }}</span>
          <span class="sidebar__user-role">Administrador</span>
        </div>
      </div>

      <!-- LOGOUT -->
      <button class="sidebar__logout" @click="logout">
        <span class="sidebar__item-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </span>
        <span v-show="isDesktop ? !isCollapsed : true" class="sidebar__item-label">
          Cerrar sesión
        </span>
      </button>
    </div>
  </aside>

  <!-- OVERLAY MÓVIL -->
  <Transition name="overlay">
    <div
      v-if="isMobile && isMobileOpen"
      class="sidebar__overlay"
      @click="handleMobileClose"
    />
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, reactive } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

// Estado
const isCollapsed = ref(false)
const isMobile = ref(false)
const isMobileOpen = ref(false)
const isDesktop = computed(() => !isMobile.value)
const router = useRouter()

// Configuración del logo colapsado
const logoImage = reactive({
  url: '', // Se establecerá en onMounted
  alt: 'DATHUA Logo',
  loaded: false
})

// Función para manejar error de carga de imagen
const handleImageError = () => {
  console.warn('Error cargando el logo, usando icono fallback')
  logoImage.loaded = false
}

// Información del usuario
const userName = computed(() => {
  const token = localStorage.getItem('token')
  if (!token) return 'Usuario'
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return payload.name || payload.username || payload.email?.split('@')[0] || 'Usuario'
  } catch {
    return 'Usuario'
  }
})

// Items de navegación
const navItems = [
  {
    to: '/home',
    label: 'Inicio',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
             <polyline points="9 22 9 12 15 12 15 22"/>
           </svg>`,
  },
  {
    to: '/sucursales',
    label: 'Sucursales',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <rect x="2" y="7" width="20" height="14" rx="2"/>
             <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
           </svg>`,
  },
  {
    to: '/agentes',
    label: 'Agentes',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
             <line x1="9" y1="9" x2="15" y2="15"/>
             <line x1="15" y1="9" x2="9" y2="15"/>
           </svg>`,
  },
  {
    to: '/metricas',
    label: 'Métricas',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
           </svg>`,
  },
  {
    to: '/incidentes',
    label: 'Incidentes',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
             <line x1="12" y1="9" x2="12" y2="13"/>
             <line x1="12" y1="17" x2="12.01" y2="17"/>
           </svg>`,
    badge: '3',
  },
  {
    to: '/configuracion',
    label: 'Configuración',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <circle cx="12" cy="12" r="3"/>
             <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
           </svg>`,
  },
]

// Métodos
const toggleSidebar = () => {
  if (isMobile.value) {
    isMobileOpen.value = !isMobileOpen.value
  } else {
    isCollapsed.value = !isCollapsed.value
    localStorage.setItem('sidebar-collapsed', String(isCollapsed.value))
  }
}

const handleMobileClose = () => {
  if (isMobile.value) {
    isMobileOpen.value = false
  }
}

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}

const checkMobile = () => {
  const wasMobile = isMobile.value
  isMobile.value = window.innerWidth < 900
  
  // Resetear estado móvil al cambiar de tamaño
  if (!isMobile.value && wasMobile) {
    isMobileOpen.value = false
  }
}

// Ciclo de vida - Un solo onMounted con toda la lógica
onMounted(() => {
  // Configurar logo
  logoImage.url = '/src/assets/dathua-logo.png' // Ajusta esta ruta según tu estructura
  logoImage.loaded = true
  
  // Detectar móvil
  checkMobile()
  window.addEventListener('resize', checkMobile)
  
  // Recuperar estado colapsado
  const saved = localStorage.getItem('sidebar-collapsed')
  if (saved === 'true') isCollapsed.value = true
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

// Exportar funciones útiles para usar desde fuera
defineExpose({
  setLogoImage: (imageUrl: string) => {
    logoImage.url = imageUrl
    logoImage.loaded = true
  },
  logoImage
})
</script>

<style scoped>
/* Variables */
.sidebar {
  --sidebar-width: 280px;
  --sidebar-collapsed-width: 80px;
  --sidebar-bg: #0a0c10;
  --sidebar-border: rgba(255, 255, 255, 0.08);
  --sidebar-item: rgba(255, 255, 255, 0.04);
  --sidebar-item-hover: rgba(255, 255, 255, 0.08);
  --primary: #ff6b35;
  --primary-light: #ff8c5a;
  --danger: #ef4444;
  --transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Sidebar Base */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 1000;
  
  width: var(--sidebar-width);
  background: var(--sidebar-bg);
  border-right: 1px solid var(--sidebar-border);
  
  display: flex;
  flex-direction: column;
  
  padding: 20px 16px;
  
  transition: var(--transition);
}

/* Desktop Collapsed */
.sidebar--collapsed {
  width: var(--sidebar-collapsed-width);
}

/* Toggle Button */
.sidebar__toggle {
  width: 36px;
  height: 36px;
  
  display: flex;
  align-items: center;
  justify-content: center;
  
  border: none;
  border-radius: 10px;
  background: var(--sidebar-item);
  color: #9ca3af;
  cursor: pointer;
  
  margin-bottom: 24px;
  
  transition: var(--transition);
}

.sidebar__toggle:hover {
  background: var(--sidebar-item-hover);
  color: white;
}

.sidebar__toggle svg {
  width: 18px;
  height: 18px;
}

/* Logo */
.sidebar__logo {
  padding: 0 4px;
  margin-bottom: 32px;
  flex-shrink: 0;
  min-height: 52px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

/* Versión expandida del logo */
.sidebar__logo-expanded {
  width: 100%;
}

.sidebar__logo-mark {
  font-size: 1.7rem;
  font-weight: 900;
  letter-spacing: 2px;
  line-height: 1;
  white-space: nowrap;
}

.logo-dat {
  color: var(--primary);
}

.logo-hua {
  color: white;
}

.sidebar__logo-sub {
  margin-top: 8px;
  font-size: 0.7rem;
  color: #6b7280;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  white-space: nowrap;
}

/* Versión colapsada del logo (ícono/imagen centrada) */
.sidebar__logo-collapsed {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sidebar__logo-img {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 10px;
}

.sidebar__logo-icon {
  width: 32px;
  height: 32px;
  color: var(--primary);
  stroke-width: 1.5;
}

/* Cuando está colapsado, centramos todo el contenido del logo */
.sidebar--collapsed .sidebar__logo {
  justify-content: center;
  padding: 0;
}

/* Navigation */
.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

.sidebar__item {
  display: flex;
  align-items: center;
  gap: 12px;
  
  padding: 10px 12px;
  border-radius: 12px;
  
  text-decoration: none;
  color: #9ca3af;
  
  transition: var(--transition);
  cursor: pointer;
  
  flex-shrink: 0;
}

.sidebar__item:hover {
  background: var(--sidebar-item-hover);
  color: #e5e7eb;
}

.sidebar__item.router-link-active {
  background: rgba(255, 107, 53, 0.1);
  color: var(--primary);
}

.sidebar__item.router-link-active .sidebar__item-icon svg {
  stroke: var(--primary);
}

/* Icon */
.sidebar__item-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sidebar__item-icon svg {
  width: 20px;
  height: 20px;
  stroke: currentColor;
}

/* Label */
.sidebar__item-label {
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
}

/* Badge */
.sidebar__badge {
  margin-left: auto;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--danger);
  color: white;
  font-size: 0.7rem;
  font-weight: 700;
}

/* Collapsed Styles */
.sidebar--collapsed .sidebar__item {
  justify-content: center;
  padding: 10px 0;
}

.sidebar--collapsed .sidebar__user {
  justify-content: center;
  padding: 8px 0;
}

.sidebar--collapsed .sidebar__logout {
  justify-content: center;
  padding: 10px 0;
}

/* Bottom Section */
.sidebar__bottom {
  flex-shrink: 0;
  margin-top: auto;
}

.sidebar__divider {
  height: 1px;
  margin: 16px 0;
  background: var(--sidebar-border);
}

/* User */
.sidebar__user {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 12px;
  margin-bottom: 8px;
  min-height: 52px;
}

.sidebar__avatar {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: white;
  flex-shrink: 0;
}

.sidebar__avatar svg {
  width: 18px;
  height: 18px;
}

.sidebar__user-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.sidebar__user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: #e5e7eb;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar__user-role {
  font-size: 0.7rem;
  color: #6b7280;
}

/* Logout Button */
.sidebar__logout {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  background: rgba(239, 68, 68, 0.08);
  color: #ef4444;
  font-size: 0.875rem;
  font-weight: 500;
  transition: var(--transition);
}

.sidebar__logout:hover {
  background: rgba(239, 68, 68, 0.15);
}

.sidebar__logout .sidebar__item-icon svg {
  stroke: #ef4444;
}

/* Mobile Styles */
@media (max-width: 899px) {
  .sidebar {
    width: 280px !important;
    transform: translateX(-100%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .sidebar.sidebar--mobile-open {
    transform: translateX(0);
  }
  
  .sidebar__toggle {
    display: none;
  }
  
  /* En móvil siempre mostramos la versión expandida */
  .sidebar__logo-expanded {
    display: block !important;
  }
  
  .sidebar__logo-collapsed {
    display: none !important;
  }
}

/* Overlay */
.sidebar__overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
}

/* Overlay Animation */
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.25s ease;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

/* Mobile FAB */
.sidebar__fab {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1100;
  
  width: 56px;
  height: 56px;
  
  display: none;
  align-items: center;
  justify-content: center;
  
  border: none;
  border-radius: 16px;
  cursor: pointer;
  
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: white;
  
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  
  transition: transform 0.2s, box-shadow 0.2s;
}

.sidebar__fab:active {
  transform: scale(0.95);
}

.sidebar__fab svg {
  width: 24px;
  height: 24px;
}

@media (max-width: 899px) {
  .sidebar__fab {
    display: flex;
  }
}

/* Scrollbar personalizada */
.sidebar__nav::-webkit-scrollbar {
  width: 4px;
}

.sidebar__nav::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar__nav::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.sidebar__nav::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>