import HomeView from '@/views/HomeView.vue';
import OpinionesView from '@/views/OpinionesView.vue';

import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView,
    },
    {
      path: '/inicio',
      redirect: '/',
    },
    {
      path: '/productos',
      name: 'Productos',
      alias: '/items',
      // Lazy loading de componentes. Solo se cargarán cuando el usuario necesite verlos
      component: () => import('@/views/ProductosView.vue'),
    },
    {
      path: '/producto/:id',
      name: 'Producto',
      props: true,
      component: () => import('@/views/DetalleProductoView.vue'),
      children: [
        {
          path: 'opiniones',
          component: OpinionesView,
          props: true,
          name: 'Opiniones',
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
});

export default router;
