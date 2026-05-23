<script setup lang="ts">
import CarouselBanner from '@/components/CarouselBanner.vue'
import ProductCard from '@/components/product-view/ProductCard.vue'
import { onMounted, onUnmounted } from 'vue'
const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
})
onMounted(() => {
  console.log(`HomeView mounted — ${props.products.length} products loaded`)
})

onUnmounted(() => {
  console.log(`HomeView unmounted`)
})
</script>

<template>
  <div class="min-h-screen bg-base-200 p-6">
    <h1 class="text-2xl text-center">Home page</h1>
    <div class="pt-5">
      <CarouselBanner />
    </div>
    <div>
      <h1>Products</h1>
      <div class="flex justify-between gap-4">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>
  </div>
</template>
