<script setup lang="ts">
import { games } from '@/data'
</script>

<template>
  <div class="grid w-full grid-cols-2 gap-5 px-2 text-xs">
    <div v-for="game in games" :key="game.id" class="mt-14 flex flex-col items-center gap-3">
      <img :src="game.imgUrl" alt="game image preview" />
      <p>{{ game.label }}</p>
      <RouterLink
        :to="{ name: 'Game', params: { gameId: game.id } }"
        class="bg-primary flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm py-2 font-semibold"
      >
        <img src="/assets/coin.png" alt="coin" />
        <span>{{ game.coin }}</span>
      </RouterLink>
    </div>
  </div>
</template>
