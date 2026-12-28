<script setup>
import { ref } from 'vue'; 
import { storeToRefs } from 'pinia';
import { useUserStore } from '@/store/user.js';
import FollowItem from './partials/FollowItem.vue'

const userStore = useUserStore();

const { loggedInUser } = storeToRefs(userStore);

const pageTabs = ref([
  {
    label: 'Profiles you\'re following',
    slot: 'following'
  },
  {
    label: 'Following you',
    slot: 'followers'
  },
]);

const handleUnfollow = (id, name) => {
    console.log('unfollow user: ', id, ' - ', name);
    userStore.unfollow(id, name);
}
</script>

<template>
    <div class="follow">
        <div class="follow-title">Followers</div>
        <div class="follow-body">
            <UTabs :items="pageTabs" variant="link" size="xl" color="success" class="cursor-pointer">
                <template #following>
                    <div class="follow-total">{{ loggedInUser.youreFollowing.length }} total</div>
                    <template v-for="(followedUser, x) in loggedInUser.youreFollowing" :key="x">
                        <FollowItem :user="followedUser" @unfollow="handleUnfollow" />
                    </template>
                </template>

                <template #followers>
                    <div class="follow-total">{{ loggedInUser.followingYou.length }} total</div>
                    <template v-for="(followingUser, y) in loggedInUser.followingYou" :key="y">
                        <FollowItem :user="followingUser" />
                    </template>
                </template>
            </UTabs>
        </div>
  </div>
</template>

<style scoped>
.follow {
  background-color: var(--badgey-white);
  width: 100%;
  padding: 50px;
  display: flex;
  flex-direction: column;
}

.follow-title {
  flex: 1;
  font-family: var(--badgey-text-title-font);
  font-size: var(--badgey-text-title-size);
  padding-top: 20px;
  padding-bottom: 40px;
}

.follow-body {
  flex: 1;
  display: flex;
  flex-direction: row;
  width: 100%;
  padding: 20px;
}

.follow-total {
    font-size: 1.25em;
    padding: 20px;
}
</style>
