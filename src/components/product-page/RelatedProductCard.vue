<script setup>
defineProps({
  relatedProduct: null,
})
</script>
<template>
  <div class="card bg-base-100 w-96 shadow-sm shadow-black">
    <figure>
      <img :src="relatedProduct.image" alt="Shoes" />
    </figure>
    <div class="card-body">
      <h2 class="card-title">{{ relatedProduct.name }}</h2>
      <p>
        {{ relatedProduct.description }}
      </p>
      <p>
        <span
          >{{
            relatedProduct.price - (relatedProduct.discount / 100) * relatedProduct.price
          }}
          $</span
        >
        <span v-if="relatedProduct.discount" class="text-muted line-through">
          {{ relatedProduct.price }} $</span
        >
      </p>
      <div class="card-actions justify-end">
        <button class="btn btn-primary">Buy Now</button>
      </div>
    </div>
  </div>
</template>
