<!-- src/views/WeatherAboutView.vue -->
<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

// 서비스 소개 View에서 날씨 대시보드 홈으로 이동
const handleGoHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="about-container">
    <h3>서비스 소개</h3>
    <hr />
    <div class="description-box">
      <p>본 앱은 Vue 3 및 Vue Router 4 기반 제작된 실습용 기상 관측 대시보드 시스템입니다.</p>
      <ul>
        <li>components/exercise/ 폴더 내부의 독립 부품 연동</li>
        <li>클라이언트 사이드 라우팅을 통한 새로고침 없는 화면 전환</li>
        <li>검색 상태와 실시간 날씨 데이터 연동</li>
      </ul>
    </div>
    <button @click="handleGoHome" class="home-btn">대시보드 홈으로 이동</button>
  </div>
</template>

<style scoped>
.about-container {
  padding: 15px;
  color: var(--color-text);
}

.about-container h3 {
  color: var(--color-heading);
  font-weight: 700;
}

.about-container hr {
  border: 0;
  border-top: 1px solid var(--color-border);
  margin: 10px 0 18px;
}

.description-box {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  padding: 18px 20px;
  border-radius: 8px;
  margin-bottom: 16px;
  color: var(--color-text);
}

.description-box p {
  color: var(--color-heading);
  font-weight: 600;
}

.description-box ul {
  margin: 12px 0 0;
  padding-left: 22px;
}

.description-box li {
  margin-top: 6px;
  color: var(--color-text);
}

.home-btn {
  padding: 9px 14px;
  border: 1px solid #2471a3;
  border-radius: 6px;
  background: #2980b9;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.home-btn:hover {
  background: #2471a3;
}
</style>
