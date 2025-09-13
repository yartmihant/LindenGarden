<template>
    <div>
    <!-- Always visible controls -->
    <div class="mb-2">
        <div class="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-3">
            <!-- Iteration -->
            <div>
                <div class="flex justify-between items-center mb-2">
                    <label class="text-sm font-medium text-gray-700">Iteration</label>
                    <span class="text-sm text-gray-500">{{model.iteration}}</span>
                </div>
                <input type="range" class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                       min="0" :max="model.iterations_max" step="0.1" v-model="model.iteration" @input="emitUpdate">
            </div>

            <!-- Angle -->
            <div>
                <div class="flex justify-between items-center mb-2">
                    <label class="text-sm font-medium text-gray-700">Angle</label>
                    <span class="text-sm text-gray-500">{{model.stepAngle}}°</span>
                </div>
                <input type="range" class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                       min="0" max="180" step="1" v-model="model.stepAngle" @input="emitUpdate">
            </div>
        </div>
    </div>

    <div class="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden transition-all duration-300 ease-in-out flex flex-col"
         :class="isCollapsed ? 'w-11 h-11' : 'w-80 h-screen'">

        <!-- Header with collapse button -->
        <div class="flex items-center justify-between p-2 border-b border-gray-200 bg-gray-50 flex-shrink-0">
            <h2 v-if="!isCollapsed" class="text-lg font-semibold text-gray-800">L-System</h2>
            <button @click="toggleCollapse"
                    class="p-1 rounded hover:bg-gray-200 transition-colors"
                    :title="isCollapsed ? 'Expand panel' : 'Collapse panel'">
                <svg class="w-5 h-5 text-gray-600 transition-transform duration-300"
                     :class="isCollapsed ? 'rotate-180' : ''"
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 19l-7-7 7-7" />
                </svg>
            </button>
        </div>

        <!-- Main content area -->
        <div class="flex-1 flex flex-col overflow-hidden">
            <!-- Full panel content -->
            <div v-if="!isCollapsed" class="flex-1 overflow-y-auto">
                <!-- L-System selection and name -->
                <div class="p-3 border-b border-gray-200 bg-gray-50 space-y-3">
                    <!-- System Name -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">System Name</label>
                        <input v-model="model.name" @input="emitUpdate"
                               class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                               placeholder="Enter your L-System name">
                    </div>

                    <!-- Preset Selection -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Presets</label>
                        <select :value="chosen" @change="onPresetChange"
                                class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="-1">Choose from presets...</option>
                            <option :key='i' v-for="(f,i) in figureCollection" :value="i">{{f.name}}</option>
                        </select>
                    </div>

                    <!-- Share Button -->
                    <button @click="shareConfig"
                            class="w-full px-3 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-md transition-colors flex items-center justify-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"/>
                        </svg>
                        Share URL
                    </button>

                    <!-- Rotate Camera Button -->
                    <button @click="rotateCamera"
                            class="w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors flex items-center justify-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                        </svg>
                        Rotate 90°
                    </button>
                </div>

                <!-- Main Settings -->
                <div class="p-3 space-y-3">
                    <!-- Axiom -->
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Axiom</label>
                        <input v-model="model.axiom" @input="emitUpdate"
                               class="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    </div>

                    <!-- Growth Rate and Max Iterations -->
                    <div class="grid grid-cols-2 gap-4">
                        <!-- Growth Rate -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Growth Rate</label>
                            <div class="flex items-center gap-2">
                                <input v-model="model.power" @input="emitUpdate"
                                       class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <span class="text-sm text-gray-500 whitespace-nowrap">^</span>
                            </div>
                        </div>

                        <!-- Max Iterations -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Max Iterations</label>
                            <input type="number" v-model="model.iterations_max" @input="emitUpdate"
                                   class="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                   min="1" max="20">
                        </div>
                    </div>

                    <!-- Rules -->
                    <div>
                        <div class="flex justify-between items-center mb-2">
                            <label class="text-sm font-medium text-gray-700">Rules</label>
                            <button @click="addRule"
                                    class="px-2 py-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-sm font-medium rounded transition-colors">
                                + Add
                            </button>
                        </div>
                        <div class="space-y-2 mb-4">
                            <div v-for="key in Object.keys(model.rules)" :key="key"
                                 class="bg-gray-50 border border-gray-200 rounded p-2">
                                <div class="flex items-center justify-between mb-2">
                                    <div class="flex items-center gap-1">
                                        <input v-model="symbolInputs[key]"
                                               @change="onSymbolChange(key, symbolInputs[key])"
                                               @keypress="onSymbolKeypress"
                                               class="w-8 h-8 text-center font-mono border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                               maxlength="1"/>
                                        <button @click="toggleCase(key)"
                                                class="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                :title="isUpperCase(key) ? 'Switch to lowercase' : 'Switch to uppercase'">
                                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
                                            </svg>
                                        </button>
                                    </div>
                                    <button @click="removeRule(key)"
                                            class="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 rounded-full transition-colors">
                                        ×
                                    </button>
                                </div>
                                <textarea v-model="model.rules[key]" @input="emitUpdate"
                                          class="w-full px-2 py-1 border border-gray-300 rounded text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none mb-2"
                                          rows="1" placeholder="Rule"></textarea>
                                                                <!-- Display settings only for uppercase letters (that draw) -->
                                <div v-if="isDrawingSymbol(key)" class="space-y-2">
                                    <div class="flex items-center gap-2">
                                        <label class="text-xs text-gray-600 w-12">Color:</label>
                                        <input type="color" v-model="model.drawOptions[key].color" @input="emitUpdate"
                                               class="w-6 h-6 rounded cursor-pointer border border-gray-300">
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <label class="text-xs text-gray-600 w-12">Width:</label>
                                        <input type="number" v-model="model.drawOptions[key].lineWidth" @input="emitUpdate"
                                               class="w-12 px-1 py-1 border border-gray-300 rounded text-xs text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
                                               min="1" max="10">
                                        <label class="text-xs text-gray-600 w-12">Length:</label>
                                        <input type="number" v-model="model.drawOptions[key].step" @input="emitUpdate"
                                               class="w-12 px-1 py-1 border border-gray-300 rounded text-xs text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
                                               min="0.1" max="5" step="0.1">
                                    </div>
                                </div>
                                <!-- Note for lowercase letters -->
                                <div v-else class="text-xs text-gray-500 italic">
                                    Lowercase letters are not rendered
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Collapsed State -->
        <div v-if="isCollapsed" class="flex-1 flex items-center justify-center">
            <div class="text-gray-400 text-xs transform -rotate-90 whitespace-nowrap">
            </div>
        </div>
    </div>
