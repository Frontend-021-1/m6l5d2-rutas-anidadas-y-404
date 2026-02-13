<script setup>
import { ref } from 'vue'
import productos from '@/data/productos.json'

const props = defineProps({
  id: String
})

const opiniones = ref([])

opiniones.value = productos.find(producto => producto.id == props.id).opiniones
</script>

<template>
  <div class="my-4">
    <h1>Opiniones</h1>
    <ul class="list-group list-group-flush">
      <li v-for="opinion in opiniones" :key="opinion.id" class="list-group-item">{{ opinion.texto }}</li>
    </ul>
  </div>
</template>

<style scoped></style>