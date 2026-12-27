<script setup>
import { defineProps, ref, computed, watch, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute, useRouter } from 'vue-router';
import { getImageSrc } from '@/utils/imgHelpers.js'
import { useUserStore } from '@/store/user.js'
import { useLoginStore } from '@/store/login.js';
import NavbarLinksMobile from './NavbarLinksMobile.vue'

const route = useRoute();
const router = useRouter();

const userStore = useUserStore();
const loginStore = useLoginStore();

const { loggedInUser } = storeToRefs(userStore);

const adminItems = ref([
{
    label: 'Admin',
    to: '/admin',
    children: [
      {
        label: 'Pending badges',
        description: 'Badges submitted and needs approval.',
        icon: 'i-lucide-badge-question-mark',
        to: '/admin/pending'
      },
      {
        label: 'All badges',
        description: 'All badges currently on the site.',
        icon: 'i-lucide-badge',
        to: '/admin/badges'
      },
      {
        label: 'Users',
        icon: 'i-lucide-users',
        description: 'Users registered across the site.',
        to: '/admin/users'
      }
    ]
  }
]);

const items = ref([
  {
    label: 'Dashboard',
    to: '/dashboard'
  },
  {
    label: 'Badges',
    children: [
      {
        label: 'Create new badge',
        icon: 'i-lucide-pencil',
        description: 'Create a new custom badge.',
        to: '/badges/create'
      },
      {
        label: 'Manage badges',
        icon: 'i-lucide-folders',
        description: 'Manage your created and saved badge list.',
        to: '/badges/manage'
      },
      {
        label: 'Redeem a new badge',
        icon: 'i-lucide-ticket-check',
        description: 'Redeem a new badge using your badge ID.',
        to: '/badges/redeem'
      }
    ]
  },
   {
    avatar: { src:  (loggedInUser.value && loggedInUser.value.image) ? loggedInUser.value.image : getImageSrc('default-user.png') },
    label: (loggedInUser.value && loggedInUser.value.name) ? loggedInUser.value.name : '',
    children: [
      {
        label: 'Profile',
        icon: 'i-lucide-square-user',
        description: 'View your current profile.',
        to: '/profile/me'
      },
      {
        label: 'Followers',
        icon: 'i-lucide-user-group',
        description: 'View your current followers.',
        to: '/followers/me'
      },
      {
        label: 'Account settings',
        icon: 'i-lucide-settings',
        description: 'Manage your account settings.',
        to: '/settings'
      },
      {
        label: 'Logout',
        icon: 'i-lucide-log-out',
        onClick: () => logout(),
      }
    ]
  }
])

const userIsLoggedIn = computed(() => {
  return loggedInUser.value;
})

const getLinks = computed(() => {
    let isAdminUser = loggedInUser.value.userType === '3';
    let output = []; 

    if (isAdminUser) 
        output.push(adminItems.value);

    output.push(items.value);
    return output;
});

const openLoginModal = () => {
  loginStore.toggleModal('login', true);
}

const logout = async () => {
    await userStore.handleLogout();
    router.push({ name: 'home' });
}
</script>

<template>
    <div>
        <div v-if="userIsLoggedIn">    
            <UNavigationMenu
             :viewport="{
                align: 'end'
             }"
             arrow
             content-orientation="vertical"
             :items="getLinks"
             class="w-full justify-center desktop"
            />

            <NavbarLinksMobile class="mobile" :loggedInUser="loggedInUser" @logout="logout()" />
        </div>

        <div v-else>
            <UButton @click="openLoginModal" color="neutral" variant="outline" size="md" icon="i-mdi-login" class="nav-links-item text-muted border-muted hover:bg-gray-100 hover:text-black">Login / Register</UButton>
        </div>
    </div>
</template>

<style scoped>
.nav-links-item {
    margin-left: 10px !important;
    margin-right: 10px !important;
}

.nav-links-submenu {
    position: absolute;
    padding: 10px 25px;
    right: 10px;
    display: flex;
    justify-content: end;
    background-color: white;
    opacity: 0;
    transition: opacity 0.2s ease-in-out;
    
}

.nav-links-submenu.active {
    opacity: 1;
    z-index: 9;
}

.nav-links-submenu-item {
    flex: 1;
    margin-left: 10px !important;
    margin-right: 10px !important;
}
</style>