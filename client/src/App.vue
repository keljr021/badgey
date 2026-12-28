<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useColorMode } from '#imports';
import { useSessionStore } from '@/store/session.js';
import { useUserStore } from '@/store/user.js';
import Navbar from './globals/Navbar.vue';
import LoginModals from './globals/LoginModals.vue';
import Footer from './globals/Footer.vue';

const router = useRouter();
const colorMode = useColorMode();
const sessionStore = useSessionStore();
const userStore = useUserStore();

const loadSession = async () => {
  let sessionActive = await sessionStore.checkSession();

  if (sessionActive) {
    if (sessionActive === 'expired')
      router.push({ path: '/expired' });

    if (sessionActive !== 'yes') {
      router.push({ path: '/expired' });
      userStore.resetAll();
    }
  }
}

onMounted(async () => {
  if (colorMode.preference !== 'light') {
    colorMode.preference = 'light';
  }

  const navEntries = performance.getEntriesByType('navigation');
  const userReloadedPage = navEntries[0].type === 'reload';
  if (!userReloadedPage)
    await loadSession();

  if (userStore.loggedInUser && userStore.loggedInUser.id) {
    await userStore.refreshLoggedInUser();
  }
})

</script>

<template>
  <UApp>
    <Navbar />

    <div class="page">
      <router-view v-slot="{ Component, route }"><component :is="Component" :key="route.path" /></router-view>
    </div>
    
    <Footer />
    <LoginModals />
  </UApp>
</template>

<style scoped>
</style>
