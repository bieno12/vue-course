import { defineStore } from "pinia";
import { useLocalStorage } from "@/composables/useLocalStorage";
import { computed } from "vue";

export const useCartStore = defineStore('cart', () => {
  const items = useLocalStorage('items', []);

  const totalItems = computed(() => items.value.reduce((acc, i) => acc + Number(i.quantity), 0));
  const totalPrice = computed(() => items.value.reduce((acc, i) => acc + i.quantity * i.product.price, 0));

  function addToCart(product) {
    // find if the product in the cart already
    const found = items.value.find(item => item.product.id === product.id)
    if (found)
      return
    //add product to cart

    items.value.push({ product, quantity: 1 })

  }

  function isProductInCart(product) {
    return !!items.value.find(item => item.product.id === product.id);
  }
  function removeFromCart(product) {
    items.value = items.value.filter(item => item.product.id !== product.id);
  }

  function increaseItemQuantity(product) {
    const item = items.value.find(item => item.product.id === product.id);
    item.quantity++;
  }

  function decreaseItemQuantity(product) {
    const item = items.value.find(item => item.product.id === product.id);
    if (item.quantity > 1)
      item.quantity--;

  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    isProductInCart,
    increaseItemQuantity,
    decreaseItemQuantity,
    clearCart,
  }
})
