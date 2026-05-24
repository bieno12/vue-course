<script setup>
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <div class="min-h-screen">
    <h1 class="text-center text-4xl p-5">Cart</h1>
    <div>
      <ul class="list bg-base-100 rounded-box shadow-md">
        <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">your cart items</li>

        <li class="list-row" v-for="(item, index) in cartStore.items" :key="item.product.id">
          <div class="text-4xl font-thin opacity-30 tabular-nums">{{ index + 1 }}</div>
          <div>
            <img class="size-10 rounded-box" :src="item.product.image" />
          </div>
          <div class="list-col-grow">
            <div>{{ item.product.title }}</div>
            <div class="text-xs uppercase font-semibold opacity-60">
              {{ item.product.description }}
            </div>
          </div>
          <div class="flex flex-col text-center">
            <button
              class="btn btn-square btn-ghost"
              @click="cartStore.increaseItemQuantity(item.product)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-chevron-up-icon lucide-chevron-up"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>

            <span>{{ item.quantity }}</span>
            <button
              class="btn btn-square btn-ghost"
              @click="cartStore.decreaseItemQuantity(item.product)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-chevron-down-icon lucide-chevron-down"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
          <div class="flex flex-col justify-center">
            <button
              class="btn btn-square btn-ghost"
              @click="cartStore.removeFromCart(item.product)"
            >
              x
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
