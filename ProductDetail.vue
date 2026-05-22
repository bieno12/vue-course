<script setup>
defineProps({
  product: null,
})
</script>
<template>
  <div class="grid grid-cols-2 min-h-128">
    <div class="flex justify-center align-center">
      <img :src="product.image" alt="" class="w-full max-w-lg object-contain" />
    </div>
    <div class="p-5 flex flex-col justify-between ali">
      <div class="space-y-4">
        <h1 class="text-2xl">{{ product.name }}</h1>
        <p>{{ product.description }}</p>
      </div>

      <div class="space-y-4">
        <div class="space-x-2">
          <span>{{ product.price - (product.discount / 100) * product.price }} $</span>
          <span v-if="product.discount" class="text-muted line-through">
            {{ product.price }} $</span
          >
        </div>
        <button class="btn">Add to Cart</button>
      </div>
    </div>
  </div>
</template>
