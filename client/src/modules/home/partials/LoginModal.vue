<script setup>
import { defineEmits, defineProps, toRefs } from 'vue'

const emits = defineEmits(['toggle']);

const props = defineProps({
    login: Boolean,
    register: Boolean,
    forgot: Boolean,
});

const { login, register, forgot } = toRefs(props);

</script>

<template>
    <UModal 
        v-model:open="login"
        title="Login"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => emits('modal', 'login', false)
        }">

        <template #body class="py-4 px-4">
            Login
        </template>
    </UModal>

    <UModal 
        v-model:open="register"
        title="Register"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => emits('modal', 'register', false)
        }">

        <template #body class="py-4 px-4">
            Register
        </template>
    </UModal>

    <UModal 
        v-model:open="forgot"
        title="Forgot"
        :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none',
            onClick: () => emits('modal', 'forgot', false)
        }">

        <template #body class="py-4 px-4">
            Forgot
        </template>
    </UModal>
</template>

<style scoped>

</style>