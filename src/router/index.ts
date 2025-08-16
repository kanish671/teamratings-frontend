import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'leagues',
      component: () => import('@/views/LeaguesView.vue'),
    },
    {
      path: '/league/:leagueId/fixtures',
      name: 'fixtures',
      component: () => import('@/views/FixturesView.vue'),
    },
    {
      path: '/match/:matchId',
      name: 'match',
      component: () => import('@/views/MatchView.vue'),
    },
  ],
})

export default router
