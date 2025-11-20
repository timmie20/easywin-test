<script setup lang="ts">
import { CircleUserRound } from 'lucide-vue-next'

const navItems = [
  'Virtual',
  'Casino',
  'Copy Bets',
  'Scratch & Win',
  'Lotto',
  'Live Scores',
  'Home',
  'More',
]
</script>

<template>
  <nav class="w-full">
    <div class="bg-primary flex h-11 items-center justify-between px-4 shadow-md">
      <img src="/assets/EasyWin-logo.png" class="w-[100px]" />
      <div class="flex items-center gap-4">
        <div class="h-fit border border-white px-4 py-1 text-xs">
          <span>#126,000</span>
        </div>
        <CircleUserRound />
      </div>
    </div>
    <div class="bg-primary/90 px-4">
      <ul class="flex h-9 w-full items-center justify-between">
        <li
          v-for="item in navItems"
          :key="item"
          class="cursor-pointer text-sm font-medium text-white"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </nav>
</template>
