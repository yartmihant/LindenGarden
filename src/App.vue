<template>
    <div class="fixed inset-0 w-full h-full bg-gray-100">
        <!-- Full screen canvas -->
        <canvas id="canvas" class="absolute w-full h-full"></canvas>

        <!-- Left panel - L-System Form -->
        <LSystemForm
            :model="model"
            :figureCollection="figureCollection"
            v-model:chosen="chosen"
            @update:model="onModelUpdate"
            @share-config="shareCurrentConfig"
            @rotate-camera="rotateCamera"
            class="absolute top-4 left-4 z-10"
        />

        <!-- Right panel - Help Panel -->
        <HelpPanel class="absolute top-4 right-4 z-10" />
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import type { LSystemModelState} from '@/types';
import { generateLProgram, drawLSystem } from '@/LSystem'; // Import L-System generation and drawing functions
import LSystemForm from '@/LSystemForm.vue'; // Import form component
import HelpPanel from '@/HelpPanel.vue'; // Import help panel component
import LSystemCollection from '@/LSystemCollection'; // Import L-System collection
import { readLSystemFromUrl, generateLSystemUrl, copyUrlToClipboard } from '@/urlUtils'; // Import URL utilities

const figureCollection = LSystemCollection; // Collection of figures
const chosen = ref(0); // Index of selected figure

const model = ref<LSystemModelState>({ ...figureCollection[chosen.value] });

watch(chosen, (val: number) => {
    if (val >= 0 && val < figureCollection.length) {
        model.value = { ...figureCollection[val] };
        render();
    }
    // For val = -1 (custom system) do nothing,
    // as the model already contains the custom configuration
});

function onModelUpdate(newModel: any) { // Handle model update
    model.value = { ...newModel }; // Update model
    render(); // Redraw
}

// Function to read configuration from URL on page load
function loadConfigFromUrl() {
    const urlConfig = readLSystemFromUrl();
    if (urlConfig) {
        // If configuration is loaded from URL, use it instead of default
        model.value = {
            name: urlConfig.name || 'Loaded L-System',
            axiom: urlConfig.axiom || 'F',
            stepAngle: urlConfig.stepAngle || 90,
            rules: urlConfig.rules || { 'F': 'F+F-F-F+F' },
            drawOptions: urlConfig.drawOptions || { 'F': { color: '#000000', lineWidth: 2, step: 1 } },
            camera: urlConfig.camera || { x: 0, y: 0, angle: 0, scale: 1 },
            power: urlConfig.power || 2,
            iteration: urlConfig.iteration || 1,
            iterations_max: urlConfig.iterations_max || 10,
        };
        chosen.value = -1; // Set to -1 to show this is a custom configuration
        render();
    }
}

// Function to generate and copy URL with current configuration
async function shareCurrentConfig() {
    try {
        const url = generateLSystemUrl(model.value);
        await copyUrlToClipboard(url);
        alert('URL copied to clipboard!\n\n' + url);
    } catch (error) {
        console.error('Error copying URL:', error);
        alert('Failed to copy URL');
    }
}

// Function to rotate camera by 90 degrees
function rotateCamera() {
    model.value.camera.angle += 90;
    render();
}

let isDragging = false; // Mouse dragging flag
let lastMouseX = 0; // Last mouse X position
let lastMouseY = 0; // Last mouse Y position
let lastTouchDist = 0; // Last distance between two fingers
let lastTouchCenter = { x: 0, y: 0 }; // Last center between two fingers

function getTouchDist(e: TouchEvent) { // Get distance between two fingers
    if (e.touches.length < 2) return 0; // If less than two fingers — 0
    const dx = e.touches[0].clientX - e.touches[1].clientX; // Difference in X
    const dy = e.touches[0].clientY - e.touches[1].clientY; // Difference in Y

    return Math.sqrt(dx * dx + dy * dy); // Euclidean distance
}

function getTouchCenter(e: TouchEvent) { // Get center between two fingers
    if (e.touches.length < 2) return { x: 0, y: 0 }; // If less than two fingers — center (0,0)

    return {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2, // Average X
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2  // Average Y
    };
}

function render() { // L-System rendering function
    const canvas = document.getElementById('canvas') as HTMLCanvasElement; // Get canvas
    const ctx = canvas.getContext('2d')!; // Get drawing context
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas

    const program = generateLProgram(
        model.value.axiom,
        model.value.rules,
        Number(model.value.iteration),
        Number(model.value.power)
    )

    drawLSystem({ // Call L-System drawing function
        ctx,
        canvas,
        program,
        stepAngle: model.value.stepAngle,  // угол поворота
        drawOptions: model.value.drawOptions,
        power: model.value.power,
        iteration: model.value.iteration,
        camera: model.value.camera, // Camera parameters
    });
}

function resizeCanvasAndCamera() { // Resize canvas and camera
    const canvas = document.getElementById('canvas') as HTMLCanvasElement; // Get canvas

    // Force set dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render(); // Redraw
}

