import type { Fixture, League, Team } from '@/types'

export const leagues: League[] = [
  { id: 'epl', name: 'English Premier League', logo: 'https://example.com/epl.png' },
  { id: 'bundesliga', name: 'Bundesliga', logo: 'https://example.com/bundesliga.png' },
]

export const teams: Team[] = [
  { id: 'ars', name: 'Arsenal', logo: 'https://example.com/arsenal.png' },
  { id: 'mun', name: 'Manchester United', logo: 'https://example.com/manutd.png' },
]

export const fixtures: Fixture[] = [
  {
    id: 'match-101',
    leagueId: 'epl',
    date: new Date().toISOString().split('T')[0], // Today's date
    homeTeamId: 'ars',
    awayTeamId: 'mun',
    score: {
      home: 2,
      away: 3,
    },
    players: {
      home: [
        {
          id: 'p0',
          name: 'Aaron Ramsdale',
          position: 'GK',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p4',
          name: 'Ben White',
          position: 'RB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 1 },
        },
        {
          id: 'p2',
          name: 'William Saliba',
          position: 'RCB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p6',
          name: 'Gabriel Magalhães',
          position: 'LCB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 1, ownGoals: 0 },
        },
        {
          id: 'p35',
          name: 'Oleksandr Zinchenko',
          position: 'LB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p8',
          name: 'Martin Ødegaard',
          position: 'RCM',
          minutesPlayed: 90,
          stats: { goals: [], assists: 1, yellowCards: 1, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p41',
          name: 'Declan Rice',
          position: 'CDM',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p29',
          name: 'Kai Havertz',
          position: 'LCM',
          minutesPlayed: 85,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p1',
          name: 'Bukayo Saka',
          position: 'RW',
          minutesPlayed: 90,
          stats: {
            goals: [{ minute: 45, assistedBy: 'p8' }],
            assists: 1,
            yellowCards: 1,
            redCards: 0,
            ownGoals: 0,
          },
        },
        {
          id: 'p9',
          name: 'Gabriel Jesus',
          position: 'ST',
          minutesPlayed: 90,
          stats: { goals: [{ minute: 72 }], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p11',
          name: 'Gabriel Martinelli',
          position: 'LW',
          minutesPlayed: 76,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
      ],
      away: [
        {
          id: 'p24',
          name: 'André Onana',
          position: 'GK',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p29',
          name: 'Aaron Wan-Bissaka',
          position: 'RB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p19',
          name: 'Raphaël Varane',
          position: 'RCB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p6',
          name: 'Lisandro Martínez',
          position: 'LCB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 1, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p23',
          name: 'Luke Shaw',
          position: 'LB',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p18',
          name: 'Casemiro',
          position: 'RDM',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 1, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p14',
          name: 'Christian Eriksen',
          position: 'LDM',
          minutesPlayed: 80,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p16',
          name: 'Bruno Fernandes',
          position: 'AM',
          minutesPlayed: 90,
          stats: { goals: [], assists: 1, yellowCards: 1, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p21',
          name: 'Antony',
          position: 'RW',
          minutesPlayed: 75,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p17',
          name: 'Rasmus Højlund',
          position: 'ST',
          minutesPlayed: 90,
          stats: { goals: [], yellowCards: 0, redCards: 0, ownGoals: 0 },
        },
        {
          id: 'p15',
          name: 'Marcus Rashford',
          position: 'LW',
          minutesPlayed: 85,
          stats: {
            goals: [{ minute: 25 }, { minute: 60, assistedBy: 'p16' }],
            yellowCards: 0,
            redCards: 0,
            ownGoals: 0,
          },
        },
      ],
    },
  },
]
