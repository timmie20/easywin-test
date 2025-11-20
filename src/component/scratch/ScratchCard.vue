<!-- src/components/scratch/ScratchCard.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import type { RewardItem, ScratchResult } from '@/types'
import { ScratchCanvas } from './ScrachCanvas'
import RewardGrid from '../game/RewardGrid.vue'

interface Props {
  items: RewardItem[]
  threshold?: number
  brushRadius?: number
  maskColor?: string
}

interface Emits {
  (e: 'complete', result: ScratchResult): void
  (e: 'progress', percentage: number): void
}

const props = withDefaults(defineProps<Props>(), {
  threshold: 0.65,
  brushRadius: 24,
  maskColor: '#b5b5b5',
})

const emit = defineEmits<Emits>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const isRevealed = ref(false)
let scratchCanvas: ScratchCanvas | null = null

/**
 * Initialize the scratch canvas
 */
const initCanvas = () => {
  if (!canvasRef.value) return

  const handleThresholdReached = () => {
    setTimeout(() => {
      isRevealed.value = true

      const result: ScratchResult = {
        items: props.items,
        timestamp: Date.now(),
        totalValue: props.items.reduce((sum, item) => sum + item.value, 0),
      }

      emit('complete', result)
    }, 100)
  }

  scratchCanvas = new ScratchCanvas(
    canvasRef.value,
    {
      threshold: props.threshold,
      brushRadius: props.brushRadius,
      maskColor: props.maskColor,
    },
    handleThresholdReached,
  )
}

/**
 * Reset the scratch card
 */
const reset = () => {
  isRevealed.value = false
  scratchCanvas?.reset()
}

/**
 * Get current scratch progress
 */
const getProgress = (): number => {
  return scratchCanvas?.getScratchPercentage() || 0
}

onMounted(() => {
  // Wait for next tick to ensure canvas is rendered
  nextTick(() => {
    initCanvas()
  })
})

onUnmounted(() => {
  scratchCanvas?.destroy()
})

// Watch for items change to reinitialize
watch(
  () => props.items,
  () => {
    reset()
  },
  { deep: true },
)

// Expose methods to parent
defineExpose({
  reset,
  getProgress,
})
</script>

<template>
  <div class="relative max-w-[350px]">
    <!-- Reward Grid (base layer) -->
    <RewardGrid :items="items" />

    <!-- Scratch Canvas (overlay) -->
    <canvas
      ref="canvasRef"
      class="absolute top-0 left-0 h-full w-full cursor-pointer rounded-lg transition-opacity duration-400"
      :class="{
        'pointer-events-none opacity-0': isRevealed,
        'opacity-100': !isRevealed,
      }"
      style="touch-action: none"
    />

    <!-- Optional: Scratch instruction (shows before scratching) -->
    <div
      v-if="!isRevealed"
      class="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div class="rounded-lg bg-black/50 px-6 py-3 text-white backdrop-blur-sm">
        <p class="text-sm font-medium">👆 Scratch to reveal</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Ensure canvas doesn't interfere with accessibility */
canvas {
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
}
</style>
