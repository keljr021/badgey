<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia' 
import { getImageSrc } from '@/utils/imgHelpers.js'
import CreateMenuFile from './menu/CreateMenuFile.vue';
import CreateMenuCanvas from './menu/CreateMenuCanvas.vue'
import CreateMenuInsert from './menu/CreateMenuInsert.vue'
import CreateMenuImport from './menu/CreateMenuImport.vue'
import { useCanvasStore } from '@/store/canvas.js'
import { useDraftStore } from '@/store/draft.js'
import { useBadgeStore } from '@/store/badge.js'
import { useUserStore } from '@/store/user.js'
import '@/modules/badge/create/assets/create.css'

const showMenu = ref('');


const emit = defineEmits(['reset-lines']);

const canvasStore = useCanvasStore();
const draftStore = useDraftStore();
const badgeStore = useBadgeStore();
const userStore = useUserStore();

const { stageRef, trRef, nodes, canvasName, canvasDescription } = storeToRefs(canvasStore);
const { loggedInUser } = storeToRefs(userStore);

const defaultName = ref('');
const openPublishBadgeModal = ref(false);
const openPublishSuccessModal = ref(false);
const filename = ref('');
const selectedDraft = ref(null);

const badgeImageUrl = ref(null);
const badgeImageElement = ref(null);
const badgeNew = ref(null);

const handleClickMenuItem = (menuItem) => {
    if (showMenu.value === menuItem) 
        hideMenuItem();
    else 
        showMenuItem(menuItem);
}

const showMenuItem = (menuItem) => {
    showMenu.value = menuItem;
}

const hideMenuItem = () => {
    showMenu.value = '';
}

const toggleModal = (type, input) => {
  defaultName.value = 'draft' + new Date().getTime();
  trRef.value.getNode().hide();
  emit('reset-lines');

  if (type === 'publish') openPublishBadgeModal.value = input ? input : !openPublishBadgeModal.value;
  if (type === 'success') openPublishSuccessModal.value = input ? input : !openPublishSuccessModal.value;
}

const todaysDate = () => {
  const date = new Date();

  const formattedDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return formattedDate;
}

const convertStageToUrl = () => {
  //Creates PNG from Konva stage
  badgeImageUrl.value = stageRef.value.getNode().toDataURL({
    pixelRatio: 2
  });

  //Creates a link element
  const link = document.createElement('a');
  link.href = badgeImageUrl.value;
  badgeImageElement.value = link;
}

const submitBadge = async () => {
  console.log('publish badge clicked.');

  const imageToBlob = await stageRef.value.getNode().toBlob({
    mimeType: 'image/png',
    pixelRatio: 2
  });

  const formData = new FormData();
  formData.append('file', imageToBlob, 'badge.png');
  formData.append('name', canvasName.value);
  formData.append('description', canvasDescription.value);

  const newBadge = await badgeStore.addBadge(formData);

  badgeNew.value = newBadge;
  toggleModal('success', true);
};
</script>

