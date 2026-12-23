import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { defineStore } from 'pinia';
import { useUserStore } from './user.js';

export const useLoginStore = defineStore('login', () => {

    const router = useRouter();
    const userStore = useUserStore();

    const toggleLoginModal = ref(false);
    const toggleRegisterModal = ref(false);
    const toggleForgotModal = ref(false);

    const loginAlertType = ref('');
    const registerAlertType = ref('');

    const hideAllModals = () => {
        toggleLoginModal.value = false;
        toggleRegisterModal.value = false;
        toggleForgotModal.value = false;
    };
  
    const toggleModal = (type, input) => {
        switch(type) {
            case 'login':
            toggleLoginModal.value = input ? input : !toggleLoginModal.value;
            break;
            case 'register':
            toggleRegisterModal.value =  input ? input : !toggleRegisterModal.value;
            break;
            case 'forgot':
            toggleForgotModal.value =  input ? input : !toggleForgotModal.value;
            break;
            default:
            break;
        }
    };

    const handleLogin = async (user, password) => {

        try {
            const loggedInUser = await userStore.handleLogin(user, password);

            if (loggedInUser) {
                router.push({ name: 'dashboard' });
                toggleLoginModal.value = false;
            }
        }
        catch (e) {
            console.log(' -- [login store] handleLogin error: ', e);
            return null;
        }
    };

    const handleRegister = async (payload) => {

         try {
            //Check if user has an account first
            const registerUser = await userStore.handleRegister(payload);

            if (registerUser) {
                router.push({ name: 'dashboard' });
                toggleRegisterModal.value = false;
            } else {
                registerAlertType.value = registerUser;
            }
        }
        catch (e) {
            console.log(' -- [login store] handleRegister error: ', e);
            return null;
        } 
    };

    const handleForgotPassword = () => {

    };

return { toggleLoginModal, toggleRegisterModal, toggleForgotModal, loginAlertType, registerAlertType, hideAllModals, toggleModal, handleLogin, handleRegister, handleForgotPassword };
}, { persist: true });