onMounted(() => { // Hook called on component mount
    // Load configuration from URL if available
    loadConfigFromUrl();

    // Force resize several times
    setTimeout(() => resizeCanvasAndCamera(), 0);
    setTimeout(() => resizeCanvasAndCamera(), 100);
    setTimeout(() => resizeCanvasAndCamera(), 500);

    window.addEventListener('resize', () => { // On window resize
        resizeCanvasAndCamera(); // Recalculate dimensions
    });

    const canvas = document.getElementById('canvas') as HTMLCanvasElement; // Get canvas

    // Mouse events
    canvas.addEventListener('mousedown', (e) => { // Mouse down
        isDragging = true; // Enable dragging
        const rect = canvas.getBoundingClientRect(); // Get canvas bounds
        lastMouseX = e.clientX - rect.left; // Save X position
        lastMouseY = e.clientY - rect.top; // Save Y position
    });

    canvas.addEventListener('mousemove', (e) => { // Mouse move
        if (!isDragging) return; // If not dragging — exit
        const rect = canvas.getBoundingClientRect(); // Canvas bounds
        const x = e.clientX - rect.left; // Current X
        const y = e.clientY - rect.top; // Current Y
        const dx = x - lastMouseX; // X offset
        const dy = y - lastMouseY; // Y offset
        lastMouseX = x; // Update X
        lastMouseY = y; // Update Y
        model.value.camera.x += dx; // Move camera X
        model.value.camera.y += dy; // Move camera Y
        render(); // Redraw
    });
    canvas.addEventListener('mouseup', () => { // Mouse up
        isDragging = false; // Disable dragging
    });
    canvas.addEventListener('mouseleave', () => { // Mouse leave canvas
        isDragging = false; // Disable dragging
    });

    // Mouse wheel (zoom)
    canvas.addEventListener('wheel', (e) => { // Mouse wheel scroll
        const canvas = document.getElementById('canvas') as HTMLCanvasElement;
        e.preventDefault(); // Prevent default behavior
        const scaleAmount = e.deltaY < 0 ? 1.1 : 0.9; // Determine scale (zoom in/out)
        const rect = canvas.getBoundingClientRect(); // Canvas boundaries
        const cx = e.clientX - rect.left; // Cursor X coordinate
        const cy = e.clientY - rect.top; // Cursor Y coordinate
        model.value.camera.x = cx - (cx - model.value.camera.x) * scaleAmount + (scaleAmount-1)*canvas.width / 2; // Center zoom relative to cursor
        model.value.camera.y = cy - (cy - model.value.camera.y) * scaleAmount + (scaleAmount-1)*canvas.height / 2;
        model.value.camera.scale *= scaleAmount; // Apply scale
        render(); // Redraw
    }, { passive: false });

    // Touch
    canvas.addEventListener('touchstart', (e) => { // Начало касания
        if (e.touches.length === 1) { // Одно касание — перетаскивание
            isDragging = true;
            const rect = canvas.getBoundingClientRect();
            lastMouseX = e.touches[0].clientX - rect.left;
            lastMouseY = e.touches[0].clientY - rect.top;
        } else if (e.touches.length === 2) { // Два касания — pinch zoom
            lastTouchDist = getTouchDist(e);
            lastTouchCenter = getTouchCenter(e);
        }
    });
    canvas.addEventListener('touchmove', (e) => { // Движение пальцев
        const canvas = document.getElementById('canvas') as HTMLCanvasElement;

        if (e.touches.length === 1 && isDragging) { // Перетаскивание одним пальцем
            const rect = canvas.getBoundingClientRect();
            const newX = e.touches[0].clientX - rect.left;
            const newY = e.touches[0].clientY - rect.top;

            // Вычисляем смещение в пикселях
            const dx = newX - lastMouseX;
            const dy = newY - lastMouseY;


            model.value.camera.x += dx;
            model.value.camera.y += dy;

            lastMouseX = newX;
            lastMouseY = newY;
            render();
        } else if (e.touches.length === 2) { // Два пальца — pinch zoom
            const newDist = getTouchDist(e); // Новое расстояние между пальцами
            const scaleAmount = newDist / lastTouchDist; // Во сколько раз изменился масштаб
            lastTouchDist = newDist; // Обновляем расстояние

            const newCenter = getTouchCenter(e); // Новый центр между пальцами
            const rect = canvas.getBoundingClientRect();
            const centerX = newCenter.x - rect.left;
            const centerY = newCenter.y - rect.top;


            // Применяем масштабирование относительно центра между пальцами
            model.value.camera.x = centerX + (model.value.camera.x - centerX) * scaleAmount;
            model.value.camera.y = centerY + (model.value.camera.y - centerY) * scaleAmount;
            model.value.camera.scale *= scaleAmount;

            render();
        }
        e.preventDefault(); // Предотвращаем стандартное поведение
    }, { passive: false });
    window.addEventListener('touchend', (e) => { // Окончание касания
        isDragging = false; // Отключаем перетаскивание
    });
});
</script>

