import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/board'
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
    {
      path: '/board/:idx',
      name: 'boardDetail',
      component: () => import('../views/BoardDetail.vue')
    },
  ],
})

export default router