<template>
  <div class="menu">
    <div :class="`menu-item ${showMenu === 'file' ? 'active' : ''}`" @click="handleClickMenuItem('file')">
        <div class="menu-item-icon"><UIcon name="i-lucide-folder-pen" class="size-5" /></div>
        <div class="menu-item-text">File</div>
    </div>
    <div :class="`menu-item ${showMenu === 'canvas' ? 'active' : ''}`" @click="handleClickMenuItem('canvas')">
        <div class="menu-item-icon"><UIcon name="i-lucide-badge" class="size-5" /></div>
        <div class="menu-item-text">Canvas</div>
    </div>  
    <div :class="`menu-item ${showMenu === 'insert' ? 'active' : ''}`" @click="handleClickMenuItem('insert')">
        <div class="menu-item-icon"><UIcon name="i-lucide-plus" class="size-5" /></div>
        <div class="menu-item-text">Insert</div>
    </div>
    <div :class="`menu-item ${showMenu === 'import' ? 'active' : ''}`" @click="handleClickMenuItem('import')">
        <div class="menu-item-icon"><UIcon name="i-lucide-import" class="size-5" /></div>
        <div class="menu-item-text">Import</div>
    </div>
    <div :class="`menu-item`" @click="hideMenuItem();toggleModal('publish', true);convertStageToUrl()">
        <div class="menu-item-icon"><UIcon name="i-lucide-upload" class="size-5" /></div>
        <div class="menu-item-text">Publish</div>
    </div> 
    
    <div v-if="showMenu !== ''" class="menu-close cursor-pointer">
      <UButton variant="ghost" size="md" icon="i-lucide-x" @click="hideMenuItem()" />
    </div>

    <create-menu-file v-if="showMenu === 'file'" @close="hideMenuItem" />
    <create-menu-canvas v-if="showMenu === 'canvas'" @close="hideMenuItem" />
    <create-menu-insert v-if="showMenu === 'insert'" @close="hideMenuItem" />
    <create-menu-import v-if="showMenu === 'import'" @close="hideMenuItem" />

    <UModal 
        v-model:open="openPublishBadgeModal"
        title="Confirm badge submission"
        :ui="{ 
        content: 'w-full px-2 py-2 sm:max-w-4xl sm:px-8 sm:py-4', 
        header: 'border-0 sm:px-0',
        body: 'border-0 px-8 py-4', 
        footer: 'justify-center' 
        }"
        :close="{
        color: 'primary',
        variant: 'link',
        class: 'border-none'
        }">

        <template #body class="py-4 px-4">
        <div class="save-dialog-badge">
            <img :src="badgeImageUrl" />
        </div>
        <div class="save-dialog-form">
            <div class="save-dialog-form-input">
            <div class="save-dialog-form-input-header pb-2">Badge name: </div>
            <div class="save-dialog-form-input-field">
                {{ canvasName === '' ? defaultName : canvasName }}
            </div>
            </div>
            <div class="save-dialog-form-input">
            <div class="save-dialog-form-input-header py-2">Description: </div>
            <div class="save-dialog-form-input-field">
                {{ canvasDescription }}
            </div>
            </div>
            <div class="save-dialog-form-input">
            <div class="save-dialog-form-input-header py-2">Created by: </div>
            <div class="save-dialog-form-input-field">
                {{ loggedInUser ? loggedInUser.name : 'n/a' }}
            </div>
            </div>
            <div class="save-dialog-form-input">
            <div class="save-dialog-form-input-header py-2">Date: </div>
            <div class="save-dialog-form-input-field">
                {{ todaysDate() }}
            </div>
            </div>
        </div>
        <div class="save-dialog-buttons text-center">
            <UButton @click="submitBadge" color="neutral" variant="outline" size="md" icon="i-lucide-upload" class="mx-2" label="Submit"/>
            <UButton @click="toggleModal('publish', false)" color="neutral" variant="outline" size="md" icon="i-lucide-x"  class="mx-2" label="Close"/>
        </div>
        </template>
    </UModal>

    <!-- Publish badge successful modal -->
    <UModal 
        v-model:open="openPublishSuccessModal"
        title="Badge submitted">

        <template #body class="py-4 px-4">
        <div class="confirm-dialog-section">
            <div class="confirm-dialog-section-header">Badge ID:</div>
            <div class="confirm-dialog-section-field">
            {{ badgeNew ? badgeNew.id : 'n/a' }}
            </div>
        </div>
        <div class="confirm-dialog-section">
            Your badge has been submitted, and our moderators will take a look at your new badge. Once approved, your badge will be available to share.
        </div>
        <div class="confirm-dialog-buttons text-center">
            <UButton @click="toggleModal('success', false)" color="neutral" variant="outline" size="md" icon="i-lucide-check"  class="mx-2" label="OK"/>
        </div>
        </template>
    </UModal>
  </div>
</template>

<style scoped>


</style>
