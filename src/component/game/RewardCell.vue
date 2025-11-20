<!-- src/components/game/RewardCell.vue -->
<script setup lang="ts">
import type { RewardItem } from '@/types'

interface Props {
  item: RewardItem
}

const props = defineProps<Props>()

// Generate gradient colors based on value
const getGradient = (value: number): string => {
  if (value >= 400) return 'from-purple-500 to-pink-500'
  if (value >= 300) return 'from-blue-500 to-purple-500'
  if (value >= 200) return 'from-green-500 to-blue-500'
  return 'from-yellow-500 to-orange-500'
}
</script>

<template>
  <div
    class="flex h-[100px] flex-col items-center justify-center rounded-lg bg-zinc-400 p-4 shadow-lg transition-transform hover:scale-105"
  >
    <!-- Symbol -->
    <div class="mb-2 text-4xl">
      {{ item.symbol }}
    </div>

    <!-- Value -->
    <!-- <div class="text-xl font-bold text-white">
      {{ item.value }}
    </div> -->

    <!-- Label -->
    <!-- <div class="mt-1 text-xs text-white/80">points</div> -->
  </div>
</template>

<style scoped>
/* Additional styles if needed */
</style>
