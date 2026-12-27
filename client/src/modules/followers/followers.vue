<script setup>
import { ref, computed, onMounted } from 'vue'; 
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import FollowItem from './partials/FollowItem.vue'

const route = useRoute();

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

onMounted(async () => {
  console.log('Follow finding ID: ', route.params.id);
});

</script>

<template>
    <div class="follow">
        <div class="follow-title">Followers</div>
        <div class="follow-body">
            <UTabs :items="pageTabs" variant="link" size="xl" color="success">
                <template #following>
                    <FollowItem />
                </template>

                <template #followers>
                    <FollowItem />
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
  width: 100%;
  padding: 20px;
}
</style>
