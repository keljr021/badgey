<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useLoginStore } from '@/store/login.js';
import { useUserStore } from '@/store/user.js';
import { useSessionStore } from '@/store/session.js';

const route = useRoute();
const router = useRouter();
const loginStore = useLoginStore();
const userStore = useUserStore();
const sessionStore = useSessionStore();

const { toggleLoginModal, toggleRegisterModal, toggleForgotModal, toggleSessionExpiredMessage } = storeToRefs(loginStore);
const { loginErr, registerErr } = storeToRefs(sessionStore);

const inputStyling = {
  borderColor: 'bg-[var(--badgey-black)]',
  color: 'text-[var(--badgey-black)]'
};

const user = ref('');
const password = ref('');
const showPassword = ref(false);

const type = ref('2');
const company = ref('');
const name = ref('');
const username = ref('');
const email = ref('');
const dob = ref('');
const confirm = ref('');

const checkingUsername = ref(false);
const checkingEmail = ref(false);

const usernameAlreadyExists = ref(false);
const emailAlreadyExists = ref(false);

const alertObject = ref(null);
const allValuesFilled = ref(false);
const doesPasswordsMatch = ref(false);

const setAlertDescription = () => {

    //Reset alert
    alertObject.value = null;
    
    if (loginErr.value && loginErr.value.code) {
        if (loginErr.value.code === 'INVALID_CREDENTIALS')
            alertObject.value = {
                color: 'warning',
                icon: 'i-lucide-circle-exclamation-point',
                text: 'This username/password is incorrect. Please try again.',
            }

        else if (loginErr.value.code === 'USER_LOCKED')
            alertObject.value = {
                color: 'error',
                icon: 'i-lucide-user-lock',
                text: 'This account has been locked.',
            }

        else
            alertObject.value = {
                color: 'warning',
                icon: 'i-lucide-circle-exclamation-point',
                text: loginErr.value.message,
            }
    }

    if (registerErr.value && registerErr.value.code) {
         if (registerErr.value.code === 'ALREADY_REG')
            alertObject.value = {
                color: 'warning',
                icon: 'i-lucide-circle-exclamation-point',
                text: 'This email has already been registered to another account. Please use another email or use the login form.',
            }

        else
            alertObject.value = {
                color: 'warning',
                icon: 'i-lucide-circle-exclamation-point',
                text: registerErr.value.message,
            }
    }
}

const validateLoginForm = () => {
  allValuesFilled.value = (user.value !== '' && password.value !== '');
}

const validateRegisterForm = () => {

    if (name.value === '' || username.value === '' || email.value === '' || dob.value === '' || password.value === '')
        allValuesFilled.value = false;
    else
        allValuesFilled.value = true;

    doesPasswordsMatch.value = !!(password.value === confirm.value);
}

const handleLogin = async () => {
    await loginStore.handleLogin(user.value, password.value);
    setAlertDescription();

    if (route.name === 'loginClaim' && route.params.badgeId) {
        router.push({ name: 'claim', params: { badgeId: route.params.badgeId } });
        toggleLoginModal.value = false;
    }
}

const handleRegister = async () => {
    const payload = {
        userType: type.value,
        company: company.value,
        name: name.value,
        username: username.value,
        email: email.value,
        dob: dob.value,
        description: '',
        password: password.value,
    }
    await loginStore.handleRegister(payload);
    setAlertDescription();
}

const handleForgotPassword = () => {
    loginStore.handleForgotPassword(email.value);
};

const toggleModal = (type, value) => {
    loginStore.toggleModal(type, value);
};

const hideModals = () => {
    loginStore.hideAllModals();
};

const checkUsername = async () => {
    checkingUsername.value = true;
    if (username.value !== '') {
        const usernameFound = await userStore.queryUser('username', username.value);
        console.log('username found: ', usernameFound);
        if (usernameFound) {
            usernameAlreadyExists.value = usernameFound.length > 0;
        }
    }
    checkingUsername.value = false;
};

const checkEmail = async () => {
    checkingEmail.value = true;
    if (email.value !== '') {
        const emailFound = await userStore.queryUser('email', email.value);
        if (emailFound) {
            emailAlreadyExists.value = emailFound.length > 0;
        }
    }
    checkingEmail.value = false;
};

onMounted(() => {
    setAlertDescription();
});

watch(toggleLoginModal, () => {
    alertObject.value = null;
});

watch(toggleRegisterModal, () => {
    alertObject.value = null;
});

watch(toggleForgotModal, () => {
    alertObject.value = null;
});

watch(loginErr, () => {
    setAlertDescription();
});

watch(registerErr, () => {
    setAlertDescription();
});

</script>

