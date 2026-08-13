<!-- src/components/exercise/UnitToggler.vue -->
<script setup>
import { useConfigStore } from '@/stores/configStore'

// Navigation에서 공통으로 사용할 날씨 단위 Pinia Store
const configStore = useConfigStore()
</script>

<template>
  <div
    style="
      text-align: center;
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    "
  >
    <span
      >날씨단위:
      <strong>{{ configStore.unit === 'celsius' ? '섭씨(°C)' : '화씨(°F)' }}</strong>
    </span>
    <!-- action 호출로 celsius와 fahrenheit 단위 변경 -->
    <button @click="configStore.toggleUnit" class="toggle-btn">단위변경</button>
  </div>
</template>

<style scoped>
.toggle-btn {
  min-width: 68px;
  height: 32px;
  padding: 6px 10px;
  background-color: #4b6584;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  line-height: 1;
  white-space: nowrap;
}
</style>
