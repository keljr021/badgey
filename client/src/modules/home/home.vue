<script setup>
import { ref } from 'vue'
import Cta from './partials/Cta.vue'
import Features from './partials/Features.vue'
import LoginModal from './partials/LoginModal.vue'

const showLoginModal = ref(false);
const showRegisterModal = ref(false);
const showForgotModal = ref(false);

const toggleModal = (type, input) => {
  debugger;

  switch(type) {
    case 'login':
      showLoginModal.value = input ? input : !showLoginModal.value;
      break;
    case 'register':
      showRegisterModal.value =  input ? input : !showRegisterModal.value;
      break;
    case 'forgot':
      showForgotModal.value =  input ? input : !showForgotModal.value;
      break;
    default:
      break;
  }
};

</script>

<template>
  <div>
    <div>
      <Cta @modal="toggleModal" />
      <Features @modal="toggleModal" />
      
      <LoginModal 
        :login="showLoginModal" 
        :register="showRegisterModal" 
        :forgot="showForgotModal"
        @modal="toggleModal"
      />
    </div>
  </div>
</template>

<style scoped>

</style>