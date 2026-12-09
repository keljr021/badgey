<script setup>
import { ref, defineEmits, onMounted } from 'vue';
import { storeToRefs } from 'pinia'
import { useCanvasStore } from '@/store/canvas.js'

const emit = defineEmits(['close']);

const canvasStore = useCanvasStore();

const { canvasName, canvasDescription } = storeToRefs(canvasStore);

const textName = ref('');
const textDescription = ref('');

const loadText = () => {
  textName.value = canvasName.value;
  textDescription.value = canvasDescription.value;
};

const updateText = (type) => {
  switch(type) {
    case 'name':
      canvasName.value = textName.value
      break;
    case 'description':
      canvasDescription.value = textDescription.value;
      break;
  }  
};

onMounted(() => {
  loadText();
});



</script>

<template>
  <div class="create-menu-text">
    <div class="create-menu-text-header">
      Text

      <UButton color="neutral" variant="ghost" size="md" icon="i-lucide-x" class="float-right" @click="emit('close')" />
    </div>
    <div class="create-menu-text-content">
        <div class="create-menu-text-content-menu">
          Name: <br />
          <UInput v-model="textName" @update:modelValue="updateText('name')" class="w-full py-2" />
        </div>
        <div class="create-menu-text-content-menu">
          Description: <br />
          <UTextarea v-model="textDescription" @update:modelValue="updateText('description')" class="w-full py-2" />
        </div>
    </div>
  </div>
</template>