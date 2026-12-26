import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { defineStore } from 'pinia';
import { useUserStore } from './user.js';
import { useSessionStore } from './session.js';

export const useLoginStore = defineStore('login', () => {

    const route = useRoute();
    const router = useRouter();
    const userStore = useUserStore();
    const sessionStore = useSessionStore();

    const toggleLoginModal = ref(false);
    const toggleRegisterModal = ref(false);
    const toggleForgotModal = ref(false);
    const toggleSessionExpiredMessage = ref(false);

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
                if (registerUser === 'already registered') {
                    return null;
                }

                router.push({ name: 'dashboard' });
                toggleRegisterModal.value = false;
            }
        }
        catch (e) {
            console.log(' -- [login store] handleRegister error: ', e);
            return null;
        } 
    };

    const handleForgotPassword = async (email) => {
        
        const userByEmail = await userStore.queryUser('email', email);
        if (userByEmail) {
            let forgotPasswordRoute = router.resolve({ name: 'changePassword', params: { id: userByEmail[0].id }});
            let forgotPasswordUrl = new URL(forgotPasswordRoute.href, window.location.origin).href;
            console.log('[login handleForgotPassword] URL generated: ', forgotPasswordUrl);

            //Send an email when the user is found

            toggleForgotModal.value = false;

            const toast = useToast();
            toast.add({
                description: 'Change password request sent. You will receive an email within the next few minutes.',
                icon: 'i-lucide-check',
                'onUpdate:open': (open) => {
                    if (open) {
                        return;
                    }
                    
                },
            });
        }
        else {
            console.log('- [handleForgotPassword] user email undefined.');
        }

    };

return { toggleLoginModal, toggleRegisterModal, toggleForgotModal, toggleSessionExpiredMessage, loginAlertType, registerAlertType, hideAllModals, toggleModal, handleLogin, handleRegister, handleForgotPassword };
}, { persist: true });