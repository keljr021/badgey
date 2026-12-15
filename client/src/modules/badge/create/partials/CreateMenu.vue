<script setup>
import { ref } from 'vue'
import CreateMenuFile from './menu/CreateMenuFile.vue';
import CreateMenuCanvas from './menu/CreateMenuCanvas.vue'
import CreateMenuInsert from './menu/CreateMenuInsert.vue'
import CreateMenuImport from './menu/CreateMenuImport.vue'
import '@/modules/badge/create/assets/create.css'

const showMenu = ref('');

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
    <div :class="`menu-item`" @click="">
        <div class="menu-item-icon"><UIcon name="i-lucide-upload" class="size-5" /></div>
        <div class="menu-item-text">Publish</div>
    </div> 
    
    <create-menu-file v-if="showMenu === 'file'" @close="hideMenuItem" />
    <create-menu-canvas v-if="showMenu === 'canvas'" @close="hideMenuItem" />
    <create-menu-insert v-if="showMenu === 'insert'" @close="hideMenuItem" />
    <create-menu-import v-if="showMenu === 'import'" @close="hideMenuItem" />
  </div>
</template>

<style scoped>


</style>
