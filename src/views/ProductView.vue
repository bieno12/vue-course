<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import ProductDetail from '@/components/product-view/ProductDetail.vue'
import ProductCard from '@/components/product-view/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'

const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
})
const productStore = useProductStore()

const product = ref(null)

watch(
  () => props.productId,
  async () => {
    const result = await productStore.getProductById(props.productId)
    product.value = result
  },
  { immediate: true },
)

onMounted(() => {
  productStore.fetchProducts()
  console.log('ProductView mounted for ID: ' + props.productId)
})
onUnmounted(() => {
  console.log('product view unmounted')
})

const relatedProducts = computed(() => productStore.products.filter((p) => p.id != props.productId))
</script>
<template>
  <div class="">
    <ProductDetail :product="product" v-if="product" />
    <div class="flex justify-around flex-wrap">
      <ProductCard v-for="product in relatedProducts" :key="product.id" :product="product" />
    </div>
  </div>
</template>