</div>
</template>

<script setup lang="ts">
import {watch, toRefs, reactive, nextTick, ref} from 'vue';
import type { LSystemModelState } from '@/types';

const props = defineProps<{
    model: LSystemModelState,
    figureCollection: LSystemModelState[],
    chosen: number
}>();
const emit = defineEmits(['update:model', 'update:chosen', 'preset-change', 'share-config', 'rotate-camera']);

const { model, figureCollection } = toRefs(props);
const symbolInputs = reactive<Record<string, string>>({});
const isCollapsed = ref(false);

// Initialize symbolInputs when model changes
watch(model, (newModel) => {
    Object.keys(newModel.rules).forEach(key => {
        symbolInputs[key] = key;
    });
}, { immediate: true });

// Reset preset selection when system name changes
watch(() => model.value.name, (newName, oldName) => {
    if (newName !== oldName && props.chosen >= 0) {
        // If user changed the name and a preset was selected,
        // reset selection to "Choose from presets..."
        emit('update:chosen', -1);
    }
});

function toggleCollapse() {
    isCollapsed.value = !isCollapsed.value;
}

function emitUpdate() {
    emit('update:model', model.value);
}

function onPresetChange(event: Event) {
    const val = (event.target as HTMLSelectElement).value;
    // If "Choose from presets..." option is selected (value="-1"), do nothing
    if (val === "-1") return;

    const numVal = Number(val);
    emit('update:chosen', numVal);
}

