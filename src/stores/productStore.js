import { computed, ref, watchEffect } from "vue";
import { defineStore } from "pinia";
import { useApi } from "@/composables/useApi";

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const loading = ref(false);
  const error = ref(null);

  const api = useApi('http://localhost:3000/products');

  watchEffect(() => {
    loading.value = api.loading.value;
    error.value = api.error.value;
  })
  async function fetchProducts() {
    await api.getAll();
    products.value = api.data.value;
    return api.data.value;
  }

  async function decrementStock(productId) {
    loading.value = true;
    error.value = null;
    try {
      if (!products.value)
        await fetchProducts();
      const product = products.value.find(p => p.id == productId);
      if (!product)
        error.value = "Error: Product was not found"
      if (product.stock <= 0)
        error.value = "Invalid Operation: Out of stock! "
      product.value.stock--;
      await api.update(productId, product.value)
    } catch (err) {
      error.value = err
    }
    loading.value = false;
  }

  const getProductById = computed(() => {

    return async (productId) => {
      await api.getOne(productId)
      return api.data.value
    };
  })

  return {
    products,
    loading,
    error,
    fetchProducts,
    decrementStock,
    getProductById,
  }
})
