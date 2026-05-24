<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import ProductDetail from '@/components/product-view/ProductDetail.vue'
import ProductCard from '@/components/product-view/ProductCard.vue'
const emit = defineEmits(['buy'])

const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
  productId: {
    type: String,
    required: true,
  },
})
onMounted(() => {
  console.log('ProductView mounted for ID: ' + props.productId)
  console.log(product)
  console.log(props.products)
})
onUnmounted(() => {
  console.log('product view unmounted')
})
const product = computed(() => props.products.find((p) => p.id == props.productId))

const relatedProducts = computed(() => props.products.filter((p) => p.id != props.productId))
</script>
<template>
  <div class="">
    <ProductDetail :product="product" @buy="(product) => emit('buy', product)" />
    <div class="flex justify-around">
      <ProductCard v-for="product in relatedProducts" :key="product.id" :product="product" />
    </div>
  </div>
</template>
