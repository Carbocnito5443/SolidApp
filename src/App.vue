<template>
  <div class="app-shell">
    <SiteHeader />
    <main>
      <RouterView v-slot="{ Component, route }">
        <Transition name="route-fade" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<script setup>
import SiteHeader from './components/SiteHeader.vue'
</script>
