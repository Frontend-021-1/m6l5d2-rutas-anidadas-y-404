<script setup>
import { useRoute } from 'vue-router'

const ruta = useRoute()
const props = defineProps({
  producto: {
    type: Object,
    required: true
  }
})

console.log(ruta)
</script>

<template>
  <div class="border rounded p-4 my-4 shadow-sm">
    <h2>{{ producto.nombre }} - id: {{ producto.id }}</h2>
    <p>Precio: {{ producto.precio }}</p>
    <RouterLink :to="{ name: 'Opiniones', params: { id: producto.id } }" v-if="ruta.name !== 'Opiniones'">↓ Opiniones
    </RouterLink>
    <RouterLink :to="{ name: 'Producto', params: { id: producto.id } }" v-if="ruta.name !== 'Producto'">↑ Cerrar
      opiniones
    </RouterLink>
    <!-- Con rutas anidadas SIEMPRE incluir un nuevo ROUTERVIEW -->
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style scoped>
/* Estilos para la transición */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0
}
</style>