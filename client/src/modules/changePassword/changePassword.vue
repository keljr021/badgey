<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/store/user.js'

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const validUserId = ref(false);
const foundUser = ref(null);

const username = ref(null);
const password = ref(null);
const confirm = ref(null);

const showPassword = ref(false);
const passwordsMatch = ref(false);
const alertMessage = ref(null);

const checkIfUserIdValid = async () => {
    if (route.params.id) {
        foundUser.value = await userStore.fetchUser(route.params.id);
        validUserId.value = !!(foundUser.value);
    }
}

const checkIfPasswordsMatch = () => {
    passwordsMatch.value = (password.value === confirm.value);
};

const handleChangePassword = async () => {
    const updatedUser = await userStore.changePassword(route.params.id, password.value);
    const toast = useToast();

    if (updatedUser) {
        toast.add({
            title: 'Password changed sucessfully',
            description: 'You\'ll be routed back to the Login screen. One moment.',
            icon: 'i-lucide-check',
            duration: 10000,
            'onUpdate:open': (open) => {
                if (open) {
                    return;
                }
                router.push({ name: 'login' });
            },
        });
    }
}

onMounted(() => {
    checkIfUserIdValid();
})
</script>

<template>

  <div class="change">
    <div class="change-title">Change your password</div>

    <UCard v-if="validUserId" variant="subtle" class="change-card w-full">
        <UFormField v-if="alertMessage" class="w-full pb-4">
            <UAlert 
                color="warning"
                icon="i-lucide-circle-exclamation-point" 
                :description="alertMessage"
                variant="soft"
            />
        </UFormField>

        <UFormField label="Username or email" size="lg" class="py-4 text-[var(--badgey-black)]">
            <UInput v-model="username" class="w-full" autofocus/>
        </UFormField>

        <UFormField label="Password" size="lg" class="py-4 text-[var(--badgey-black)]">
            <UInput @blur="checkIfPasswordsMatch" :type="showPassword ? 'text' : 'password'" v-model="password" class="w-full">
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

        <UFormField label="Confirm password" size="lg" class="py-4 text-[var(--badgey-black)]">
            <UInput @blur="checkIfPasswordsMatch" :type="showPassword ? 'text' : 'password'" v-model="confirm" class="w-full">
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

        <div v-if="!passwordsMatch" class="py-2 px-4 text-error">*Password and confirmation doesn't match.</div>

        <UFormField size="lg" class="py-4 text-[var(--badgey-black)]">
            <UButton @click="handleChangePassword()" :disabled="!passwordsMatch" icon="i-lucide-log-in" color="primary" variant="soft" block>Change password</UButton>
        </UFormField>
    </UCard>

    <UCard v-else>
        <p><b>The URL is invalid.</b></p>
        <p> Please make sure the link is accurate. If you've received this message in error, please contact the Administrator.</p>
    </UCard>

    
  </div>
</template>

<style scoped>
.change {
  max-width: 750px;
  padding: 50px;
  background-color: var(--badgey-white);
  margin: 0 auto;
}

.change-title {
  flex: 1;
  font-family: var(--badgey-text-title-font);
  font-size: var(--badgey-text-title-size);
  padding-top: 20px;
  padding-bottom: 40px;
}

.change-caption {
    padding: 10px 0;
    margin: 10px 0;
}
</style>
