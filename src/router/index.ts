import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import AddVehicle from '../pages/AddVehicle.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
    },
    {
      path: '/add',
      name: 'Add',
      component: AddVehicle,
    },
  ],
})

export default router
