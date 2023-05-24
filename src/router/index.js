import { createRouter, createWebHistory } from 'vue-router'
import accountView from '@/views/account.view.vue'
import homeView from '@/views/home.view.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/account',
      name: 'account',
      component: accountView
    },
    {
      path: '/',
      name: 'home',
      component: homeView
    },
  ]
})

router.beforeEach((to, from) => {
  if(localStorage.getItem('token')) {
    return true
  } else {
    if(to.name != 'account') {
      router.push('account')
      return false;
    }
  }
})

export default router
