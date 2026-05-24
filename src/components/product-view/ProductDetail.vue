<script setup>
import { useCartStore } from '@/stores/cartStore'
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({
  product: null,
})
const cartStore = useCartStore()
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
        <h1 class="text-2xl">{{ product.title }}</h1>
        <p>{{ product.description }}</p>
      </div>
      <div class="p-4">
        <div class="badge badge-success" v-if="product.stock > 0">{{ product.stock }} in stock</div>
        <div class="badge badge-error" v-else>out of stock</div>
      </div>
      <div class="space-y-4">
        <div class="space-x-2">
          <span
            >{{
              (product.price - (product.discountPercentage / 100) * product.price).toFixed(2)
            }}
            $</span
          >
          <span v-if="product.discount" class="text-muted line-through">
            {{ product.price }} $</span
          >
        </div>
        <div>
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
  </div>
</template>
