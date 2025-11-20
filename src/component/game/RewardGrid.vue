<script setup lang="ts">
import type { RewardItem } from '@/types'
import { computed } from 'vue'
import RewardCell from './RewardCell.vue'

interface Props {
  items: RewardItem[]
}

const props = defineProps<Props>()

// Ensure we have exactly 9 items
const gridItems = computed(() => {
  const items = [...props.items]
  while (items.length < 9) {
    items.push({
      id: `empty-${items.length}`,
      symbol: '?',
      value: 0,
    })
  }
  return items.slice(0, 9)
})
</script>

<template>
  <div class="grid grid-cols-3 gap-3 rounded-lg bg-gray-900 p-4">
    <RewardCell v-for="item in gridItems" :key="item.id" :item="item" />
  </div>
</template>

<style scoped>
/* Additional styles if needed */
</style>
