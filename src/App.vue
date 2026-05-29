<template>
  <div class="app-shell">

    <!-- Sidebar solo en rutas autenticadas -->
    <Sidebar v-if="showSidebar" />

    <!-- Contenido principal -->
    <main :class="['app-main', { 'app-main--with-sidebar': showSidebar }]">
      <RouterView />
    </main>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from './components/layout/Sidebar.vue'

const route = useRoute()

// No mostrar sidebar en login
const showSidebar = computed(() => route.path !== '/login')
</script>

<style>
@import './styles/variables.css';

.app-shell {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

.app-main {
  flex: 1;
  min-height: 100vh;
  padding: 40px;
  background: var(--bg);
  transition: margin-left var(--transition);
}

.app-main--with-sidebar {
  margin-left: var(--sidebar-width);
}

/* Cuando el sidebar está colapsado ajusta el main */
:has(.sidebar--collapsed) .app-main--with-sidebar {
  margin-left: var(--sidebar-collapsed-width);
}

@media (max-width: 900px) {
  .app-main--with-sidebar {
    margin-left: 0;
  }
}
</style>