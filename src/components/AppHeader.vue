<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

onMounted(() => {
  console.log('app header mounted')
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
      </ul>
    </div>
  </div>
</template>
