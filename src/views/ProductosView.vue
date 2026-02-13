<script setup>
import productos from '@/data/productos.json'
</script>

<template>
  <div class="py-5">
    <h1 class="text-center mb-4">Nuestros Productos</h1>
    <div class="row justify-content-center">
      <div class="col-md-4">
        <ul class="list-group shadow-sm">
          <RouterLink class="list-group-item d-flex justify-content-between align-items-center"
            v-for="producto in productos" :key="producto.id" :to="{ name: 'Producto', params: { id: producto.id } }">
            {{ producto.nombre }}
            <span class="badge rounded-pill text-bg-primary">Ver detalle</span>
          </RouterLink>
        </ul>
      </div>
    </div>

    <div class="my-4 text-center">
      <RouterLink :to="{ name: 'Home' }" class="btn btn-link text-decoration-none">← Volver al inicio</RouterLink>
    </div>
  </div>
</template>

<style scoped></style>