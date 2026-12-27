<script setup>
import { ref, computed, onMounted } from 'vue'; 
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useUserStore } from '@/store/user.js';
import FollowItem from './partials/FollowItem.vue'

const route = useRoute();
const userStore = useUserStore();

const { loggedInUser } = storeToRefs(userStore);

const youreFollowingTotal = ref(0);
const followingYouTotal = ref(0);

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

const handleUnfollow = (id) => {
    console.log('unfollow user: ', id);
}

onMounted(async () => {
    youreFollowingTotal.value = loggedInUser.value.youreFollowing.length;
    followingYouTotal.value = loggedInUser.value.followingYou.length;
});

</script>

<template>
    <div class="follow">
        <div class="follow-title">Followers</div>
        <div class="follow-body">
            <UTabs :items="pageTabs" variant="link" size="xl" color="success" class="cursor-pointer">
                <template #following>
                    <div class="follow-total">{{ youreFollowingTotal }} total</div>
                    <template v-for="x in youreFollowingTotal" :key="user">
                        <FollowItem 
                            :user="loggedInUser.youreFollowing[x]"
                            @unfollow="handleUnfollow"
                        />
                    </template>
                </template>

                <template #followers>
                    <div class="follow-total">{{ followingYouTotal }} total</div>
                    <template v-for="y in followingYouTotal" :key="y">
                        <FollowItem 
                            :user="loggedInUser.followingYou[y]"
                            @unfollow="handleUnfollow"
                        />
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
