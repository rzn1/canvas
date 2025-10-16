<template>
    <div class="w-full h-screen">
        <canvas class="bg-zinc-950" ref="canvas" @mousemove="highlightTile" @panzoomstart="startPan" @click="placeTile"
            @wheel="zoomEvent"></canvas>
    </div>
</template>

<script setup lang="ts">
import Panzoom from '@panzoom/panzoom';
import type { PanzoomObject } from '@panzoom/panzoom';
import { onSnapshot, collection } from "firebase/firestore";
import { useFirebase } from "~/composables/useFire";
import { initCooldown, hasCooldown } from '~/composables/useManager';
import type { IUser } from '~/types/IUser';
import { useSound } from '@vueuse/sound'

const { play } = useSound('/sounds/tile.mp3')
const canvas = ref<HTMLCanvasElement>()
const ctx = ref<CanvasRenderingContext2D | null | undefined>(undefined);
const gridSize = 20
const rows = 400
const cols = 400
const canvasWidth = gridSize * cols
const canvasHeight = gridSize * rows
const lastMouse = ref(0);

const tiles = Array.from({ length: rows }, () => Array(cols).fill('transparent'));
const hoveredTile = ref({ col: -1, row: -1 });

function createTile(row: number, col: number, color: string) {
    const { createTile } = useFirebase();
    createTile(row, col, color);
    drawTile(row, col, color);
    addCooldown();
    play();
}

async function addCooldown() {
    const date = await $fetch<Date>("/api/fetchAddCooldown");
    initCooldown(date);
}


const placeTile = (event: MouseEvent) => {
    const userData = useState<IUser>("user");

    if (lastMouse.value != event.clientX) return;
    if (hasCooldown()) return;

    const mouseData = getMousePos(event);

    if (!mouseData) return;

    const { col, row } = mouseData;

    const color: string = userData.value.color;

    if (color == "") return;

    tiles[row][col] = color;
    createTile(row, col, color);
}

const drawCanvas = () => {
    if (!ctx.value) return;
    ctx.value.clearRect(0, 0, canvasWidth, canvasHeight)

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            ctx.value.fillStyle = tiles[row][col]
            ctx.value.fillRect(col * gridSize, row * gridSize, gridSize, gridSize)
        }
    }
}

const drawTile = (row: number, col: number, color: string) => {
    if (!ctx.value) return;
    ctx.value.fillStyle = color;
    ctx.value.fillRect(col * gridSize, row * gridSize, gridSize, gridSize);
};

const highlightTile = (event: MouseEvent) => {
    const mouseData = getMousePos(event);

    if (!mouseData || !ctx.value) return;

    const { col, row } = mouseData;



    if (col !== hoveredTile.value.col || row !== hoveredTile.value.row) {
        const atCol = tiles[hoveredTile.value.row];

        if (atCol && atCol[hoveredTile.value.col]) {
            const prevTile = atCol[hoveredTile.value.col];
            const x = hoveredTile.value.col * gridSize;
            const y = hoveredTile.value.row * gridSize;

            ctx.value.clearRect(x, y, gridSize, gridSize);
            ctx.value.fillStyle = prevTile;
            ctx.value.fillRect(x, y, gridSize, gridSize);
        }

        hoveredTile.value = { col, row };
        if (hoveredTile.value.col >= 0 && hoveredTile.value.row >= 0) {
            ctx.value.strokeStyle = 'white';
            ctx.value.lineWidth = 2;
            const x = hoveredTile.value.col * gridSize;
            const y = hoveredTile.value.row * gridSize;
            ctx.value.strokeRect(x + 1, y + 1, gridSize - 2, gridSize - 2);
        }
    }
};

const getMousePos = (event: MouseEvent) => {
    if (!canvas.value || !xxx.value) return;

    const zoomLevel = xxx.value.getScale();
    const rect = canvas.value.getBoundingClientRect();
    const mouseX = (event.clientX - rect.left) / zoomLevel;
    const mouseY = (event.clientY - rect.top) / zoomLevel;
    const col = Math.floor(mouseX / gridSize);
    const row = Math.floor(mouseY / gridSize);

    return { col, row };
};

const xxx = ref<PanzoomObject>();

const zoomEvent = (event: WheelEvent) => {
    if (!xxx.value) return;
    xxx.value.zoomWithWheel(event);
}

const startPan = (event: CustomEvent) => {
    lastMouse.value = event.detail.originalEvent.clientX;
};

onMounted(async () => {
    const { firestore, deleteCollection } = useFirebase();

    await nextTick();

    if (!canvas.value) return;
    xxx.value = Panzoom(canvas.value, { contain: 'outside', canvas: true });

    const ratio = window.devicePixelRatio;
    canvas.value.width = canvasWidth * ratio;
    canvas.value.height = canvasHeight * ratio;
    canvas.value.style.width = `${canvasWidth}px`;
    canvas.value.style.height = `${canvasHeight}px`;

    ctx.value = canvas.value.getContext('2d');
    if (ctx.value) {
        ctx.value.imageSmoothingEnabled = false;
        (ctx.value as any).mozImageSmoothingEnabled = false;
        (ctx.value as any).webkitImageSmoothingEnabled = false;
        ctx.value.scale(ratio, ratio);
    }
    drawCanvas();

    onSnapshot(collection(firestore, 'tileData'), (docSnapshot) => {
        docSnapshot.docs.forEach((doc) => {
            const { row, col, color } = doc.data();
            tiles[row][col] = color;
            drawTile(row, col, color);
        });
    });
})
</script>

<style scoped>
canvas {
    cursor: crosshair;
    image-rendering: pixelated;
}
</style>