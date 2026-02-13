<script setup>
import { ref } from 'vue'
import productos from '@/data/productos.json'
import ProductComponent from '@/components/ProductComponent.vue';

const producto = ref({})
// Recibimos la Prop desde la URL (gracias a Router)
const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

producto.value = productos.find(producto => producto.id == props.id)
</script>

<template>
  <div class="py-5">
    <div class="row justify-content-center">
      <div class="col-md-8">
        <ProductComponent :producto="producto" />
        <div class="mt-4 text-center">
          <RouterLink :to="{ name: 'Home' }">← Volver al inicio</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>