<template>

    <UModal 
        v-model:open="toggleLoginModal"
        title="Login"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => hideModals(),
        }">

        <template #body class="py-4 px-4">

            <UFormField v-if="toggleSessionExpiredMessage" class="w-full pb-4">
                <UAlert 
                    color="warning"
                    icon="i-lucide-clock-x" 
                    description="Your login session has expired. Please log in again."
                    variant="soft"
                />
            </UFormField>
            
            <UFormField class="w-full pb-4 text-right" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('register', true)" size="sm" variant="link" class="text-[var(--badgey-black)] underline cursor-pointer">I'm a new user</UButton>
            </UFormField>
            
            <UFormField label="Username or email" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling">
                <UInput @input="validateLoginForm" v-model="user" class="w-full" autofocus/>
            </UFormField>
            <UFormField label="Password" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling">
                <UInput @input="validateLoginForm" :type="showPassword ? 'text' : 'password'" v-model="password" class="w-full">
                <template #trailing>
                    <UButton
                    color="neutral"
                    variant="link"
                    size="sm"
                    :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                    :aria-label="(showPassword ? 'Hide' : 'Show') + ' password'"
                    :aria-pressed="showPassword"
                    aria-controls="password"
                    @click="showPassword = !showPassword"
                    />
                </template>
                </UInput>
            </UFormField>
            
            <UFormField v-if="loginErr && alertObject" class="w-full pb-4">
                <UAlert 
                    :color="alertObject.color"
                    :icon="alertObject.icon" 
                    :description="alertObject.text"
                    variant="soft"
                />
            </UFormField>

            <UFormField class="w-full pt-8 text-center" :ui="inputStyling">
                <UButton @click="handleLogin()" icon="i-lucide-log-in"  color="primary" variant="soft" block>Login</UButton>
            </UFormField>

            <UFormField class="w-full py-2 text-center" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('forgot', true)" size="sm" variant="link" class="text-[var(--badgey-black)] underline cursor-pointer">Forgot password</UButton>
            </UFormField>
        </template>
    </UModal>

    <UModal 
        v-model:open="toggleRegisterModal"
        title="Register"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => hideModals(),
        }">

        <template #body class="py-4 px-4">

            <UFormField class="w-full pb-4 text-right" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('login', true)" size="sm" variant="link" class="text-[var(--badgey-black)] underline cursor-pointer">I already have an account</UButton>
            </UFormField>

            <UFormField label="Company/Event name (if any)" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling">
                <UInput @input="validateRegisterForm" v-model="company" class="w-full" autofocus />
            </UFormField>
            <UFormField label="Name" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" v-model="name" class="w-full" />
            </UFormField>
            <UFormField label="Username" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" @blur="checkUsername" v-model="username" class="w-full" :loading="checkingUsername" trailing />
                <div v-if="usernameAlreadyExists" class="pt-2 text-warning">
                    <UIcon name="i-lucide-circle-exclamation-point" class="size-5 mr-2 float-left" />
                    Username is already taken. Please use a different username.
                </div>
            </UFormField>
            <UFormField label="Email" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" @blur="checkEmail" v-model="email" class="w-full" :loading="checkingEmail" trailing />
                <div v-if="emailAlreadyExists" class="pt-2 text-warning">
                    <UIcon name="i-lucide-circle-exclamation-point" class="size-5 mr-2 float-left" />
                    Email is already taken. Please use a different email.
                </div>
            </UFormField>
            <UFormField label="Date of birth" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" type="date" v-model="dob" class="w-full" />
            </UFormField>
            <UFormField label="Password" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @blur="validateRegisterForm" :type="showPassword ? 'text' : 'password'" v-model="password" class="w-full">
                <template #trailing>
                    <UButton
                    color="neutral"
                    variant="link"
                    size="sm"
                    :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                    :aria-label="(showPassword ? 'Hide' : 'Show') + ' password'"
                    :aria-pressed="showPassword"
                    aria-controls="password"
                    @click="showPassword = !showPassword"
                    />
                </template>
                </UInput>
            </UFormField>
            <UFormField label="Confirm password" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @blur="validateRegisterForm" :type="showPassword ? 'text' : 'password'" v-model="confirm" class="w-full">
                <template #trailing>
                    <UButton
                    color="neutral"
                    variant="link"
                    size="sm"
                    :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                    :aria-label="(showPassword ? 'Hide' : 'Show') + ' password'"
                    :aria-pressed="showPassword"
                    aria-controls="password"
                    @click="showPassword = !showPassword"
                    />
                </template>
                </UInput>
            </UFormField>
            
            <div class="py-6">
                <div v-if="!allValuesFilled" class="px-4 text-error">*Required fields must have a value.</div>
                <div v-if="!doesPasswordsMatch" class="px-4 text-error">*Password and confirmation doesn't match.</div>
            </div>

            <UFormField v-if="registerErr && alertObject" class="w-full pb-4">
                <UAlert 
                    :color="alertObject.color"
                    :icon="alertObject.icon" 
                    :description="alertObject.text"
                    variant="soft"
                />
            </UFormField>

            <UFormField class="w-full py-6" :ui="inputStyling">
                <UButton @click="handleRegister()" :disabled="!allValuesFilled" color="primary" variant="soft" icon="i-lucide-user-round-plus" block>Register</UButton>
            </UFormField>
        </template>
    </UModal>

    <UModal 
        v-model:open="toggleForgotModal"
        title="Forgot password"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => hideModals(),
        }">

        <template #body class="py-4 px-4">
            <div class="py-2">
                Enter your email below, and we'll send you an email to recover your password once we confirm your account.
            </div>
            <UFormField label="Email" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling">
                <UInput v-model="email" class="w-full" autofocus />
            </UFormField>
            <UFormField class="w-full pt-8 pb-4" :ui="inputStyling">
                <UButton @click="handleForgotPassword()" color="primary" variant="soft" icon="i-lucide-send" block>Submit</UButton>
            </UFormField>


            <UFormField class="w-full py-2 text-center" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('login', true)" size="sm" variant="link" class="text-[var(--badgey-black)] underline cursor-pointer">Back to login</UButton>
            </UFormField>
        </template>
    </UModal>
</template>

<style scoped>

</style>