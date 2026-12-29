<script setup>
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLoginStore } from '@/store/login.js';
import Cta from './partials/Cta.vue'
import Features from './partials/Features.vue'

const route = useRoute();
const loginStore = useLoginStore();
const { toggleLoginModal, toggleRegisterModal, toggleSessionExpiredMessage } = storeToRefs(loginStore);

onMounted(() => {
  toggleLoginModal.value = false;
  toggleRegisterModal.value = false;
  toggleSessionExpiredMessage.value = false;

  if (route.path === '/login') {
    toggleLoginModal.value = true;
  }

  if (route.path === '/login/claimBadge') {
    toggleLoginModal.value = true;
  }

  if (route.path === '/register') {
    toggleRegisterModal.value = true;
  }

  if (route.path === '/expired') {
    toggleLoginModal.value = true;
    toggleSessionExpiredMessage.value = true;
  }
});
</script>

<template>
  <div>
    <div>
      <Cta />
      <Features />
    </div>
  </div>
</template>
