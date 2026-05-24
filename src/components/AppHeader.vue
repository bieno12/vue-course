<script setup>
import { useCartStore } from '@/stores/cartStore'
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

const cartStore = useCartStore()
onMounted(() => {
  console.log('app header mounted')
  console.log(cartStore.items)
  console.log(cartStore.totalItems)
})

onUnmounted(() => {
  console.log('app header unmounted')
})
</script>
<template>
  <div class="navbar bg-base-100 shadow-sm">
    <div class="flex-1">
      <a class="btn btn-ghost text-xl">daisyUI</a>
    </div>
    <div class="flex-none">
      <ul class="menu menu-horizontal px-1">
        <li class="menu-">
          <RouterLink :to="{ name: 'home' }">Home</RouterLink>
        </li>
        <li class="menu-">
          <RouterLink :to="{ name: 'about' }">About Us</RouterLink>
        </li>
        <li class="menu-">
          <RouterLink :to="{ name: 'product-detail', params: { productId: 1 } }">
            Product
          </RouterLink>
        </li>
        <li class="indicator">
          <span class="indicator-item badge badge-secondary">{{ cartStore.totalItems }}</span>
          <RouterLink :to="{ name: 'cart' }">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-shopping-cart-icon lucide-shopping-cart"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path
                d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
              />
            </svg>
          </RouterLink>
        </li>
      </ul>
    </div>
  </div>
</template>
