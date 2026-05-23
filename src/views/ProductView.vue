<script setup>
import { ref } from 'vue'
import ProductDetail from '@/components/product-view/ProductDetail.vue'
import RelatedProductCard from '@/components/product-view/ProductCard.vue'

const product = ref({
  id: 1,
  name: 'Cozy Sneakers',
  description: 'High-quality sneakers that go with everything you wear.',
  image:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGa70BgePn1Rsf41oiG6ac0_TAzpKXj4d9qg&s',
  badge: 'NEW',
  price: 120,
  discount: 20,
  tags: ['Fashion', 'Casual', 'Sport'],
})
const relatedProducts = ref([
  {
    id: 2,
    name: 'Running Shoes',
    price: 90,
    discount: 10,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZRs-iNMffqhuZsuJAD3HFSInLwiOkWYdoow&s',
  },
  {
    id: 3,
    name: 'Casual Boots',
    price: 150,
    discount: 0,
    image:
      'https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    id: 4,
    name: 'Flip Flops',
    price: 30,
    discount: 50,
    image: 'https://www.mamp.one/wp-content/uploads/2024/09/image-resources2.jpg',
  },
])
</script>
<template>
  <div class="">
    <ProductDetail :product="product" />
    <div class="flex justify-around">
      <ProductCard
        v-for="product in relatedProducts"
        :key="product.id"
        :related-product="product"
      />
    </div>
  </div>
</template>
