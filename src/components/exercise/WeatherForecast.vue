<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

// configStore를 사용해 5일 예보도 메인/상세와 함께 ℃/℉ 변경
const configStore = useConfigStore()

// 상세 View에서 OpenWeather /forecast 응답을 전달받는 props
const props = defineProps({
  forecastList: {
    type: Array,
    required: true,
  },
})

// 3시간 간격 예보를 날짜별로 묶어 화면에 보여줄 5일 목록 계산 (computed)
const dailyForecast = computed(() => {
  const groups = {}

  props.forecastList.forEach((item) => {
    const date = item.dt_txt.split(' ')[0]
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(item)
  })

  // 각 날짜별로 평균 기온이나 대표 날씨 추출 (여기선 정오 데이터나 첫 번째 데이터 사용)
  return Object.keys(groups)
    .slice(0, 5)
    .map((date) => {
      const dayData = groups[date]
      // 12:00:00 에 가까운 데이터를 찾거나 첫 번째 데이터 사용
      const noonData = dayData.find((d) => d.dt_txt.includes('12:00:00')) || dayData[0]

      return {
        date,
        temp:
          configStore.unit === 'fahrenheit'
            ? Math.round((noonData.main.temp * 9) / 5 + 32)
            : Math.round(noonData.main.temp),
        status: noonData.weather[0].description,
        icon: `https://openweathermap.org/img/wn/${noonData.weather[0].icon}.png`,
        pop: Math.round(noonData.pop * 100), // 강수확률
      }
    })
})

const getDayName = (dateStr) => {
  const days = ['일', '월', '화', '수', '목', '금', '토']
  const date = new Date(dateStr)
  return days[date.getDay()]
}
</script>

<template>
  <div class="forecast-container">
    <h3>📅 5일 예보</h3>
    <div class="forecast-grid">
      <div v-for="day in dailyForecast" :key="day.date" class="forecast-item">
        <div class="day-name">{{ getDayName(day.date) }}</div>
        <div class="date-text">{{ day.date.slice(5) }}</div>
        <img :src="day.icon" :alt="day.status" class="forecast-icon" />
        <div class="forecast-temp">{{ day.temp }}{{ configStore.unitSymbol }}</div>
        <div class="forecast-pop">💧 {{ day.pop }}%</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.forecast-container {
  margin-top: 24px;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.forecast-grid {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.forecast-item {
  flex: 1;
  min-width: 80px;
  text-align: center;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: transform 0.2s;
}

@media (max-width: 520px) {
  .forecast-container {
    padding: 16px;
  }

  .forecast-item {
    min-width: 92px;
  }
}

.forecast-item:hover {
  transform: translateY(-5px);
  background: #edf2f7;
}

.day-name {
  font-weight: 800;
  color: #2c3e50;
  font-size: 15px;
  margin-bottom: 2px;
}

.date-text {
  font-size: 12px;
  color: #4b6584; /* 더 선명한 색상으로 변경 */
  font-weight: 600;
}

.forecast-icon {
  width: 50px;
  height: 50px;
  margin: 5px 0;
}

.forecast-temp {
  font-size: 20px;
  font-weight: 800;
  color: #d35400; /* 더 진한 색상으로 대비 증가 */
}

.forecast-pop {
  font-size: 13px;
  color: #2980b9; /* 더 선명한 파란색 */
  font-weight: 700;
  margin-top: 6px;
}
</style>
