<script setup>
defineProps({
  product: null,
})
</script>
<template>
  <div class="card bg-base-100 w-96 shadow-sm shadow-black">
    <figure>
      <img :src="product.image" alt="Shoes" />
    </figure>
    <div class="card-body">
      <h2 class="card-title">{{ product.name }}</h2>
      <p>
        {{ product.description }}
      </p>
      <p>
        <span>{{ product.price - (product.discount / 100) * product.price }} $</span>
        <span v-if="product.discount" class="text-muted line-through"> {{ product.price }} $</span>
      </p>
      <div class="card-actions justify-end">
        <RouterLink :to="{ name: 'product-detail', params: { productId: product.id } }">
          <button class="btn btn-primary">View</button>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
