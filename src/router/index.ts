import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    {
      path: '/anuncios',
      name: 'admin-vehicles',
      component: () => import('../views/AdminVehicles.vue'),
    },
    {
      path: '/anuncios/novo',
      name: 'vehicle-new',
      component: () => import('../views/VehicleForm.vue'),
    },
    {
      path: '/anuncios/:id/editar',
      name: 'vehicle-edit',
      component: () => import('../views/VehicleForm.vue'),
      props: true,
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

export default router;
