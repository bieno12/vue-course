<script setup>
import { useCartStore } from '@/stores/cartStore'

defineProps({
  product: null,
})

const cartStore = useCartStore()
</script>
<template>
  <div class="card bg-base-100 w-96 h-128 shadow-sm shadow-black">
    <figure class="min-h-50">
      <img :src="product.image" alt="Shoes" />
    </figure>
    <div class="card-body">
      <h2 class="card-title">
        <RouterLink :to="{ name: 'product-detail', params: { productId: product.id } }">
          {{ product.title }}
        </RouterLink>
      </h2>
      <p class="overflow-hidden h-20">
        {{ product.description }}
      </p>
      <p class="space-x-2">
        <span
          >{{
            (product.price - (product.discountPercentage / 100) * product.price).toFixed(2)
          }}$</span
        >

        <span v-if="product.discountPercentage" class="text-muted line-through">
          {{ product.price }} $</span
        >
      </p>
      <div class="card-actions justify-end">
        <template v-if="!cartStore.isProductInCart(product)">
          <button
            class="btn btn-primary"
            v-if="product.stock > 0"
            @click="cartStore.addToCart(product)"
          >
            Add to cart
          </button>
          <button class="btn btn-primary" disabled v-else>Out of Stock</button>
        </template>
        <button class="btn btn-primary" v-else @click="cartStore.removeFromCart(product)">
          remove from cart
        </button>
      </div>
    </div>
  </div>
</template>
