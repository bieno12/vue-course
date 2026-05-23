<script setup>
import { RouterLink } from 'vue-router'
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
