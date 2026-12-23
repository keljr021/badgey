<script setup>
import { ref, watch, onMounted } from 'vue';
import { useColorMode } from '#imports';
import Navbar from './globals/Navbar.vue';
import LoginModals from './globals/LoginModals.vue';
import Footer from './globals/Footer.vue';

const colorMode = useColorMode();

onMounted(() => {
  if (colorMode.preference !== 'light') {
    colorMode.preference = 'light';
  }
})

</script>

<template>
  <UApp>
    <Navbar />

    <div class="page">
      <router-view></router-view>
    </div>
    
    <Footer />
    <LoginModals />
  </UApp>
</template>

<style scoped>
</style>
