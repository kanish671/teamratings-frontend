<script setup lang="ts">
import { ref, onMounted, watchEffect } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import Button from 'primevue/button'
import BackButton from '@/components/BackButton.vue'

const isDarkMode = ref(false)

// Set initial theme based on saved preference or system settings
onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    isDarkMode.value = savedTheme === 'dark'
  } else {
    isDarkMode.value = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  }
})

// Watch for changes and apply the theme
watchEffect(() => {
  const className = 'p-dark'
  if (isDarkMode.value) {
    document.documentElement.classList.add(className)
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove(className)
    localStorage.setItem('theme', 'light')
  }
})

const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value
}

const route = useRoute()
</script>

<template>
  <div v-if="route.path !== '/'" class="back-button-container">
    <BackButton />
  </div>
  <Button
    :icon="isDarkMode ? 'pi pi-sun' : 'pi pi-moon'"
    rounded
    text
    class="theme-switcher"
    @click="toggleTheme"
    aria-label="Toggle Dark Mode"
  />
  <RouterView />
</template>

<style scoped>
.back-button-container {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 1000;
}
.theme-switcher {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
}
</style>
