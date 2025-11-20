<!-- Example: src/App.vue or src/views/ScratchGame.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import type { RewardItem, ScratchResult } from '@/types'
import ScratchCard from '@/component/scratch/ScratchCard.vue'

const scratchCardRef = ref<InstanceType<typeof ScratchCard> | null>(null)
const result = ref<ScratchResult | null>(null)
const showSuccess = ref(false)

// Generate random rewards
const generateRewards = (): RewardItem[] => {
  const symbols = ['🎁', '⭐', '⚽️', '🏆', '⚡', '🎯', '🔥', '💰', '🎖️']

  return Array.from({ length: 9 }, (_, i) => ({
    id: `reward-${i}`,
    symbol: symbols[i] ?? '',
    value: Math.floor(Math.random() * 500) + 100,
  }))
}

const rewards = ref<RewardItem[]>(generateRewards())

// Handle scratch complete
const handleComplete = (res: ScratchResult) => {
  result.value = res
  showSuccess.value = true

  console.log('Scratch complete!', res)
  console.log('Total points:', res.totalValue)
}

const handleProgress = (percentage: number) => {
  console.log('Scratch progress:', Math.round(percentage * 100) + '%')
}

// Reset game
const resetGame = () => {
  rewards.value = generateRewards()
  result.value = null
  showSuccess.value = false
  scratchCardRef.value?.reset()
}
</script>

<template>
  <div class="bg-linear -to-br min-h-screen from-gray-900 via-purple-900 to-gray-900 p-8">
    <div class="mx-auto max-w-2xl">
      <!-- Header -->
      <div class="mb-8 text-center">
        <h1 class="mb-3 text-5xl font-bold text-white">🎰 Scratch to Win!</h1>
        <p class="text-lg text-gray-300">Scratch the surface to reveal your prizes</p>
      </div>

      <!-- Scratch Card -->
      <div
        class="mx-auto mb-6 grid h-[700px] max-w-[600px] shrink-0 items-baseline-last rounded-xl bg-gray-800 p-6 shadow-2xl"
        :style="{
          backgroundImage: 'url(/assets/background-image.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }"
      >
        <ScratchCard
          ref="scratchCardRef"
          :items="rewards"
          :threshold="0.65"
          @complete="handleComplete"
          @progress="handleProgress"
        />
      </div>

      <!-- Success Message -->
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-4"
      >
        <div
          v-if="showSuccess && result"
          class="rounded-xl bg-linear-to-r from-green-500 to-emerald-500 p-6 text-center text-white shadow-2xl"
        >
          <div class="mb-4 text-6xl">🎉</div>
          <h2 class="mb-2 text-3xl font-bold">Congratulations!</h2>
          <p class="mb-4 text-xl">
            You won <span class="font-bold">{{ result.totalValue }}</span> points!
          </p>
          <button
            @click="resetGame"
            class="transform rounded-lg bg-white px-8 py-3 text-lg font-bold text-green-600 shadow-lg transition-colors hover:scale-105 hover:bg-gray-100 hover:shadow-xl"
          >
            🎲 Play Again
          </button>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped></style>