function addRule() {
    // Iterate through slots A-Z, checking pairs (A,a), (B,b), etc.
    for (let code = 'A'.charCodeAt(0); code <= 'Z'.charCodeAt(0); code++) {
        const upperLetter = String.fromCharCode(code);
        const lowerLetter = String.fromCharCode(code + 32); // +32 to convert to lowercase

        // If both cases are free, use uppercase letter
        if (!model.value.rules[upperLetter] && !model.value.rules[lowerLetter]) {
            model.value.rules[upperLetter] = '';
            model.value.drawOptions[upperLetter] = {
                color: '#000000',
                lineWidth: 1,
                step: 1
            };
            symbolInputs[upperLetter] = upperLetter;
            emitUpdate();
            return;
        }
    }

    // If all pairs are occupied, don't add anything
    nextTick(() => {
        const inputs = document.querySelectorAll('input[maxlength="1"]');
        if (inputs.length) (inputs[inputs.length-1] as HTMLInputElement).focus();
    });
}

function removeRule(key: string) {
    // Replace all occurrences of the deleted letter with empty string in all rules
    for (const ruleKey in model.value.rules) {
        if (ruleKey !== key) {
            model.value.rules[ruleKey] = model.value.rules[ruleKey].replaceAll(key, '');
        }
    }

    // Also replace in axiom
    model.value.axiom = model.value.axiom.replaceAll(key, '');

    delete model.value.rules[key];
    delete model.value.drawOptions[key];
    delete symbolInputs[key];
    emitUpdate();
}

function onSymbolChange(oldKey: string, newKey: string) {
    newKey = newKey.trim();

    // Check if it's an English letter (uppercase or lowercase)
    if (!newKey || !/^[a-zA-Z]$/.test(newKey)) {
        symbolInputs[oldKey] = oldKey;
        return;
    }

    if (oldKey === newKey || model.value.rules[newKey]) {
        symbolInputs[oldKey] = oldKey;
        return;
    }

    model.value.rules[newKey] = model.value.rules[oldKey];

    // Replace all occurrences of oldKey with newKey in all rules
    for (const ruleKey in model.value.rules) {
        if (ruleKey !== oldKey) { // Don't replace in the rule we just copied
            model.value.rules[ruleKey] = model.value.rules[ruleKey].replaceAll(oldKey, newKey);
        }
    }

    // Also replace in axiom
    model.value.axiom = model.value.axiom.replaceAll(oldKey, newKey);

    // Copy drawOptions only for uppercase letters
    if (/^[A-Z]$/.test(newKey)) {
        model.value.drawOptions[newKey] = model.value.drawOptions[oldKey] || {
            color: '#000000',
            lineWidth: 1,
            step: 1
        };
    } else {
        // For lowercase letters, remove drawOptions if they existed
        delete model.value.drawOptions[newKey];
    }

    symbolInputs[newKey] = newKey;
    removeRule(oldKey);
    emitUpdate();
}

function isDrawingSymbol(key: string): boolean {
    // Check if the symbol is an uppercase English letter (only uppercase letters draw lines)
    return /^[A-Z]$/.test(key);
}

function onSymbolKeypress(event: KeyboardEvent) {
    // Allow English letters (uppercase and lowercase)
    const char = event.key;
    if (!/^[a-zA-Z]$/.test(char)) {
        event.preventDefault();
    }
}

function toggleCase(key: string) {
    const currentChar = symbolInputs[key];
    if (!currentChar || !/^[a-zA-Z]$/.test(currentChar)) return;

    const toggledChar = isUpperCase(key) ? currentChar.toLowerCase() : currentChar.toUpperCase();
    onSymbolChange(key, toggledChar);
}

function isUpperCase(key: string): boolean {
    const char = symbolInputs[key];
    return char === char.toUpperCase() && char !== char.toLowerCase();
}

function shareConfig() {
    emit('share-config');
}

function rotateCamera() {
    emit('rotate-camera');
}
</script>

<style scoped>
.slider::-webkit-slider-thumb {
    appearance: none;
    height: 16px;
    width: 16px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
}

.slider::-moz-range-thumb {
    height: 16px;
    width: 16px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
}
</style>
