<script setup lang="ts">
import type { Player } from '@/types'

defineProps<{
  players: {
    home: Player[]
    away: Player[]
  }
}>()

// Position mapping for a horizontal pitch layout (team on the left half)
const positionMap: Record<string, { top: string; left: string }> = {
  // Goalkeeper
  GK: { top: '50%', left: '5%' },

  // --- Defenders ---
  // 5-back
  RWB: { top: '90%', left: '20%' },
  LWB: { top: '10%', left: '20%' },
  // 4-back
  RB: { top: '85%', left: '15%' },
  LB: { top: '15%', left: '15%' },
  // Universal Center-backs
  RCB: { top: '65%', left: '15%' },
  CB: { top: '50%', left: '15%' },
  LCB: { top: '35%', left: '15%' },

  // --- Midfielders ---
  RDM: { top: '60%', left: '25%' },
  LDM: { top: '40%', left: '25%' },
  CDM: { top: '50%', left: '25%' },
  RCM: { top: '70%', left: '30%' },
  LCM: { top: '30%', left: '30%' },
  RM: { top: '85%', left: '33%' },
  LM: { top: '15%', left: '33%' },
  AM: { top: '50%', left: '37%' },

  // --- Forwards ---
  RW: { top: '80%', left: '42%' },
  LW: { top: '20%', left: '42%' },
  ST: { top: '50%', left: '46%' },
}

function getPositionStyle(position: string, teamType: 'home' | 'away') {
  const pos = positionMap[position] || { top: '50%', left: '50%' } // Default to center
  if (teamType === 'away') {
    // Away team on the right half, flip both left and top coordinates
    return {
      top: `${100 - parseFloat(pos.top)}%`,
      left: `${100 - parseFloat(pos.left)}%`,
    }
  }
  // Home team on the left half
  return pos
}
</script>

<template>
  <div class="virtual-pitch-wrapper">
    <div class="pitch">
      <div
        v-for="player in players.home"
        :key="player.id"
        class="player-container"
        :style="getPositionStyle(player.position, 'home')"
      >
        <div class="player-marker home">
          <div class="player-stats-icons">
            <div
              v-if="player.stats.goals && player.stats.goals.length > 0"
              class="stat-icon goal-icon"
              :title="`Goals: ${player.stats.goals.length}`"
            >
              <span v-if="player.stats.goals.length > 1">
                {{ player.stats.goals }}
              </span>
            </div>
            <div
              v-if="player.stats.ownGoals && player.stats.ownGoals > 0"
              class="stat-icon goal-icon own-goal-icon"
              title="Own Goal"
            ></div>
            <div
              v-if="player.stats.assists && player.stats.assists > 0"
              class="stat-icon assist-icon"
              :title="`Assists: ${player.stats.assists}`"
            >
              <span v-if="player.stats.assists > 1">
                {{ player.stats.assists }}
              </span>
            </div>
            <div
              v-if="player.stats.yellowCards && player.stats.yellowCards > 0"
              class="stat-icon card-icon yellow"
              title="Yellow Card"
            ></div>
            <div
              v-if="player.stats.redCards && player.stats.redCards > 0"
              class="stat-icon card-icon red"
              title="Red Card"
            ></div>
          </div>
        </div>
        <span class="player-name">{{ player.name.split(' ').pop() }}</span>
      </div>
      <div
        v-for="player in players.away"
        :key="player.id"
        class="player-container"
        :style="getPositionStyle(player.position, 'away')"
      >
        <div class="player-marker away">
          <div class="player-stats-icons">
            <div
              v-if="player.stats.goals && player.stats.goals.length > 0"
              class="stat-icon goal-icon"
              :title="`Goals: ${player.stats.goals}`"
            >
              <span v-if="player.stats.goals.length > 1">
                {{ player.stats.goals.length }}
              </span>
            </div>
            <div
              v-if="player.stats.ownGoals && player.stats.ownGoals > 0"
              class="stat-icon goal-icon own-goal-icon"
              title="Own Goal"
            ></div>
            <div
              v-if="player.stats.assists && player.stats.assists > 0"
              class="stat-icon assist-icon"
              :title="`Assists: ${player.stats.assists}`"
            >
              <span v-if="player.stats.assists > 1">
                {{ player.stats.assists }}
              </span>
            </div>
            <div
              v-if="player.stats.yellowCards && player.stats.yellowCards > 0"
              class="stat-icon card-icon yellow"
              title="Yellow Card"
            ></div>
            <div
              v-if="player.stats.redCards && player.stats.redCards > 0"
              class="stat-icon card-icon red"
              title="Red Card"
            ></div>
          </div>
        </div>
        <span class="player-name">{{ player.name.split(' ').pop() }}</span>
      </div>
    </div>
    <div class="legend">
      <div class="legend-item">
        <div class="stat-icon goal-icon"></div>
        <span>Goal</span>
      </div>
      <div class="legend-item">
        <div class="stat-icon goal-icon own-goal-icon"></div>
        <span>Own Goal</span>
      </div>
      <div class="legend-item">
        <div class="stat-icon assist-icon"></div>
        <span>Assist</span>
      </div>
      <div class="legend-item">
        <div class="stat-icon card-icon yellow"></div>
        <span>Yellow Card</span>
      </div>
      <div class="legend-item">
        <div class="stat-icon card-icon red"></div>
        <span>Red Card</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.virtual-pitch-wrapper {
  padding: 1rem 0;
}

