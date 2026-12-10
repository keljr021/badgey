<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia' 
import { getImageSrc } from '@/utils/imgHelpers.js'
import { useCanvasStore } from '@/store/canvas.js'
import { useDraftStore } from '@/store/draft.js'
import { useBadgeStore } from '@/store/badge.js'
import { useUserStore } from '@/store/user.js'
import '@/modules/badge/create/assets/create.css'

import axios from 'axios';

const emit = defineEmits(['reset-lines']);

const canvasStore = useCanvasStore();
const draftStore = useDraftStore();
const badgeStore = useBadgeStore();
const userStore = useUserStore();

const { stageRef, trRef, nodes, canvasName, canvasDescription } = storeToRefs(canvasStore);
const { loggedInUser } = storeToRefs(userStore);

const defaultName = ref('');
const openSaveDraftModal = ref(false);
const openPublishBadgeModal = ref(false);
const openPublishSuccessModal = ref(false);
const filename = ref('');
const selectedDraft = ref(null);

const badgeImageUrl = ref(null);
const badgeImageElement = ref(null);
const badgeNew = ref(null);

const toggleModal = (type, input) => {
  defaultName.value = 'draft' + new Date().getTime();
  trRef.value.getNode().hide();
  emit('reset-lines');

  if (type === 'draft') openSaveDraftModal.value = input ? input : !openSaveDraftModal.value;
  if (type === 'publish') openPublishBadgeModal.value = input ? input : !openPublishBadgeModal.value;
  if (type === 'success') openPublishSuccessModal.value = input ? input : !openPublishSuccessModal.value;
}

const reset = () => {
  canvasStore.resetCanvas();
  emit('reset-lines');
};

const exportPng = async () => {
   stageRef.value.getNode().toBlob({
    mimeType: 'image/png',
    pixelRatio: 2,
    callback(blob) {
      if (!blob) return;

      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename.value; // Forces download instead of navigation
      document.body.appendChild(link);
      link.click();

      // Clean up DOM and memory
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 100);
    }
  });


};

const saveDraft = () => {
  console.log('save draft clicked.');

  draftStore.addDraft(canvasName.value);
  toggleModal('draft', false);
};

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
  <div class="save-buttons" size="xl">
     <UFieldGroup orientation="horizontal">
       <UButton @click="reset" class="cursor-pointer" icon="i-lucide-trash-2" label="Reset" color="neutral" variant="outline" />

       <UButton @click="exportPng" class="cursor-pointer" icon="i-lucide-download" label="Export as PNG" color="neutral" variant="outline" />

        <UModal 
          v-model:open="openSaveDraftModal"
          title="Save as draft"
          :close="{
            color: 'primary',
            variant: 'link',
            class: 'border-none'
          }">

          <UButton @click="toggleModal('draft', true)" class="cursor-pointer" icon="i-lucide-file-plus-2" label="Save as draft" color="neutral" variant="outline" />

          <template #body class="py-4 px-4">
            <div class="save-dialog-filename">
               Name: <UInput v-model="filename" ref="filenameRef" class="mx-2" :autofocus="openSaveDraftModal === true" />
            </div>
            <div class="save-dialog-buttons">
              <UButton @click="saveDraft" color="neutral" variant="outline" size="md" icon="i-lucide-save" class="float-right" label="Save"/>
            </div>
          </template>
        </UModal>
       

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

          <UButton @click="toggleModal('publish', true);convertStageToUrl()" class="cursor-pointer" icon="i-lucide-upload" label="Publish badge" color="neutral" variant="outline" />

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
       
     </UFieldGroup>
  </div>
</template>

<style scoped>
.save-dialog {
  display: flex;
  flex-direction: column;
}

.save-dialog-badge,
.save-dialog-form {
  flex: 1;
  width: calc(50% - 40px);
  padding: 20px;
  float: left;
}

.save-dialog-badge img {
    width: 250px;
    text-align: center;
}
.save-dialog-form-input {
    flex: 1;
    width: 100%;
    padding-bottom: 20px;
}

.save-dialog-form-input-header {
    font-weight: bold;
}

.confirm-dialog-section {
  padding: 20px 0;
}

.confirm-dialog-section-header {
    font-weight: bold;
}
</style>