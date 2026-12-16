<script setup>
import { defineEmits, ref } from 'vue';
import { useCanvasStore } from '@/store/canvas.js';
import '@/modules/badge/create/assets/create.css';

const emit = defineEmits(['close']);

const canvasStore = useCanvasStore();

const upload = ref(null);

const setImportedFile = () => {
  if (upload.value !== null) {
    canvasStore.importFile(upload.value);
  }
}
</script>

<template>
  <div class="menubox">
    <div class="menubox-header">
      Import image
      <UButton color="neutral" variant="ghost" size="md" icon="i-lucide-x" class="float-right" @click="emit('close')" />
    </div>
    <div class="menubox-box my-2">
      <UFileUpload
        v-model="upload"
        @update:modelValue="setImportedFile"
        label="Drop your image here"
        description="SVG, PNG, JPG or GIF (max. 2MB)"
        class="w-full min-h-48 py-2"
      />
    </div>
  </div>
</template>