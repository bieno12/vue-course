<script setup>
import { ref } from 'vue'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import './styles.css'
</script>

<template>
  <AppHeader />
  <RouterView />
  <AppFooter />
</template>

<style scoped></style>
