import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import OrganizationAccessView from '../views/OrganizationAccessView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/organizaciones',
      name: 'organizations',
      component: OrganizationAccessView,
    },
  ],
})

export default router
