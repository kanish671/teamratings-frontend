<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { fixtures, teams } from '@/data/mockData'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import VirtualPitch from '@/components/VirtualPitch.vue'
import Fieldset from 'primevue/fieldset'
import type { Fixture, Team, Player } from '@/types'

const route = useRoute()
const matchId = route.params.matchId as string

const match = computed(() => {
  const fixture = fixtures.find((f: Fixture) => f.id === matchId)
  if (!fixture) return null

  return {
    ...fixture,
    homeTeam: teams.find((t: Team) => t.id === fixture.homeTeamId),
    awayTeam: teams.find((t: Team) => t.id === fixture.awayTeamId),
  }
})

const allPlayers = computed(() => {
  if (!match.value) return []
  return [...match.value.players.home, ...match.value.players.away]
})

const goalScorers = computed(() => {
  if (!match.value) return []
  return allPlayers.value.filter((p: Player) => p.stats.goals && p.stats.goals.length > 0)
})

const getPlayerById = (playerId: string) => {
  return allPlayers.value.find((p: Player) => p.id === playerId)
}

const ownGoalScorers = computed(() => {
  if (!match.value) return []
  return allPlayers.value.filter((p: Player) => p.stats.ownGoals && p.stats.ownGoals > 0)
})

const yellowCardPlayers = computed(() => {
  if (!match.value) return []
  return allPlayers.value.filter((p: Player) => p.stats.yellowCards && p.stats.yellowCards > 0)
})

const redCardPlayers = computed(() => {
  if (!match.value) return []
  return allPlayers.value.filter((p: Player) => p.stats.redCards && p.stats.redCards > 0)
})
</script>

<template>
  <div class="page-wrapper" v-if="match">
    <h2>
      {{ match.homeTeam?.name }} {{ match.score.home }} - {{ match.score.away }}
      {{ match.awayTeam?.name }}
    </h2>

    <Fieldset legend="Match Stats" :toggleable="true" :collapsed="true" class="match-stats">
      <div class="stats-grid">
        <div>
          <h4>
            <div class="stat-icon goal-icon"></div>
            Goal Scorers
          </h4>
          <ul>
            <li v-for="player in goalScorers" :key="player.id">
              <div v-for="goal in player.stats.goals" :key="goal.minute">
                {{ player.name }} ({{ goal.minute }}')
                <small v-if="goal.assistedBy">
                  (assist by {{ getPlayerById(goal.assistedBy)?.name }})
                </small>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <h4>
            <div class="stat-icon goal-icon own-goal-icon"></div>
            Own Goals
          </h4>
          <ul>
            <li v-for="player in ownGoalScorers" :key="player.id">
              {{ player.name }}
            </li>
          </ul>
        </div>
        <div>
          <h4>
            <div class="stat-icon card-icon yellow"></div>
            Yellow Cards
          </h4>
          <ul>
            <li v-for="player in yellowCardPlayers" :key="player.id">
              {{ player.name }}
            </li>
          </ul>
        </div>
        <div>
          <h4>
            <div class="stat-icon card-icon red"></div>
            Red Cards
          </h4>
          <ul>
            <li v-for="player in redCardPlayers" :key="player.id">
              {{ player.name }}
            </li>
          </ul>
        </div>
      </div>
    </Fieldset>

    <VirtualPitch :players="match.players" />

    <div class="player-tables">
      <div class="team-table">
        <h3>{{ match.homeTeam?.name }}</h3>
        <DataTable :value="match.players.home">
          <Column field="name" header="Player"></Column>
          <Column field="position" header="Position"></Column>
          <Column field="minutesPlayed" header="Mins"></Column>
        </DataTable>
      </div>
      <div class="team-table">
        <h3>{{ match.awayTeam?.name }}</h3>
        <DataTable :value="match.players.away">
          <Column field="name" header="Player"></Column>
          <Column field="position" header="Position"></Column>
          <Column field="minutesPlayed" header="Mins"></Column>
        </DataTable>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  padding: 2rem;
}
.match-stats {
  margin-bottom: 2rem;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.stats-grid h4 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.player-tables {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}
ul {
  list-style-type: none;
  padding-left: 0;
}
li small {
  font-style: italic;
  color: var(--p-text-color-secondary);
}
.stat-icon {
  width: 12px;
  height: 12px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  border-radius: 50%;
}
.goal-icon {
  background-color: #fff;
  background-image: url('../assets/goal.svg');
}
.goal-icon.own-goal-icon {
  filter: invert(15%) sepia(90%) saturate(7450%) hue-rotate(357deg) brightness(100%) contrast(119%);
}
.card-icon {
  width: 8px;
  height: 11px;
  border-radius: 1px;
}
.card-icon.yellow {
  background-color: #ffeb3b;
}
.card-icon.red {
  background-color: #f44336;
}
</style>
