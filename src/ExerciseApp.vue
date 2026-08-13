<script setup>
import { ref } from 'vue'
import WeatherMockup from './components/exercise/WeatherMockup.vue'
import WeatherComposition from './components/exercise/WeatherComposition.vue'
import WeatherParent from './components/exercise/WeatherParent.vue'
import UnitToggler from './components/exercise/UnitToggler.vue'

// true면 최종 서비스, false면 단원별 과제 결과 출력
const isAppMode = ref(true)
</script>

<template>
  <div class="mode-toggle-wrap">
    <el-switch
      v-model="isAppMode"
      inline-prompt
      active-text="서비스 모드"
      inactive-text="과제 모드"
    />
  </div>

  <!--과제 모드(off)-->
  <div v-if="!isAppMode" class="exercises-wrapper">
    <div class="app-container">
      <h1>과제 1: 날씨 (Mockup)</h1>
      <hr />
      <WeatherMockup />
    </div>

    <div class="app-container">
      <h1>과제 2: 날씨 (Composition)</h1>
      <hr />
      <WeatherComposition />
    </div>

    <div class="app-container">
      <h1>과제 3: 날씨 (Component)</h1>
      <hr />
      <WeatherParent />
    </div>

    <div class="app-container">
      <h1>과제 4: Router 적용</h1>
      <hr />
      <div class="dashboard-wrapper">
        <nav class="navigation-bar">
          <RouterLink to="/" class="nav-item">날씨 대시보드</RouterLink>
          <span class="divider">|</span>
          <RouterLink to="/about" class="nav-item">서비스 소개</RouterLink>
        </nav>
        <main>
          <!-- 현재 Route에 맞는 과제 View 출력 (RouterView) -->
          <RouterView />
        </main>
      </div>
    </div>

    <div class="app-container">
      <h1>과제 5: Store 적용</h1>
      <hr />
      <div class="dashboard-wrapper">
        <nav class="navigation-bar">
          <RouterLink to="/" class="nav-item">날씨 대시보드</RouterLink>
          <span class="divider">|</span>
          <RouterLink to="/about" class="nav-item">서비스 소개</RouterLink>
          <UnitToggler />
        </nav>
        <main>
          <!-- Router 결과에 Pinia 단위 변경 기능을 함께 적용 -->
          <RouterView />
        </main>
      </div>
    </div>
  </div>

  <!--서비스 모드(on)-->
  <div v-else class="real-service-container">
    <header class="service-header">
      <h2>🌤️ SKALA Weather Service</h2>
      <nav class="service-nav">
        <RouterLink to="/" class="nav-item">날씨 대시보드</RouterLink>
        <RouterLink to="/about" class="nav-item">서비스 소개</RouterLink>
        <RouterLink to="/guide" class="nav-item">기상정보 안내</RouterLink>
        <UnitToggler />
      </nav>
    </header>
    <main class="service-main">
      <!-- 서비스 Navigation에서 선택한 최종 View 출력 -->
      <RouterView />
    </main>
  </div>
</template>

<style>
@import '@/assets/exercise.css';

/* 🔘 왼쪽 상단 구석에 딱 붙도록 위치 변경 */
.mode-toggle-wrap {
  position: fixed;
  top: 15px;
  left: 20px; /* right를 지우고 left로 변경 */
  z-index: 9999;
  background: transparent;
  padding: 0;
  box-shadow: none;
}

/* Element Plus 스위치 크기 및 색상 설정 */
.el-switch {
  --el-switch-on-color: #3498db;
  --el-switch-off-color: #95a5a6;
}

/* ✨ 실제 서비스 모드 전용 레이아웃 스타일 */
.real-service-container {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
  padding: 40px 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.service-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  padding: 0 4px 18px;
  border-bottom: 2px solid #eaeaea;
  margin-bottom: 24px;
}

.service-header h2 {
  flex-shrink: 0;
  margin: 0;
}

.service-nav {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

.service-nav .nav-item {
  text-decoration: none;
  font-weight: bold;
  color: #3498db;
}

.service-nav .nav-item.router-link-active {
  color: #2ecc71;
}

@media (max-width: 900px) {
  .service-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .service-nav {
    justify-content: flex-start;
    width: 100%;
  }
}

@media (max-width: 560px) {
  .real-service-container {
    width: min(100% - 24px, 1180px);
    padding-top: 64px;
  }

  .service-nav {
    gap: 12px;
  }
}
</style>
