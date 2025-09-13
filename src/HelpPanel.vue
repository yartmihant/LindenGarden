<template>
    <div class="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden transition-all duration-300 ease-in-out flex flex-col"
         :class="isCollapsed ? 'w-12 h-12' : 'w-80 h-screen'">

        <!-- Header with question mark button -->
        <div class="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50 flex-shrink-0">
            <h2 v-if="!isCollapsed" class="text-lg font-semibold text-gray-800">Help</h2>
            <button @click="toggleCollapse"
                    class="p-1 rounded hover:bg-gray-200 transition-colors"
                    :title="isCollapsed ? 'Open help' : 'Close help'">
                <svg v-if="isCollapsed" class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <svg v-else class="w-5 h-5 text-gray-600 transition-transform duration-300 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        <!-- Iteration slider for collapsed state -->
        <div v-if="isCollapsed" class="p-3">
            <div class="text-center">
                <svg class="w-6 h-6 text-gray-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
            </div>
        </div>

        <!-- Full help content -->
        <div v-if="!isCollapsed" class="flex-1 overflow-y-auto mb-4">
            <!-- Introduction -->
            <div class="p-4 border-b border-gray-200">
                <h3 class="text-md font-semibold text-gray-800 mb-2">Welcome to L-System Generator!</h3>
                <p class="text-sm text-gray-600">
                    This tool allows you to create and explore beautiful fractal patterns using L-Systems.
                    L-Systems are formal grammars that can generate complex structures from simple rules.
                </p>
            </div>

            <!-- Basic Controls -->
            <div class="p-4 border-b border-gray-200">
                <h4 class="text-sm font-semibold text-gray-800 mb-3">Basic Controls</h4>

                <div class="space-y-3">
                    <div>
                        <h5 class="text-xs font-medium text-gray-700 mb-1">Canvas Navigation</h5>
                        <ul class="text-xs text-gray-600 space-y-1">
                            <li>• <strong>Drag</strong> - Move the view</li>
                            <li>• <strong>Mouse wheel</strong> - Zoom in/out</li>
                            <li>• <strong>Touch drag</strong> - Move on mobile</li>
                            <li>• <strong>Pinch</strong> - Zoom on mobile</li>
                        </ul>
                    </div>

                    <div>
                        <h5 class="text-xs font-medium text-gray-700 mb-1">System Parameters</h5>
                        <ul class="text-xs text-gray-600 space-y-1">
                            <li>• <strong>Iteration</strong> - Number of growth steps</li>
                            <li>• <strong>Angle</strong> - Turn angle in degrees</li>
                            <li>• <strong>Axiom</strong> - Starting string</li>
                            <li>• <strong>Rules</strong> - Replacement rules</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Advanced Features -->
            <div class="p-4 border-b border-gray-200">
                <h4 class="text-sm font-semibold text-gray-800 mb-3">Advanced Features</h4>

                <div class="space-y-3">
                    <div>
                        <h5 class="text-xs font-medium text-gray-700 mb-1">Drawing Options</h5>
                        <ul class="text-xs text-gray-600 space-y-1">
                            <li>• <strong>Color</strong> - Line color for uppercase letters</li>
                            <li>• <strong>Width</strong> - Line thickness</li>
                            <li>• <strong>Length</strong> - Step size multiplier</li>
                        </ul>
                    </div>

                    <div>
                        <h5 class="text-xs font-medium text-gray-700 mb-1">Growth Parameters</h5>
                        <ul class="text-xs text-gray-600 space-y-1">
                            <li>• <strong>Growth Rate</strong> - Zoom out camera proportionally exponential growth factor</li>
                            <li>• <strong>Max Iterations</strong> - Prevent infinite growth</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- L-System Basics -->
            <div class="p-4 border-b border-gray-200">
                <h4 class="text-sm font-semibold text-gray-800 mb-3">L-System Basics</h4>

                <div class="space-y-2">
                    <div class="text-xs text-gray-600">
                        <strong>Uppercase letters (A-Z)</strong> - Draw lines and move forward
                    </div>
                    <div class="text-xs text-gray-600">
                        <strong>Lowercase letters (a-z)</strong> - Draw nothing
                    </div>
                    <div class="text-xs text-gray-600">
                        <strong>+</strong> - Turn right by specified angle
                    </div>
                    <div class="text-xs text-gray-600">
                        <strong>-</strong> - Turn left by specified angle
                    </div>
                    <div class="text-xs text-gray-600">
                        <strong>[</strong> - Save current position and angle
                    </div>
                    <div class="text-xs text-gray-600">
                        <strong>]</strong> - Restore saved position and angle
                    </div>
                </div>
            </div>

            <!-- Presets and Sharing -->
            <div class="p-4 border-b border-gray-200">
                <h4 class="text-sm font-semibold text-gray-800 mb-3">Presets & Sharing</h4>

                <div class="space-y-2">
                    <div class="text-xs text-gray-600">
                        Choose from built-in presets or create your own system
                    </div>
                    <div class="text-xs text-gray-600">
                        <strong>Share URL</strong> - Generate a link to share your creation
                    </div>
                    <div class="text-xs text-gray-600">
                        <strong>System Name</strong> - Give your creation a meaningful name
                    </div>
                </div>
            </div>

            <!-- Tips -->
            <div class="p-4">
                <h4 class="text-sm font-semibold text-gray-800 mb-3">Tips</h4>

                <div class="space-y-2">
                    <div class="text-xs text-gray-600">
                        • Start with simple rules and gradually increase complexity
                    </div>
                    <div class="text-xs text-gray-600">
                        • Use brackets [] for branching structures
                    </div>
                    <div class="text-xs text-gray-600">
                        • Lowercase letters are useful for positioning without drawing
                    </div>
                    <div class="text-xs text-gray-600">
                        • Experiment with different angles and growth rates
                    </div>
                    <div class="text-xs text-gray-600">
                        • Share interesting patterns you've discovered!
                    </div>
                </div>
            </div>
        </div>

        <!-- Collapsed state -->
        <div v-else class="flex-1 flex items-center justify-center">
            <div class="text-gray-400 text-xs transform rotate-90 whitespace-nowrap">
                Help
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const isCollapsed = ref(true);

function toggleCollapse() {
    isCollapsed.value = !isCollapsed.value;
}
</script>

<style scoped>
.rotate-180 {
    transform: rotate(180deg);
}
</style>
