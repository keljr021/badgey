<script setup>
import { ref, defineEmits, watch, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useCanvasStore } from '@/store/canvas.js';
import { useDraftStore } from '@/store/draft.js';
import '@/modules/badge/create/assets/create.css';

const emit = defineEmits(['close']);

const canvasStore = useCanvasStore();
const draftStore = useDraftStore();

const { canvasName, canvasDescription } = storeToRefs(canvasStore);
const { drafts, selectedDraft } = storeToRefs(draftStore);

const loading = ref(true);

const fileName = ref('');
const fileDescription = ref('');
const draftsList = ref([]);
const searchTerm = ref('');
const openSaveDraftModal = ref(false);

const closeMenu = () => {
  selectedDraft.value = null;
  emit('close');
}

const setText = () => {
  canvasName.value = fileName.value;
  canvasDescription.value = fileDescription.value;
}

const loadDrafts = async () => {
  draftsList.value = [];

  for (let i = 0; i < drafts.value.length; i++) {
    let draftItem = drafts.value[i];

    draftsList.value.push({
      ...draftItem,
      icon: 'i-lucide-file-pen',
      label: draftItem.name,
      description: 'Last updated: ' + draftItem.createdAt,
      value: draftItem.name,
    });
  }

  loading.value = false;
}

const openDraft = () => {
    console.log('open draft: ', selectedDraft.value.value);
    draftStore.loadDraft();
    emit('close');
}

const deleteDraft = async () => {
  const confirmDelete = confirm('Are you sure you want to this draft: ' + selectedDraft.value.value + '?');
  if (confirmDelete) {
      loading.value = true;
      console.log('delete draft: ', selectedDraft.value.value);
      await draftStore.removeDraft();
      loading.value = false;
  }
} 

const toggleDraftModal = (input) => {
  openSaveDraftModal.value = input;
}

const saveDraft = () => {
  console.log('save draft clicked.');
  draftStore.addDraft(canvasName.value);
  toggleDraftModal(false);
};

onMounted(() => {
  draftStore.fetchAllDrafts();
})

watch(() => drafts.value, () => {
  loadDrafts();
});
</script>

<template>
  <div class="menubox" id="file-menu">
    <div class="menubox-header">
        &nbsp;
        <UButton color="neutral" variant="ghost" size="md" icon="i-lucide-x" class="float-right" @click="closeMenu" />
    </div>
    <div class="menubox-list py-8">
      <div class="menubox-list-input py-2">
        <div class="menubox-list-input-header">Badge name</div>
        <UInput v-model="fileName" @update:modelValue="setText" class="w-full py-2" />
      </div>
      <div class="menubox-list-input pt-2">
        <div class="menubox-list-input-header">Badge description</div>
        <UTextarea v-model="fileDescription" :rows="3" @update:modelValue="setText" class="w-full py-2" />
      </div>
    </div>
    
    <USeparator />
    
    <div class="menubox-list py-8">
      <div class="menubox-list-input pt-2">
        <div class="menubox-list-input-header">Drafts</div>
        <UListbox v-model="selectedDraft" :loading="loading" :search-term="searchTerm" filter :items="draftsList" class="cursor-pointer py-2 mt-2 mb-4" />
      </div>
      <div class="menubox-list-input justify-space-between">
        <UButton :disabled="selectedDraft === null" color="neutral" variant="outline" size="lg" icon="i-lucide-folder-open" class="mr-4" label="Open draft" @click="openDraft" />
        <UButton :disabled="selectedDraft === null" color="neutral" variant="outline" size="lg" icon="i-lucide-file-minus-2" class="ml-4" label="Delete draft" @click="deleteDraft" />
      </div>
    </div>

    <div class="menubox-list py-8">
      <div class="menubox-list-input pt-2">
        <div class="menubox-list-input-header">Safe canvas as draft</div>
        <div class="menubox-list-input-text">Save existing canvas work to reload at a later date.</div>
        <div class="menubox-list-input justify-space-between my-4">
          <UModal 
            v-model:open="openSaveDraftModal"
            title="Save canvas as draft"
            :close="{
              color: 'primary',
              variant: 'link',
              class: 'border-none'
            }">

            <UButton @click="toggleModal(true)" class="cursor-pointer" icon="i-lucide-file-plus-2" size="lg" label="Save" color="neutral" variant="outline" />

            <template #body class="py-4 px-4">
              <div class="save-dialog-filename">
                Name: <UInput v-model="filename" ref="filenameRef" class="mx-2" :autofocus="openSaveDraftModal === true" />
              </div>
              <div class="save-dialog-buttons">
                <UButton @click="saveDraft" color="neutral" variant="outline" size="md" icon="i-lucide-save" class="float-right" label="Save"/>
              </div>
            </template>
          </UModal>
        </div>
      </div>
    </div>

  </div>
</template>