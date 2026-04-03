<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style>
/* Enable smooth scrolling for anchor links */
html {
  scroll-behavior: smooth;
}

/* Offset scroll position for fixed navbar */
#gallery {
  scroll-margin-top: 96px;
}
</style>
