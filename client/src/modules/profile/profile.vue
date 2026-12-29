<script setup>
import { getImageSrc } from '@/utils/imgHelpers.js'
import { storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router';

import BadgeItem from '@/globals/BadgeItem.vue';

import { useUserStore } from '@/store/user.js';
import { useBadgeStore } from '@/store/badge.js';

const items = ['Backlog', 'Todo', 'In Progress', 'Done'];

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const badgeStore = useBadgeStore();

const { loggedInUser } = storeToRefs(userStore);

let member = ref(null);
let alreadyFollowing = ref(true);
let followers = ref([]);
let following = ref([]);
let topBadges = ref([]);
let obtainedBadges = ref([]);

const toggleFollowersModal = ref(false);
const toggleFollowingModal = ref(false);

const followersList = ref([
  {
    id: 'followersList',
    items: []
  }
]);

const followingList = ref([
  {
    id: 'followingList',
    items: []
  }
]);


const fetchUserProfile = async () => {
  if (route.params.id === 'me') {
    member.value = loggedInUser.value;
  } else {
    const fetchedUser = await userStore.fetchUser(route.params.id);
    if (fetchedUser) {
      member.value = fetchedUser;
    }
  }

  if (member.value) {
    console.log('member data: ', member.value);
    followers.value = member.value.followingYou;
    following.value = member.value.youreFollowing;

    if (member.value.topBadgeIds)
      topBadges.value = await badgeStore.fetchMultipleBadges(member.value.topBadgeIds);
    
    setFollowersList();

    if (route.params.id !== 'me') {
      checkIfAlreadyFollowing();
    }
  }
};

const setFollowersList = () => {
  for (let i = 0; i < followers.value.length; i++) {
    let followerItem = followers.value[i];
    let listItem = {
      label: followerItem.name,
      suffix: '@' + followerItem.username,
      avatar: {
        src: 'https://github.com/benjamincanac.png',
        loading: 'lazy'
      },
      to: router.resolve({ path: '/profile/' + followerItem.id })
    };

    followersList.value[0].items.push(listItem);
  }

  for (let j = 0; j < following.value.length; j++) {
    let followingItem = following.value[j];
    let listItem = {
      label: followingItem.name,
      suffix: '@' + followingItem.username,
      avatar: {
        src: 'https://github.com/benjamincanac.png',
        loading: 'lazy'
      },
      to: router.resolve({ path: '/profile/' + followingItem.id })
    };

    followingList.value[0].items.push(listItem);
  }
}

const checkIfAlreadyFollowing = async () => {
  alreadyFollowing.value = await userStore.checkFollowers(route.params.id);
};

const handleFollowersModal = (input) => {
  if (followers.value.length > 0)
    toggleFollowersModal.value = input;
}

const handleFollowingModal = (input) => {
    if (following.value.length > 0)
      toggleFollowingModal.value = input;
}

const followUser = async () => {
 await userStore.follow(member.value.id, member.value.name);
}

const unfollowUser = async () => {
  await userStore.unfollow(member.value.id, member.value.name);
}

onMounted(async () => {
  await fetchUserProfile();
});
</script>

<template>
  <div class="profile">
    <div v-if="member" class="profile-header">
      <div class="profile-header-image">
        <img :src="getImageSrc('badgey_brad.png')" />
      </div>
      <div class="profile-header-text">
        <div class="profile-header-text-name">{{ member.name }}</div>
        <div class="profile-header-text-user">@{{ member.username }}</div>
        <div class="profile-header-text-follow cursor-pointer">
          <div @click="handleFollowersModal(true)" class="profile-header-text-followers">{{ followers.length }} Followers</div>
          <div @click="handleFollowingModal(true)" class="profile-header-text-following">{{ following.length }} Following</div>
        </div>
        <div class="profile-about desktop py-2">
          {{ member.description }}
        </div>
        <div v-if="route.params.id !== 'me'" class="profile-follow">
          <div v-if="alreadyFollowing" class="py-2">
            <UBadge class="py-2" leading-icon="i-lucide-users-round" size="lg" variant="none">Followed</UBadge>

            <UButton @click="unfollowUser" color="neutral" variant="outline" size="md" class="text-[var(--badgey-black)] hover:text-white py-2 mx-2 cursor-pointer" icon="i-lucide-user-minus">Unfollow</UButton>
          </div>
          <div v-else class="py-2">
            <UButton @click="followUser" color="neutral" variant="outline" size="lg" class="text-[var(--badgey-black)] hover:text-white cursor-pointer" icon="i-lucide-user-plus">Follow</UButton>
          </div>
        </div>
      </div>
    </div>

    <div v-if="member" class="profile-about mobile py-5">
      {{ member.description }}
    </div>

    <div class="profile-top">
      <div class="profile-top-header">Top badges</div>
      <div class="profile-top-badges">
          <BadgeItem :badge="{ name: 'Custom 1', image: 'custom_badge1.png'}" />
          <BadgeItem :badge="{ name: 'Custom 2', image: 'custom_badge1.png'}" />
          <BadgeItem :badge="{ name: 'Custom 3', image: 'custom_badge1.png'}" />
      </div>
    </div>

    <div class="profile-list">
      <div class="profile-list-badges">
        <template v-for="i in 3" :key="i">
          <BadgeItem :badge="{ name: 'Custom 1', image: 'custom_badge1.png'}" />
          <BadgeItem :badge="{ name: 'Custom 2', image: 'custom_badge2.png'}" />
          <BadgeItem :badge="{ name: 'Custom 3', image: 'custom_badge3.png'}" />
        </template>
      </div>
    </div>

    <UModal 
      v-model:open="toggleFollowersModal"
      :title="'Followers (' + followers.length + ' total)'"
      :close="{
          color: 'primary',
          variant: 'link',
          class: 'border-none',
          onClick: () => handleFollowersModal(false),
      }">
      <template #body>
        <UCommandPalette v-model="value" placeholder="Search users..." :groups="followersList" class="flex-1 h-75" size="lg" ignoreFilter="false"/>
      </template>
    </UModal>

    <UModal 
      v-model:open="toggleFollowingModal"
      :title="'Following (' + following.length + ' total)'"
      :close="{
          color: 'primary',
          variant: 'link',
          class: 'border-none',
          onClick: () => handleFollowingModal(false),
      }">
      <template #body>
        <UCommandPalette v-model="value" placeholder="Search users..." :groups="followingList" class="flex-1 h-75" size="lg" ignoreFilter="false" />
      </template>
    </UModal>

  </div>
