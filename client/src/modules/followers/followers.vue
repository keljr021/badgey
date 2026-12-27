<script setup>
import { ref, computed, onMounted } from 'vue'; 
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';

const route = useRoute();

onMounted(async () => {
  console.log('Follow finding ID: ', route.params.id);
});

</script>

<template>
  <div class="follow">
    <div class="follow-title">Followers</div>

  </div>
</template>

<style scoped>
.follow {
  background-color: var(--badgey-white);
  width: 100%;
  padding: 50px 200px;
  display: flex;
  flex-direction: row;
}

.follow-title {
  flex: 1;
  font-family: var(--badgey-text-title-font);
  font-size: var(--badgey-text-title-size);
  padding-top: 20px;
  padding-bottom: 80px;
}


</style>
