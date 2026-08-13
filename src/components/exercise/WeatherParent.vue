<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import BaseDashBoardCard from './BaseDashBoardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'

// 과제 3: 공통 카드 slot과 SearchBar/WeatherCard props, emits 분리 단계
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
    <h2>과제 3: 날씨 (Component)</h2>

    <!--도시 검색 입력창 (BaseDashBoardCard 안에 SearchBar를 넣음) -->
    <BaseDashBoardCard>
      <SearchBar :current-query="searchQuery" @update-query="(val) => (searchQuery = val)" />
    </BaseDashBoardCard>

    <!-- 지역별 날씨 현황 -->
    <BaseDashBoardCard>
      <h3>지역별 날씨 현황</h3>

      <!--WeatherCard 호출 (props로 데이터 내리고 emits로 데이터 올림)-->
      <WeatherCard
        v-for="item in filteredWeatherList"
        :key="item.id"
        :city-item="item"
        @select-card="(msg) => (selectedCity = msg)"
        @click-detail="showDetail"
      />

      <!--검색 결과가 없을 때 출력 문구-->
      <p
        v-if="filteredWeatherList.length === 0"
        style="text-align: center; color: #e74c3c; padding: 10px 0"
      >
        검색 결과와 일치하는 도시가 없습니다.
      </p>
    </BaseDashBoardCard>

    <!--하단 상태바-->
    <div class="status-bar">
      <p v-if="selectedCity">{{ selectedCity }}이(가) 선택되었습니다.</p>
      <p v-else>카드를 클릭하거나 검색해 보세요.</p>
    </div>
  </div>
</template>
