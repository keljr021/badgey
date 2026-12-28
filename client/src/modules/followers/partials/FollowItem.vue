<script setup>
import { ref, defineProps, defineEmits, toRefs } from 'vue'; 
import { useRouter } from 'vue-router';

const router = useRouter();
const emits = defineEmits(['unfollow']);

const props = defineProps({
    user: Object,
});

const { user } = toRefs(props);

const handleUnfollow = () => {
    emits('unfollow', user.value.id, user.value.name);
}
</script>

<template>
    <UCard class="follow-item">
        <div class="follow-item-text pb-2">
            <div class="follow-item-image">
                <UTooltip :text="user.name">
                    <UAvatar 
                        class="m-2"
                        src="https://github.com/benjamincanac.png" 
                        size="xl" 
                        :alt="user.name" 
                        loading="lazy"
                    />
                </UTooltip>
            </div>
            <div class="follow-item-text-name">{{ user.name }}</div>
            <div v-if="user.company" class="follow-item-text-company">{{ user.company }}</div>
            <div class="follow-item-text-username">@{{ user.username }}</div>
        </div>
        <div class="follow-item-follows py-2">
            <div class="follow-item-follows-followers float-left">{{ user.followingYou.length }} Follower<span v-if="user.followingYou.length !== 1">s</span></div>
            <div class="follow-item-follows-following float-right">{{ user.youreFollowing.length }} Following</div>
        </div>
        <div class="follow-item-actions py-2">
            <div class="follow-item-actions-button">
                <UButton @click="router.push({ name: 'profile', params: { id: user.id }})" color="neutral" variant="ghost" class="text-[var(--badgey-black)] hover:text-white float-left mr-3 cursor-pointer" icon="i-lucide-square-user">View profile</UButton>

                <UButton @click="handleUnfollow" color="neutral" variant="ghost" class="text-[var(--badgey-black)] hover:text-white float-left ml-3 cursor-pointer" icon="i-lucide-user-x">Unfollow</UButton>
            </div>
        </div>
    </UCard>
</template>

<style scoped>
.follow-item {
    margin: 40px;
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: left;
    float: left;
    cursor: pointer;
}

.follow-item-image,
.follow-item-text,
.follow-item-follows,
.follow-item-actions {
    flex: 1;
}

.follow-item-image {
    display: flex;
    flex-basis: 40px;
    float: left;
}

.follow-item-text-name,
.follow-item-text-username,
.follow-item-text-company {
    display: flex;
}

.follow-item-text-username,
.follow-item-text-company {
    opacity: 0.85;
}

.follow-item-text-name {
    font-size: 1.1em;
    font-weight: 500;
}

.follow-item-follows {
    padding-left: 60px;
    opacity: 0.85;
}

.follow-item-actions {
    padding-top: 60px;
    cursor: pointer;
}

@media all and (max-width: 768px) {
    .follow-item {
        margin: initial;
        padding: initial;
    }
}
</style>
