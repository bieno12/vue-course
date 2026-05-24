<script setup>
defineProps({
  product: null,
})
</script>
<template>
  <div class="card bg-base-100 w-96 h-128 shadow-sm shadow-black">
    <figure class="min-h-50">
      <img :src="product.image" alt="Shoes" />
    </figure>
    <div class="card-body">
      <h2 class="card-title">{{ product.title }}</h2>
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
        <RouterLink :to="{ name: 'product-detail', params: { productId: product.id } }">
          <button class="btn btn-primary">View</button>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
