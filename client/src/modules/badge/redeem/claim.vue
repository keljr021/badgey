<script setup>
import { getImageSrc } from '@/utils/imgHelpers.js'
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useBadgeStore } from '@/store/badge';
import { useUserStore } from '@/store/user';

const route = useRoute();
const router = useRouter();
const badgeId = ref(route.params.badgeId);
const badge = ref({});
const badgeAlreadyAdded = ref(false);

const badgeStore = useBadgeStore();
const userStore = useUserStore();

const { loggedInUser } = storeToRefs(userStore);

const loadBadge = async () => {
  badge.value = await badgeStore.fetchBadge(badgeId.value);
}

const submitCode = async () => {
  let badgeWasAdded = await badgeStore.addObtainedBadge(badgeId.value);
  if (badgeWasAdded) {
    badgeAlreadyAdded.value = true;
    const toast = useToast();
    toast.add({
        title: 'Obtained ' + badge.value.name,
        description: 'This badge will be added to your account. Manage your account from the Manage Badges page.',
        icon: 'i-lucide-badge-check',
        duration: 10000,
        actions: [{
          icon: 'i-lucide-folders',
          label: 'Manage Badges',
          color: 'neutral',
          variant: 'outline',
          onClick: () => {
            router.push({ name: 'manage' });
          },
        }]
    });
  }
}

onMounted(() => {
  loadBadge();
});
</script>

<template>
  <div class="claim">
    <div class="claim-title">New badge!</div>
    <div class="claim-image">
      <img :src="getImageSrc(badge.image)" />
    </div>
    <div class="claim-info">
      <div class="claim-info-name">{{ badge.name }}</div>
      <div class="claim-info-date">Created {{ new Date(badge.createdAt).toLocaleDateString() }}</div>
      <div class="claim-info-id">ID#: {{ badgeId }}</div>
    </div>
    <div class="claim-button">
      <UButton v-if="loggedInUser" @click="submitCode" :disabled="badgeAlreadyAdded" size="xl" color="neutral" variant="outline" icon="i-lucide-badge-plus" class="text-[var(--badgey-black)] hover:text-white cursor-pointer">Add badge to profile</UButton>
    </div>
  </div>
</template>

<style scoped>
.claim {
  background-color: var(--badgey-light-white);
  width: 100%;
  padding: 50px;
  display: flex;
  align-items: center;
  flex-direction: column;
}

.claim-title {
  flex: 1;
  font-family: var(--badgey-text-title-font);
  font-size: var(--badgey-text-title-size);
  padding-top: 20px;
  padding-bottom: 20px;
}

.claim-image {
  width: 250px;
  height: 250px;
  margin: 20px auto;
}

.claim-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.25);
}

.claim-info {
  text-align: center;
}

.claim-info-id {
  padding-top: 10px;
  padding-bottom: 20px;
  font-size: 0.9em;
}

.claim-info-name {
  padding: 20px 0;
  font-size: 32px;
}

.claim-info-company {
  font-size: 28px;
}

.claim-info-date {
  padding-bottom: 20px;
  font-size: 28px;
  font-style: italic;
}

.claim-button {
  padding: 40px;
}
</style>
