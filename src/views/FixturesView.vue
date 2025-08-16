<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { fixtures, teams, leagues } from '@/data/mockData'
import Card from 'primevue/card'
import Button from 'primevue/button'
import type { Fixture, League, Team } from '@/types'

const route = useRoute()
const leagueId = route.params.leagueId as string

const league = computed(() => leagues.find((l: League) => l.id === leagueId))

const todaysFixtures = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return fixtures
    .filter((f: Fixture) => f.leagueId === leagueId && f.date === today)
    .map((fixture: Fixture) => {
      return {
        ...fixture,
        homeTeam: teams.find((t: Team) => t.id === fixture.homeTeamId),
        awayTeam: teams.find((t: Team) => t.id === fixture.awayTeamId),
      }
    })
})
</script>

<template>
  <div class="page-wrapper">
    <h2>{{ league?.name }} - Today's Fixtures</h2>
    <div v-if="todaysFixtures.length > 0" class="fixtures-list">
      <Card v-for="fixture in todaysFixtures" :key="fixture.id">
        <template #title>
          {{ fixture.homeTeam?.name }} {{ fixture.score.home }} - {{ fixture.score.away }}
          {{ fixture.awayTeam?.name }}
        </template>
        <template #footer>
          <RouterLink :to="`/match/${fixture.id}`">
            <Button label="View Match" icon="pi pi-arrow-right" icon-pos="right" />
          </RouterLink>
        </template>
      </Card>
    </div>
    <div v-else>
      <p>No fixtures for this league today.</p>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  padding: 2rem;
}
.fixtures-list {
  display: grid;
  gap: 1rem;
}
</style>
