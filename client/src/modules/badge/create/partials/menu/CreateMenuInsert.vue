<script setup>
import { defineEmits } from 'vue'
import { useCanvasStore } from '@/store/canvas.js';
import '@/modules/badge/create/assets/create.css';

const emit = defineEmits(['close']);

const canvasStore = useCanvasStore();

const insertItem = (input) => {
    console.log('insert: ', input);
    canvasStore.addItem(input);
}

const insertShape = () => {
  console.log('- insert shape ');
  insertItem({ type: 'polygon' });
};

const insertLine = () => {
  console.log('- insert line ');
  insertItem({ type: 'line' });
};

const insertText = () => {
  console.log('- insert text ');
  insertItem({ type: 'text' });
};
</script>

<template>
  <div class="menubox" id="insert-menu">
    <div class="menubox-header">
      &nbsp;
      <UButton color="neutral" variant="ghost" size="md" icon="i-lucide-x" class="float-right" @click="emit('close')" />
    </div>
    <div class="menubox-list">
      <div class="menubox-list-header">Insert shape</div>
      <div class="menubox-header-menu-list">
        <div class="menubox-list-item-shape" @click="insertShape">
          <div class="menubox-list-item-shape-icon"><UIcon name="i-lucide-diamond-plus" class="size-5" /></div>
          <div class="menubox-list-item-shape-text">Shape</div>
        </div> 
        <div class="menubox-list-item-shape" @click="insertLine">
          <div class="menubox-list-item-shape-icon"><UIcon name="i-lucide-slash" class="size-5" /></div>
          <div class="menubox-list-item-shape-text">Line</div>
        </div> 
        <div class="menubox-list-item-shape" @click="insertText">
          <div class="menubox-list-item-shape-icon"><UIcon name="i-lucide-list-plus" class="size-5" /></div>
          <div class="menubox-list-item-shape-text">Text</div>
        </div> 
      </div>
    </div>
  </div>
</template>