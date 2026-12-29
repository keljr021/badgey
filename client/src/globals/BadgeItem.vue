<script setup>
import { getImageSrc } from '@/utils/imgHelpers.js'
import { defineProps, ref } from 'vue'

const props = defineProps({
    badge: Object,
});

const open = ref(false);

function toggleModal(input) {
    open.value = input;
}

function clickBadge() {
    console.log('profile badge clicked.');
    toggleModal(true);
}

</script>

<template>
    <UModal 
        v-model:open="open"
        :ui="{ 
            content: 'w-full px-2 sm:max-w-4xl sm:px-8', 
            header: 'border-0 sm:px-0',
            body: 'border-0 px-8', 
            footer: 'justify-center' 
        }">
        <div class="badge" @click="clickBadge()">
            <div class="badge-image"><img :src="getImageSrc(badge.image)" /></div>
            <div class="badge-name">{{ badge.name }}</div>
        </div>

        <template #body>
            <div class="badge-modal">
                <div class="badge-modal-image pb-4">
                    <img :src="getImageSrc(badge.image)" />
                </div>
                <div class="badge-modal-text">
                    <div class="badge-modal-text-section pb-4">
                        <div class="badge-modal-text-section-title">
                            {{ badge.name }}
                        </div>
                        <div class="badge-modal-text-section-date pt-2">
                            Obtained December 5, 2025
                        </div>
                        <div class="badge-modal-text-section-author pb-2">
                            Created by: John Doe
                        </div>
                    </div>
                    <div class="badge-modal-text-section-info">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce et interdum arcu. Etiam neque purus, facilisis non nisl et, facilisis egestas lorem. Donec sed eros eget ipsum euismod fringilla interdum a risus. Duis dapibus id ex at mollis. 
                    </div>
                </div>
            </div>
        </template>

        <template #footer>
            <div class="mobile flex justify-center">
                <UButton size="xl" icon="i-lucide-x" label="Close" color="neutral" variant="outline" @click="toggleModal(false)" />
            </div>
        </template>
    </UModal>
</template>

<style scoped>
.badge {
    flex: 1;
    flex-basis: calc(33% - 50px);
    border-radius: 10%;
    margin: 20px 10px;
    padding: 10px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
}

.badge:hover {
    font-weight: bold;
    background-color: rgb(226, 243, 241, 0.25);
}

.badge-image {
  width: 145px;
  height: 145px;
  margin: 20px auto;
}

.badge-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
}

.badge-text {
    font-size: 20px;
} 

.badge-modal {
    display: flex;
    flex-direction: row;
}

.badge-modal-image {
    flex: 1;
    flex-basis: 40%;
}

.badge-modal-image img {
    width: 157px;
}

.badge-modal-text {
    flex: 1;
    flex-basis: 60%;
}

.badge-modal-text-section {
    padding-bottom: 20px;
}

.badge-modal-text-section-title {
    font-size: 24px;
}

@media all and (max-width: 1023px) {
    .badge-image {
        width: 75px;
        height: 75px;
    }

    .badge-modal-text {
        width: 90%;
    }
}
</style>