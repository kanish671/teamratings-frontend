<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from 'primevue/button'

const router = useRouter()

function goBack() {
  router.back()
}
</script>

<template>
  <Button
    :icon="'pi pi-arrow-left'"
    rounded
    text
    @click="goBack"
    class="back-button"
    aria-label="Go Back"
  />
</template>

<style scoped>
.back-button {
  color: var(--p-text-color);
  cursor: pointer;
  font-weight: bold;
}
</style>