</template>

<style scoped>
.profile {
  background-color: var(--badgey-white);
  width: 100%;
  padding: 50px 300px;
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: center;
}

.profile-header {
  flex: 1;
  display: flex;
  justify-content: flex-start;
  align-items: start;
  width: 100%;
}

.profile-header-image {
  flex: 1;
  flex-basis: 25%;
  height: 200px;
  margin-right: 20px; 
}

.profile-header-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top center;
}

.profile-header-text {
  flex: 1;
  flex-basis: 75%
}

.profile-header-text-name {
  font-size: 36px;
}

.profile-header-text-user {
  font-size: 24px;
}

.profile-header-text-follow {
  display: inline-block;
  padding: 10px 0;
}

.profile-header-text-followers:hover,
.profile-header-text-following:hover {
  text-decoration: underline;
}

.profile-header-text-followers,
.profile-header-text-following {
  float: left;
  margin-right: 10px;
  font-size: 20px;
  font-style: italic;
  opacity: 0.75; 
}

.profile-top {
  flex: 1;
  width: 100%;
  padding: 40px 0 20px 0;
}

.profile-top-header {
  font-size: var(--badgey-text-subheader-size);
}

.profile-top-badges {
  background-color: white;
  padding: 20px;
  margin: 20px 0;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
}

.profile-list {
  flex: 1;
  width: 100%;
  padding: 20px 0;
}

.profile-list-sort {
  text-align: right;
}

.profile-list-badges {
  background-color: #fff;
  width: 100%;
  padding: 20px;
  margin: 20px 0;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
}

.profile-followers {
  max-height: 200px;
  overflow-y: auto;
}

@media all and (max-width: 1023px) {
  .profile {
    padding: 20px;
    flex-direction: column;
  }

  .profile-header-image {
    width: 85px;
    height: 85px;
  }

  .profile-top-badges {
    margin-top: 0;
  }

}
</style>
