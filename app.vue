<script setup lang="ts">
import { initUser } from '~/composables/useManager';
import type { IUser } from '~/types/IUser';


const data: IUser = await initUser();
console.log(data);

</script>

<template>
  <NuxtLayout name="main" class="min-h-screen">
    <div>
      <NuxtLoadingIndicator :throttle="0" />
      <NuxtPage />
    </div>
  </NuxtLayout>
</template>