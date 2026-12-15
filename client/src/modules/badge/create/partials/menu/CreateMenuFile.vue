<script setup>
import { ref, toRefs, defineEmits, computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import * as canvasConfig from '@/modules/badge/create/assets/canvasConfig.js';
import { useCanvasStore } from '@/store/canvas.js';
import '@/modules/badge/create/assets/create.css';

const canvasStore = useCanvasStore();

</script>

<template>
  <div class="menubox" id="file-menu">
    <div class="menubox-header">
        &nbsp;
        <UButton color="neutral" variant="ghost" size="md" icon="i-lucide-x" class="float-right" @click="emit('close')" />
    </div>
    <div class="menubox-list">
      <div class="menubox-list-item" :class="{ 'active': selectedCanvas === 'circle' }" @click="setCanvas('circle')">
        <div class="menubox-list-item-icon"><UIcon name="i-lucide-circle" class="size-5" /></div>
        <div class="menubox-list-item-text">(file menu here)</div>
      </div>
    </div>
    


  </div>
</template>