<!-- src/views/NotFoundView.vue -->
<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

// Catch-all Route에서 날씨 메인으로 돌아가기
const goHome = () => {
  router.push({ name: 'WeatherHome' })
}
</script>

<template>
  <div class="not-found-container" style="text-align: center; padding: 40px">
    <div class="not-found-content">
      <h2>☀️?</h2>
      <h2>페이지를 찾을 수 없습니다.</h2>
      <p>요청하신 주소가 존재하지 않거나,<br />아직 개발되지 않았습니다.</p>
      <button
        @click="goHome"
        class="home-button"
        style="padding: 8px 16px; margin-top: 15px; cursor: pointer"
      >
        날씨 메인으로 이동
      </button>
    </div>
  </div>
</template>
