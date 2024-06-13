<script setup lang="ts">
import { useDayjs } from '#dayjs'
import type { IUser } from '~/types/IUser';
import { watch } from 'vue';

const dayjs = useDayjs()

const isCooldown = ref(false);
const styledTime = ref("");
const userData = useState<IUser>("user");

const cdWatch = computed(() => userData.value.cooldown);

watch(cdWatch, () => {
    updateTime();
})

function updateTime() {
    const targetTime = dayjs(userData.value.cooldown);

    const now = dayjs();
    const diff = targetTime.diff(now, 'seconds');
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;
    isCooldown.value = diff > 0;

    if (diff <= 0) {
        styledTime.value = '00:00';
    } else {
        styledTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
}

onMounted(() => {
    const interval = setInterval(updateTime, 1000);

    onUnmounted(() => {
        clearInterval(interval);
    });
});

const colors = [
    "#e9005d",
    "#00e6a2",
    "#003eb6",
    "#ffd800",
    "#004fc2",
    "#fff75b",
    "#f284ff",
    "#ffb000",
    "#0071c6",
    "#f6864a",
    "#00c1fc",
    "#c30043",
    "#c32544",
    "#009c5a",
    "#f6698d",
    "transparent"
];

chooseColor(colors[0]);

function chooseColor(color: string) {
    userData.value.color = color;
}
</script>

<template>
    <div class="grid grid-cols-8 gap-2 content-start p-5 w-fit">
        <div class="w-10 h-10 sm:w-20 sm:h-20 text-3xl hover:border-4 border-gray-100 ease-in duration-100" v-for="color in colors"
            @click="chooseColor(color)" :class="{ 'border-slate-700 border-4': userData.color == color }"
            :style="{ backgroundColor: color }">
            <div v-if="userData.color == color" class="w-full h-full bg-black/[.3] grid place-items-center">
                <UIcon v-if="color != 'transparent'" name="i-heroicons-check-16-solid" />
                <UIcon v-else name="i-heroicons-x-mark-20-solid" />
            </div>
        </div>

        <div v-if="isCooldown"
            class="absolute top-0 left-0 bg-black/[.9] backdrop-blur-sm w-full h-full flex flex-col items-center justify-center">
            <p class="text-2xl font-bold">
                {{ styledTime }}
            </p>
            <small>Cooldown expires in</small>
        </div>
    </div>
</template>