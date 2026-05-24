<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('about us mounted')
})

onUnmounted(() => {
  console.log('about us unmounted')
})
</script>
<template>
  <div class="min-h-screen bg-base-200 p-6">
    <h1 class="text-2xl text-center">About us</h1>
    <article>
      <div>I am zeyad Shahin</div>
      <div>Vue</div>
      <div>ITI</div>
    </article>
  </div>
</template>
