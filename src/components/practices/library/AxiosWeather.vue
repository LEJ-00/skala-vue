<script setup>
import { ref } from 'vue'
import axios from 'axios'

const weatherDate = ref(null)
const isLoading = ref(false)

// Axios로 OpenWeather 현재 날씨 응답을 확인하는 통신 실습
const handleFetchWeather = async () => {
  isLoading.value = true

  // 실제 API Key는 Vite 환경변수에서 불러옴
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
  const URL = `https://api.openweathermap.org/data/2.5/weather?lat=35.158582&lon=126.804975&appid=${API_KEY}&units=metric&lang=kr`

  try {
    // GET 요청 결과에서 화면에 사용할 날씨 JSON 저장
    const response = await axios.get(URL)
    console.log('Axios 통신 응답 전체 객체:', response)
    console.log('백엔드가 준 핵심 날씨 데이터(JSON):', response.data)
    weatherDate.value = response.data
  } catch (error) {
    console.error('통신 중 에러가 발생했습니다.:', error)
    alert('데이터를 가져오지 못했습니다. API 키 활성화 여부나 주소를 확인하세요.')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="practice-section">
    <h2>Axios 통신 검증</h2>
    <button @click="handleFetchWeather" :disabled="isLoading">
      {{ isLoading ? '데이터 로딩 중...' : '실시간 날씨 데이터 당겨오기' }}
    </button>
    <div v-if="weatherDate" class="result-card">
      <p>
        위치: <strong>{{ weatherDate.name }}</strong>
      </p>
      <p>
        현재 기온: <strong>{{ weatherDate.main.temp }}°C</strong>
      </p>
      <p>
        날씨 상태: <strong>{{ weatherDate.weather[0].description }}</strong>
      </p>
      <p>
        습도: <strong>{{ weatherDate.main.humidity }}</strong>
      </p>
    </div>
    <div v-else>
      <p>아직 가져온 데이터가 없습니다. 버튼을 눌러 통신을 가동하세요.</p>
    </div>
  </div>
</template>

<style scoped>
.result-card {
  background: #f8fafc;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  line-height: 1.8;
}
.result-card strong {
  color: #0284c7;
}
</style>
