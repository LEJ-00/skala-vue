<script setup>
import { ref } from 'vue'

let normalCount = 0

const vueCount = ref(0)
</script>

<template>
  <div class="practice-section">
    <h2>Hello Skala-Vue</h2>
    <h3>일반 변수 클릭: {{ normalCount }}</h3>
    <button @click="normalCount++">일반 변수 증가</button> // 증가 버튼을 누르면 메모리는 증가하지만
    화면에는 반영되지 않음.
    <br />
    <h3>Vue 반응성 변수 클릭: {{ vueCount }}</h3>
    <button @click="vueCount++">Vue 변수 증가</button> // 증가 버튼을 누르면 메모리도 증가하고
    화면에도 즉각 반영됨. -> 일반 변수도 화면에 같이 반영
  </div>
</template>
