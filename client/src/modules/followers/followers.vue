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

const handleUnfollow = (id) => {
    console.log('unfollow user: ', id);
}

onMounted(async () => {
  console.log('Follow finding ID: ', route.params.id);
});

</script>

<template>
    <div class="follow">
        <div class="follow-title">Followers</div>
        <div class="follow-body">
            <UTabs :items="pageTabs" variant="link" size="xl" color="success" class="cursor-pointer">
                <template #following>
                    <div class="follow-total">11 total</div>
                    <template v-for="i in 11" :key="i">
                        <FollowItem 
                            :user="{
                                name: 'Test User',
                                company: 'Test Company',
                                username: 'testuser',
                                id: '12345',
                                followers: 11,
                                following: 22,
                            }"
                            @unfollow="handleUnfollow"
                        />
                    </template>
                </template>

                <template #followers>
                    <div class="follow-total">5 total</div>
                    <template v-for="i in 5" :key="i">
                        <FollowItem 
                            :user="{
                                name: 'Test User',
                                company: 'Test Company',
                                username: 'testuser',
                                id: '12345',
                                followers: 11,
                                following: 22,
                            }"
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
