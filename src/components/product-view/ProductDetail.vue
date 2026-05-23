<script setup>
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({
  product: null,
})
const emit = defineEmits(['buy'])
onMounted(() => {
  console.log('ProductDetail mounted for ID: ' + props.product.id)
})
onUnmounted(() => {
  console.log('ProductDetail Unmounted')
})
</script>
<template>
  <div class="grid grid-cols-2 min-h-128">
    <div class="flex justify-center align-center">
      <img :src="product.image" alt="" class="w-full max-w-lg object-contain" />
    </div>
    <div class="p-5 flex flex-col justify-between ali">
      <div class="space-y-4">
        <h1 class="text-2xl">{{ product.name }}</h1>
        <p>{{ product.description }}</p>
      </div>
      <div class="p-4">
        <div class="badge badge-success" v-if="product.stock > 0">{{ product.stock }} in stock</div>
        <div class="badge badge-error" v-else>out of stock</div>
      </div>
      <div class="space-y-4">
        <div class="space-x-2">
          <span>{{ product.price - (product.discount / 100) * product.price }} $</span>
          <span v-if="product.discount" class="text-muted line-through">
            {{ product.price }} $</span
          >
        </div>
        <button
          class="btn btn-primary"
          @click="emit('buy', product)"
          :disabled="product.stock == 0"
        >
          Buy
        </button>
      </div>
    </div>
  </div>
</template>
