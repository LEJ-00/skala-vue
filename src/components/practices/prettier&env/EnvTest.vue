<script setup>
// 환경 변수 로드 테스트용 파일
console.log('--- 환경 변수 관측 테스트 ---')
console.log('현재 로드된 API URL:', import.meta.env.VITE_API_URL)
console.log('현재 빌드 모드:', import.meta.env.MODE)
console.log('---------------------------')
</script>

<template>
  <div class="test-container">
    <h2>환경 변수 로드 테스트</h2>
    <p>브라우저 콘솔(F12)을 확인하세요.</p>
  </div>
</template>
