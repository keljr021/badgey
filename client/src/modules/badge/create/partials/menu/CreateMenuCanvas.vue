<script setup>
import { ref, toRefs, defineEmits, computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import * as canvasConfig from '@/modules/badge/create/assets/canvasConfig.js';
import { useCanvasStore } from '@/store/canvas.js';
import '@/modules/badge/create/assets/create.css';

const canvasStore = useCanvasStore();

const emit = defineEmits(['close']);

const { selectedCanvas, selectedCanvasFill, selectedCanvasSides, selectedCanvasAngle, selectedCanvasBorder } = storeToRefs(canvasStore);

const canvasPolygonSides = ref(3);
const canvasPolygonAngle = ref(0);

const borderStyles = ref([
  {
    label: 'None',
    value: 'none',
    icon: 'i-lucide-square-off'
  },
  {
    label: 'Solid',
    value: 'solid',
    icon: 'i-lucide-minus'
  },
]);

const setBorder = ref(false);
const borderSizeValue = ref(1);
const canvasFillValue = ref('#ffffff');
const borderStrokeValue = ref('#000000');

const canvasFillColor = computed(() => ({ backgroundColor: canvasFillValue.value }));
const borderStrokeColor = computed(() => ({ backgroundColor: borderStrokeValue.value }));

const showBorderOptions = ref(false);


const setCanvas = (input) => {
  console.log('set canvas to: ', input);

  if (input === 'polygon') 
    canvasStore.changeCanvasSides(canvasPolygonSides.value);

  canvasStore.changeCanvas(input);
}

const setCanvasPolygonSides = () => {
  console.log('set polygon sides to: ', canvasPolygonSides.value);
  canvasStore.changeCanvasSides(canvasPolygonSides.value);
}

const setCanvasPolygonAngle = () => {
  canvasPolygonAngle.value += 90;
  console.log('set polygon angle to: ', canvasPolygonAngle.value);
  canvasStore.changeCanvasAngle(canvasPolygonAngle.value);
}

const setCanvasFill = (input) => {
  console.log('set canvas fill: ', input);
  canvasStore.changeCanvasFill(input);
}

const loadBorder = () => {
  if (selectedCanvasBorder.value.stroke && selectedCanvasBorder.value.strokeWidth) {
    setBorder.value = true;
    showBorderOptions.value = true;

    borderSizeValue.value = selectedCanvasBorder.value.strokeWidth;
    borderStrokeValue.value = selectedCanvasBorder.value.stroke;
  }
}

const handleBorder = (input) => {
    console.log('set border: ', input);

    let defaultBorder = { style: 'solid', strokeWidth: 1, fill: '#fff', stroke: '#000' };
    let borderConfig = { 
      ...defaultBorder, 
      strokeWidth: borderSizeValue.value,
      stroke: borderStrokeValue.value,
      ...input,
    };


    console.log(' - [handleBorder] borderConfig: ', borderConfig);

    canvasStore.changeCanvasBorder(borderConfig);

    if (input.style === 'none')
        canvasStore.changeCanvasBorder(canvasConfig.baseValues);
}


const setBorderStyle = () => {
  console.log('set border style: ', setBorder.value);
  showBorderOptions.value = setBorder.value !== null;

  if (setBorder.value)
    handleBorder({ style: 'solid', strokeWidth: 1, fill: '#fff', stroke: '#000' });
  else
    handleBorder({ style: 'none' });

};

const setBorderSize = () => {
  console.log('set border size: ', borderSizeValue.value);
  handleBorder({ strokeWidth: borderSizeValue.value });
};

const setBorderStroke = () => {
  console.log('set border stroke: ', borderStrokeValue.value);
  handleBorder({ stroke: borderStrokeValue.value });
};

onMounted(() => {
  loadBorder();
})
</script>

<template>
  <div class="menubox" id="canvas-menu">
    <div class="menubox-header">
      &nbsp;
      <UButton color="neutral" variant="ghost" size="md" icon="i-lucide-x" class="float-right" @click="emit('close')" />
    </div>
    <div class="menubox-list">
      <div class="menubox-list-header">Canvas shape</div>
      <div class="menubox-list-item-shape" :class="{ 'active': selectedCanvas === 'circle' }" @click="setCanvas('circle')">
        <div class="menubox-list-item-shape-icon"><UIcon name="i-lucide-circle" class="size-5" /></div>
        <div class="menubox-list-item-shape-text">Circle</div>
      </div> 
      <div class="menubox-list-item-shape" :class="{ 'active': selectedCanvas === 'rectangle' }" @click="setCanvas('rectangle')">
        <div class="menubox-list-item-shape-icon"><UIcon name="i-lucide-square" class="size-5" /></div>
        <div class="menubox-list-item-shape-text">Rectangle</div>
      </div>
      <div class="menubox-list-item-shape" :class="{ 'active': selectedCanvas === 'polygon' }" @click="setCanvas('polygon')">
        <div class="menubox-list-item-shape-icon"><UIcon name="i-lucide-octagon" class="size-5" /></div>
        <div class="menubox-list-item-shape-text">Polygon</div>
      </div>  
    </div>
    <div class="menubox-options" v-if="selectedCanvas === 'polygon'">
      <div class="py-2">
        Sides:
        <UInputNumber v-model="canvasPolygonSides" @change="setCanvasPolygonSides" class="w-25 mx-2" :increment="{ size: 'sm' }" :decrement="{ size: 'sm' }" :min="3" />
      </div>
      <div class="py-2">
      </div>
      <UButton @click="setCanvasPolygonAngle" class="mx-2 cursor-pointer" icon="i-lucide-rotate-cw" color="neutral" variant="outline" caption="Rotate 90°" label="Rotate 90°" />
    </div>

    <div class="create-menu-fill">
      <div class="menubox-list-input-header float-left my-9">Background color</div>
      <UPopover class="my-8 mx-3 float-right">
          <UButton color="neutral" variant="outline" size="lg">
            <template #leading>
              <span :style="canvasFillColor" class="size-4 rounded-full" />
            </template>
            Fill
          </UButton>

          <template #content>
            <UColorPicker v-model="canvasFillValue" @update:modelValue="setCanvasFill" class="p-2" />
          </template>
        </UPopover>
    </div>

    <USeparator />

    <div class="create-menu-border-header-menu">
      <div class="create-menu-border-header-menu-list">
        <USwitch 
          class="w-30 mx-2"
          v-model="setBorder" 
          @change="setBorderStyle" 
          :items="borderStyles" 
          :default-value="setBorder"
          value-key="value" 
          label="Set Border" 
        />
      </div>
      <div class="create-menu-border-header-menu-buttons" v-if="setBorder">

        <div class="createmenu-border-header-menu-buttons-size">
          Size:
          <UInputNumber v-model="borderSizeValue" @change="setBorderSize" class="w-25 mx-2" :increment="{ size: 'sm' }" :decrement="{ size: 'sm' }" :min="1" />
        </div>

        <div class="create-menu-border-header-menu-buttons-color">
            <UPopover class="my-8 mx-2">
              <UButton color="neutral" variant="outline" size="lg">
                <template #leading>
                  <span :style="borderStrokeColor" class="size-4 rounded-full" />
                </template>
                Stroke
              </UButton>
  
              <template #content>
                <UColorPicker v-model="borderStrokeValue" @update:modelValue="setBorderStroke" class="p-2" />
              </template>
            </UPopover>
        </div>
      </div>
    </div>


  </div>
</template>