.pitch {
  position: relative;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  aspect-ratio: 1050 / 680;
  background-color: #538d32;
  background-image: url('../assets/pitch.svg');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  border-radius: 8px;
}

.player-container {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
}

.player-marker {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: var(--p-primary-color);
  border: 2px solid var(--p-primary-300);
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.7);
  position: relative;

  &.home {
    background-color: var(--p-primary-color);
    border-color: var(--p-primary-300);
  }

  &.away {
    background-color: var(--p-surface-800);
    border-color: var(--p-surface-500);
  }
}

.player-name {
  position: absolute;
  bottom: -22px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
  white-space: nowrap;
  background-color: rgba(0, 0, 0, 0.6);
  padding: 2px 5px;
  border-radius: 4px;
}

.player-stats-icons {
  position: relative;
  width: 100%;
  height: 100%;

  .stat-icon {
    position: absolute;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    box-shadow: 0 0 3px rgba(0, 0, 0, 0.5);
    z-index: 1;
    span {
      font-size: 10px;
      color: cyan;
      left: 10px;
      position: relative;
      top: -10px;
    }

    /* 1 icon */
    &:first-child:last-child {
      right: -10px;
      top: -12px;
    }

    /* 2 icons */
    &:nth-child(1):nth-last-child(2) {
      right: -10px;
      top: -12px;
    }
    &:nth-child(2):nth-last-child(1) {
      left: -10px;
      top: -12px;
    }

    /* 3 icons */
    &:nth-child(1):nth-last-child(3) {
      right: -10px;
      top: -12px;
    }
    &:nth-child(3):nth-last-child(1) {
      left: -10px;
      top: -12px;
    }
    &:nth-child(2):nth-last-child(2) {
      left: 50%;
      transform: translateX(-50%);
      top: -12px;
    }
  }
}

.goal-icon {
  background-color: #fff;
  background-image: url('../assets/goal.svg');
  width: 12px;
  height: 12px;
  border-radius: 50%;
  &.own-goal-icon {
    filter: invert(15%) sepia(90%) saturate(7450%) hue-rotate(357deg) brightness(100%)
      contrast(119%);
  }
}

.assist-icon {
  background-color: transparent;
  background-image: url('../assets/assist.svg');
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.card-icon {
  width: 8px;
  height: 12px;
  border-radius: 1px;

  &.yellow {
    background-color: #ffeb3b;
  }

  &.red {
    background-color: #f44336;
  }
}

.legend {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  margin-top: 1.5rem;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid var(--p-surface-200);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 14px;
  color: var(--p-text-color);

  .stat-icon {
    display: relative;
  }
}
</style>
