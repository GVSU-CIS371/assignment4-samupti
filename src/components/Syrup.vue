<template>
  <div class="syrup" :style="{ backgroundColor: syrup.color }"></div>
</template>

<script setup lang="ts">
defineProps<{ syrup: SyrupType }>();
import type {SyrupType} from "../stores/beverageStore";
</script>
<style lang="scss" scoped>
.syrup {
  transform: translateY(400%);
  position: relative;
  width: 100%;
  height: 20%;
  animation: pour-tea 2s 1s forwards;
  z-index: 2;
}
</style>
