<script setup>
import { ref, computed, onMounted } from 'vue' 
import { storeToRefs } from 'pinia'
import DashOptions from './partials/DashOptions.vue'
import { getImageSrc } from '@/utils/imgHelpers.js'

import { useUserStore } from '@/store/user.js'

const userStore = useUserStore();

const { loggedInUser } = storeToRefs(userStore);

const showFollowers = ref(false);

const formattedLoginDate = computed(() => {
  let inputLoginDate = loggedInUser.value.lastLogin;
  let dateObject = new Date(inputLoginDate);

  // Check if the date is valid
  if (!dateObject || isNaN(dateObject.getTime())) {
    console.error('Invalid date received:', inputLoginDate);
    return 'Invalid Date';
  }
  
  let m = dateObject.getMonth() + 1;
  let d = dateObject.getDate();
  let y = dateObject.getFullYear();

  return `${m}/${d}/${y}`;
});

const displayAvatar = computed(() => {
  return (loggedInUser.value && loggedInUser.value.image) ? loggedInUser.value.image : getImageSrc('default-user.png')
});

function toggleFollowers() {
  showFollowers.value = !showFollowers.value;
}
</script>

<template>
  <div class="dash">
    <div class="dash-header py-4">
      <div class="dash-header-image" @click="$router.push({ path: '/settings' })">
        <img :src="displayAvatar" />
      </div>
      <div class="dash-header-text">
        <div class="dash-header-text-welcome">Welcome <br class="mobile" />{{ loggedInUser.name }}</div>
        <div v-if="formattedLoginDate !== 'Invalid Date'" class="dash-header-text-last">Last login {{ formattedLoginDate }}</div>
      </div>
      <div class="dash-header-status">
        &nbsp;
      </div>
    </div>
    <div class="dash-options">
      <DashOptions 
        routeTo="/profile/me" 
        icon="i-lucide-square-user" 
        title="View profile" 
        description="View your current profile and customize to your liking."/>

      <DashOptions 
        @click="toggleFollowers()" 
        icon="i-lucide-user-group" 
        title="View followers" 
        description="View who's following you, friends, and friend requests."/>

      <DashOptions 
        routeTo="/badges/manage" 
        icon="i-lucide-folders" 
        title="Manage badges" 
        description="Organize your badges as you see fit."/>

      <DashOptions 
        routeTo="/settings" 
        icon="i-lucide-settings" 
        title="Go to settings" 
        description="View your account and profile settings."/>
    </div>
  </div>
</template>

<style scoped>
.dash {
  background-color: var(--badgey-white);
  width: 100%;
  padding: 50px 200px;
  display: flex;
  flex-direction: row;
}

.dash-header {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: start;
}

.dash-header-image {
  flex: 1;
  flex-basis: 200px;
  width: 200px;
  height: 200px;
  margin: 20px;
  cursor: pointer;
}

.dash-header-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top center;
  border-radius: 50%;
}

.dash-header-text {
  flex: 1;
  flex-basis: 50%;
}

.dash-header-text-welcome {
  font-family: var(--badgey-text-header-font);
  font-size: 40px;
}

.dash-header-text-last {
  font-size: 24px;
  font-style: italic;
}

.dash-header-status {
  flex: 1;
  flex-basis: 25%;
}

.dash-options {
  flex: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  width: 100%;
  padding: 20px;
}

@media all and (max-width: 1023px) {
  .dash {
    justify-content: center;
    padding: 20px;
  }

  .dash-header {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    align-items: center;
  }

  .dash-header-image {
    margin: 20px auto;
  }

  .dash-header-text {
    flex-basis: 100%;
  }

  .dash-options {
    flex-direction: column;
    padding: 10px;
  }
  
}
</style>
