<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Cta from './partials/Cta.vue'
import Features from './partials/Features.vue'
import LoginModals from './partials/LoginModals.vue'
import { useUserStore } from '@/store/user.js'

const router = useRouter();
const userStore = useUserStore();

const userIsLoggedIn = ref(false);

const showLoginModal = ref(false);
const showRegisterModal = ref(false);
const showForgotModal = ref(false);

const loginAlertType = ref('');
const registerAlertType = ref('');

const hideAllModals = () => {
  showLoginModal.value = false;
  showRegisterModal.value = false;
  showForgotModal.value = false;
};

const toggleModal = (type, input) => {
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

const handleLogin = async (user, password) => {
  const loggedInUser = await userStore.handleLogin(user, password);

  if (loggedInUser)
    router.push({ name: 'dashboard' });
  else
    loginAlertType.value = 'invalid-login';
};

const handleRegister = async () => {

  //Check if user has an account first
  const registerUser = await userStore.handleRegister(payload);

  if (registerUser === 'successful') {
    router.push({ name: 'dashboard' });
  } else {
    registerAlertType.value = registerUser;
  }
};

const handleForgotPassword = () => {

};
</script>

<template>
  <div>
    <div>
      <Cta @modal="toggleModal" :userIsLoggedIn="userIsLoggedIn"/>
      <Features @modal="toggleModal" :userIsLoggedIn="userIsLoggedIn" />
      
      <LoginModals 
        :loginModal="showLoginModal" 
        :registerModal="showRegisterModal" 
        :forgotModal="showForgotModal"
        :loginAlertType="loginAlertType"
        :registerAlertType="registerAlertType"
        @modal="toggleModal"
        @hideAll="hideAllModals"
        @login="handleLogin"
        @register="handleRegister"
        @forgot="handleForgotPassword"
      />
    </div>
  </div>
</template>

<style scoped>

</style>