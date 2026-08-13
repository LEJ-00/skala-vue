<script setup>
import { useCounterStore } from '@/stores/counter.js'

// Pinia Store의 state/getter/action을 화면에서 직접 사용
const counterStore = useCounterStore()
</script>

<template>
  <div class="practice-section">
    <h2>Counter Store 활용 실습</h2>
    <p>
      원본 카운트 데이터(state): <strong>{{ counterStore.count }}</strong>
    </p>
    <p>
      2배 연산 데이터(getters): <span>{{ counterStore.doubleCount }}</span>
    </p>
    <button @click="counterStore.increment">숫자 1 증가 (actions)</button>
  </div>
</template>
