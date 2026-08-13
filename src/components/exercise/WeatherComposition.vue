<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

// 과제 2: ref/computed/watch/watchEffect를 적용한 Composition 단계
// 날씨 데이터
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])

// 검색어 (양방향 바인딩))
const searchQuery = ref('')

// 선택된 도시 상태바 표기
const selectedCity = ref('')

// [상세보기] 버튼 클릭 시 실행할 함수 (버블링 방지)
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}

// computed를 활용한 실시간 검색 필터링 연산기
const filteredWeatherList = computed(() => {
  // 공백 제거
  const query = searchQuery.value.trim()

  // 검색어가 비어있다면 원본 weatherList를 그대로 출력
  if (!query) {
    return weatherList.value
  }

  // 검색어가 포함된 도시만 필터링해 실시간으로 출력
  return weatherList.value.filter((city) => city.name.includes(query))
})

// 선택된 도시 상태바 변화 감시 로그
watch(selectedCity, (newCity) => {
  console.log(
    `[watch 감지] 상태 바 문구가 업데이트되었습니다. -> "${newCity}이(가) 선택되었습니다."`,
  )
})

// 검색어 자동 감시
watchEffect(() => {
  console.log(
    `[watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}에 매칭되는 API 데이터를 필터링합니다.'`,
  )
})
</script>

<template>
  <div class="weather-container">
    <h2>과제 2: 날씨 (Composition)</h2>

    <!--도시 검색 입력창 (양방향 바인딩 v-model) -->
    <div class="search-box">
      <label>도시 검색</label>
      <input type="text" v-model="searchQuery" placeholder="검색할 도시 이름 입력" />
      <p>검색 중인 도시: {{ searchQuery }}</p>
    </div>

    <!-- 지역별 날씨 현황 -->
    <div class="weather-list-section">
      <h3>지역별 날씨 현황</h3>

      <!-- 배열 렌더링 (v-for 및 :key 바인딩) -->
      <!--카드 클릭 (@click) 시 선택된 도시 기록-->
      <div
        class="weather-card"
        v-for="city in filteredWeatherList"
        :key="city.id"
        @click="selectedCity = city.name"
      >
        <h4>{{ city.name }} ({{ city.status }})</h4>
        <p>현재 기온: {{ city.temp }}</p>

        <!-- 조건부 렌더링 (v-if / v-else) -->
        <div v-if="city.temp >= 25" class="badge hot">더움 (25도 이상)</div>
        <div v-else class="badge cool">선선함 (25도 미만)</div>

        <!-- 상세보기 버튼 (@click.stop을 통한 버블링 방지) -->
        <button @click.stop="showDetail(city.name, city.status)">상세보기</button>
      </div>
    </div>

    <!-- 결과 없음 안내 문구 -->
    <p
      v-if="filteredWeatherList.length === 0"
      style="text-align: center; color: #e74c3c; padding: 10px 0"
    >
      검색 결과와 일치하는 도시가 없습니다.
    </p>

    <!-- 하단 상태바 -->
    <div class="status-bar">
      <p v-if="selectedCity">{{ selectedCity }}이(가) 선택되었습니다.</p>
      <p v-else>카드를 클릭하거나 검색해 보세요.</p>
    </div>
  </div>
</template>
