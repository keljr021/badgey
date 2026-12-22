<script setup>
import { defineEmits, defineProps, toRefs, ref } from 'vue'

const emits = defineEmits(['modal', 'hideAll', 'login', 'register', 'forgot']);

const props = defineProps({
    loginModal: Boolean,
    registerModal: Boolean,
    forgotModal: Boolean,
    registerAlertType: String
});

const { loginModal, registerModal, forgotModal, registerAlertType } = toRefs(props);

const inputStyling = {
  borderColor: 'bg-[var(--badgey-black)]',
  color: 'text-[var(--badgey-black)]'
};

const user = ref('');
const password = ref('');
const showPassword = ref(false);

const type = ref('');
const company = ref('');
const name = ref('');
const username = ref('');
const email = ref('');
const dob = ref('');
const confirm = ref('');

const alertDescription = ref('');
const allValuesFilled = ref(false);
const doesPasswordsMatch = ref(false);

const hideModals = () => {
    emits('hideAll');
    allValuesFilled.value = false;
}

const toggleModal = (type, input) => {
    emits('modal', type, input);
    allValuesFilled.value = false;
};

const setAlertDescription = () => {
    if (loginAlertType.value === 'invalid-login')
        alertDescription.value = "This username/password is incorrect. Please try again.";

    if (registerAlertType === 'already registered')
        alertDescription.value = 'This email has already been registered to another account. Please use the login form.';

    if (registerAlertType === 'account locked')
        alertDescription.value = 'This account has been locked.';

    if (registerAlertType !== '')
        alertDescription.value = registerAlertType;
}

const validateLoginForm = () => {
  allValuesFilled.value = (user.value !== '' && password.value !== '');
}

const validateRegisterForm = () => {
  if (type.value !== null && 
      name.value !== null && 
      username.value !== null && 
      email.value !== null && 
      dob.value !== null && 
      password.value !== null) {
    allValuesFilled.value = true;
  }
  else {
    allValuesFilled.value = false;
  }

  if (password.value === confirm.value)
    doesPasswordsMatch.value = true;
  else 
    doesPasswordsMatch.value = false;
}

const handleLogin = () => {
    emit('login', user, password);
    setAlertDescription();
}


const handleRegister = () => {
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
    emit('register', payload);
    setAlertDescription();
}

const handleForgotPassword = () => {
    const payload = {};

    emit('forgot', payload)
};
</script>

<template>
    <UModal 
        v-model:open="loginModal"
        title="Login"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => toggleModal('login', false),
        }">

        <template #body class="py-4 px-4">
            <UFormField label="Username or email" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling">
                <UInput @input="validateLoginForm" v-model="user" class="w-full"/>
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
            
            <UFormField class="w-full py-4 text-center" :ui="inputStyling">
                <UButton @click="handleLogin()" icon="i-lucide-log-in" color="neutral" size="lg" variant="outline" class="text-[var(--badgey-black)]">Login</UButton>
            </UFormField>

            <UFormField class="w-full py-2 text-center" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('forgot', true)" size="sm" variant="link" class="text-[var(--badgey-black)] font-underline cursor-pointer">Forgot password</UButton>
            </UFormField>
            <UFormField class="w-full py-2 text-center" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('register', true)" size="sm" variant="link" class="text-[var(--badgey-black)] font-underline cursor-pointer">New user? Register an account here!</UButton>
            </UFormField>
        </template>
    </UModal>

    <UModal 
        v-model:open="registerModal"
        title="Register"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => toggleModal('register', false),
        }">

        <template #body class="py-4 px-4">
            <UAlert
                v-if="alertDescription !== ''"
                :description="alertDescription"
                icon="i-lucide-ban"
                color="error"
                variant="soft"
            />


            <UFormField label="Company/Event name (if any)" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling">
                <UInput @input="validateRegisterForm" v-model="company" class="w-full" />
            </UFormField>
            <UFormField label="Name" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" v-model="name" class="w-full" />
            </UFormField>
            <UFormField label="Username" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" v-model="username" class="w-full" />
            </UFormField>
            <UFormField label="Email" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" v-model="email" class="w-full" />
            </UFormField>
            <UFormField label="Date of birth" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" type="date" v-model="dob" class="w-full" />
            </UFormField>
            <UFormField label="Password" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling" required>
                <UInput @input="validateRegisterForm" :type="showPassword ? 'text' : 'password'" v-model="password" class="w-full">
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
                <UInput @input="validateRegisterForm" :type="showPassword ? 'text' : 'password'" v-model="confirm" class="w-full">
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
            
            <UFormField class="w-100 py-4" :ui="inputStyling">
                <UButton @click="handleRegister()" color="neutral" variant="outline" class="text-[var(--badgey-black)] hover:text-white">Register</UButton>
            </UFormField>

            <UFormField class="w-full py-2 text-center" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('login', true)" size="sm" variant="link" class="text-[var(--badgey-black)] font-underline cursor-pointer">Already have an account? Login here</UButton>
            </UFormField>

            <div v-if="!allValuesFilled" class="px-4 text-error">*Required fields must have a value.</div>
            <div v-if="!doesPasswordsMatch" class="px-4 text-error">*Password and confirmation doesn't match.</div>
        </template>
    </UModal>

    <UModal 
        v-model:open="forgotModal"
        title="Forgot password"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => toggleModal('forgot', false),
        }">

        <template #body class="py-4 px-4">
            <div class="py-2">
                Enter your username or email below, and we'll send you an email to recover your password once we confirm your account.
            </div>
            <UFormField label="Username or email" size="lg" class="py-4 text-[var(--badgey-black)]" :ui="inputStyling">
                <UInput v-model="user" class="w-full"/>
            </UFormField>
            <UFormField class="w-full py-2 text-center" :ui="inputStyling">
                <UButton @click="hideModals();toggleModal('login', true)" size="sm" variant="link" class="text-[var(--badgey-black)] font-underline cursor-pointer">Back to login</UButton>
            </UFormField>
        </template>
    </UModal>
</template>

<style scoped>

</style>