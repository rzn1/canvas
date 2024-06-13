<script setup lang="ts">
const menuState = ref(false);
</script>

<template>
    <div class="bg-[url('https://i.imgur.com/vkADvDt.png')] bg-cover bg-no-repeat">
        <Navbar @toggleMenu="menuState = !menuState" />
        <div class="w-full">
            <slot />
        </div>
    </div>
</template>