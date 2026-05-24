<script setup lang="ts">
import CarouselBanner from '@/components/CarouselBanner.vue'
import ProductCard from '@/components/product-view/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'
import { storeToRefs } from 'pinia'
import { onMounted, onUnmounted } from 'vue'

const productStore = useProductStore()
const { products } = storeToRefs(productStore)

productStore.fetchProducts()
onMounted(() => {
  console.log(`HomeView mounted — ${products.value.length} products loaded`)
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
      <div class="flex justify-between gap-4 flex-wrap">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>
  </div>
</template>
