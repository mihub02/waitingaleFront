import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/board' // 홈 접속 시 목록으로 자동 이동
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/BoardWrite.vue'),
    },
    {
      path: '/board',
      name: 'boardList',
      component: () => import('../views/BoardList.vue'),
    },
  ],
})

export default router