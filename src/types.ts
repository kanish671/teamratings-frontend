export interface League {
  id: string
  name: string
  logo: string
}

export interface Team {
  id: string
  name: string
  logo: string
}

export interface Goal {
  minute: number
  assistedBy?: string // Player ID
}

export interface Player {
  id: string
  name: string
  position: string
  minutesPlayed: number
  stats: {
    goals?: Goal[]
    assists?: number
    yellowCards?: number
    redCards?: number
    ownGoals?: number
  }
  userRating?: number // Optional for v-model binding
}

export interface Fixture {
  id: string
  leagueId: string
  date: string
  homeTeamId: string
  awayTeamId: string
  score: {
    home: number
    away: number
  }
  players: {
    home: Player[]
    away: Player[]
  }
}
