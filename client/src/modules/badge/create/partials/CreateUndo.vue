<script setup>
import { computed, defineEmits } from 'vue';
import { storeToRefs } from 'pinia';
import { useCanvasStore } from '@/store/canvas.js'
import { useDraftStore } from '@/store/draft.js'
import { useBadgeStore } from '@/store/badge.js'
import '@/modules/badge/create/assets/create.css'

const emit = defineEmits(['reset-lines']);

const canvasStore = useCanvasStore();
const draftStore = useDraftStore();
const badgeStore = useBadgeStore();

const { history, historyStep } = storeToRefs(canvasStore);

const showUndo = computed(() => historyStep.value === 0);
const showRedo = computed(() => historyStep.value === history.value.length);

const undo = () => {
   console.log('undo button clicked.');
   canvasStore.undoCanvas();
};

const redo = () => {
   console.log('redo button clicked.');
   canvasStore.redoCanvas();
};

const reset = () => {
  canvasStore.resetCanvas();
  emit('reset-lines');
};

const saveDraft = () => {
  console.log('save draft clicked.');
};

const publishBadge = () => {
  console.log('publish badge clicked.');
};
</script>

<template>
  <div class="undo-buttons">
    <UFieldGroup orientation="horizontal">
      <UTooltip text="Undo action">
        <UButton @click="undo" :disabled="showUndo" class="cursor-pointer" icon="i-lucide-undo" color="neutral" label="Undo" variant="outline" caption="Undo" />
      </UTooltip>
 
     <UTooltip text="Resets the canvas back to default">
       <UButton @click="reset" class="cursor-pointer" icon="i-lucide-eraser" color="neutral" variant="outline" label="Reset" />
     </UTooltip>
 
      <UTooltip text="Redo action">
        <UButton @click="redo" :disabled="showRedo" class="cursor-pointer" trailing-icon="i-lucide-redo" color="neutral" label="Redo" variant="outline" caption="Redo" />
      </UTooltip>
    </UFieldGroup>
  </div>
</template>

