<script setup lang="ts">
import { leagues } from '@/data/mockData'
import Card from 'primevue/card'
</script>

<template>
  <div class="page-wrapper">
    <h2>Leagues</h2>
    <div class="league-list">
      <RouterLink
        v-for="league in leagues"
        :key="league.id"
        :to="`/league/${league.id}/fixtures`"
        class="league-link"
      >
        <Card>
          <template #title>{{ league.name }}</template>
        </Card>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  padding: 2rem;
}
.league-list {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}
.league-link {
  text-decoration: none;
  color: inherit;
}
</style>
