import { createRouter, createWebHistory } from 'vue-router'
import accountView from '@/views/account.view.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/account',
      name: 'account',
      component: accountView
    }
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
