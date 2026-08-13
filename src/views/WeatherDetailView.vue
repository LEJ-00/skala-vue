<!-- src/views/WeatherDetailView.vue -->
<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'
import { useFavoritesStore } from '@/stores/favoritesStore'
import axios from 'axios'
import WeatherForecast from '../components/exercise/WeatherForecast.vue'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()
const favoritesStore = useFavoritesStore()

// Dynamic Route의 도시 ID를 메인 화면과 같은 즐겨찾기 기준으로 사용
const favoriteCityId = computed(() => String(route.params.cityId))
const isCurrentCityFavorite = computed(() => favoritesStore.isFavorite(favoriteCityId.value))

// 현재 날씨, 5일 예보, 외부 대기질 API 결과 상태
const cityData = ref(null)
const forecastData = ref([])
const airQuality = ref(null)
const airQualityError = ref(false)
const isLoading = ref(false)

// OpenWeather API Key는 Vite 환경변수에서 불러옴
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

const cityMapping = {
  city_01: 'Seoul',
  city_02: 'Suwon',
  city_03: 'Busan',
  city_04: 'Ulsan',
  city_05: 'Yangsan',
}

// route.params.cityId에 맞는 현재 날씨와 5일 예보 요청
const fetchWeatherDetails = async () => {
  const id = route.params.cityId
  const targetCity = cityMapping[id] || id // 매핑이 없으면 그대로 사용 (검색어 등)

  isLoading.value = true
  try {
    // 실시간 날씨와 5일 예보 병렬 요청
    const [currentRes, forecastRes] = await Promise.all([
      axios.get(`${BASE_URL}/weather?q=${targetCity}&appid=${API_KEY}&units=metric&lang=kr`),
      axios.get(`${BASE_URL}/forecast?q=${targetCity}&appid=${API_KEY}&units=metric&lang=kr`),
    ])

    // OpenWeather 응답에서 상세 화면에 필요한 값만 정리
    const raw = currentRes.data
    cityData.value = {
      name: raw.name,
      temp: raw.main.temp,
      status: raw.weather[0].description,
      icon: `https://openweathermap.org/img/wn/${raw.weather[0].icon}@2x.png`,
      humidity: raw.main.humidity,
      windSpeed: raw.wind.speed,
      windDeg: raw.wind.deg,
      clouds: raw.clouds.all,
      rain: raw.rain ? raw.rain['1h'] || raw.rain['3h'] : 0,
      snow: raw.snow ? raw.snow['1h'] || raw.snow['3h'] : 0,
      pop: forecastRes.data.list[0].pop * 100, // 첫 번째 예보의 강수확률 활용
    }

    forecastData.value = forecastRes.data.list

    // 기타 외부 API인 Open-Meteo에서 PM2.5 / PM10 / AQI 추가 조회
    try {
      const airResponse = await axios.get('https://air-quality-api.open-meteo.com/v1/air-quality', {
        params: {
          latitude: raw.coord.lat,
          longitude: raw.coord.lon,
          current: 'pm10,pm2_5,european_aqi',
          timezone: 'auto',
        },
      })
      airQuality.value = airResponse.data.current
    } catch (airError) {
      airQualityError.value = true
      console.error('대기질 데이터 로딩 실패:', airError)
    }
  } catch (error) {
    console.error('날씨 데이터 로딩 실패:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchWeatherDetails()
})

const displayTemp = computed(() => {
  if (!cityData.value) return 0
  const rawTemp = cityData.value.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return Math.round(rawTemp)
})

// API 풍향 각도를 화면에 표시할 8방위 한글로 변환
const getWindDirection = (deg) => {
  const directions = ['북', '북동', '동', '남동', '남', '남서', '서', '북서']
  return directions[Math.round(deg / 45) % 8]
}
</script>

<template>
  <div class="weather-detail-container">
    <div v-if="isLoading" class="loading-state">
      🛰️ 기상 위성으로부터 상세 데이터를 수신 중입니다...
    </div>

    <template v-else>
      <div v-if="cityData" class="detail-layout">
        <!-- 1. 주요 현황 섹션 -->
        <div class="main-info-card">
          <div class="city-header">
            <div class="city-title">
              <h2>📍 {{ cityData.name }}</h2>
              <!-- 상세 Route의 도시도 favoritesStore로 추가/해제 -->
              <button
                class="favorite-btn"
                :title="isCurrentCityFavorite ? '즐겨찾기 해제' : '즐겨찾기 등록'"
                :aria-label="isCurrentCityFavorite ? '즐겨찾기 해제' : '즐겨찾기 등록'"
                @click="favoritesStore.toggleFavorite(favoriteCityId)"
              >
                {{ isCurrentCityFavorite ? '⭐' : '☆' }}
              </button>
            </div>
            <button class="back-btn" @click="router.push('/')">← 돌아가기</button>
          </div>

          <div class="current-weather-content">
            <div class="temp-section">
              <img :src="cityData.icon" :alt="cityData.status" class="main-icon" />
              <div class="temp-value">
                {{ displayTemp }}<span class="unit">{{ configStore.unitSymbol }}</span>
              </div>
            </div>
            <div class="status-text">{{ cityData.status }}</div>
          </div>

          <!-- OpenWeather 응답에서 받은 상세 기상정보 표시 -->
          <div class="detail-grid current-detail-grid">
            <div class="detail-item">
              <span class="label">☁️ 구름양</span>
              <span class="value">{{ cityData.clouds }}%</span>
            </div>
            <div class="detail-item">
              <span class="label">💧 습도</span>
              <span class="value">{{ cityData.humidity }}%</span>
            </div>
            <div class="detail-item">
              <span class="label">💨 풍속/풍향</span>
              <span class="value"
                >{{ cityData.windSpeed }}m/s ({{ getWindDirection(cityData.windDeg) }}풍)</span
              >
            </div>
            <div class="detail-item">
              <span class="label">☔ 강수확률</span>
              <span class="value">{{ Math.round(cityData.pop) }}%</span>
            </div>
            <div class="detail-item">
              <span class="label">🌧️ 강수량(1h)</span>
              <span class="value">{{ cityData.rain || cityData.snow || 0 }}mm</span>
            </div>
          </div>
        </div>

        <!-- 날씨 API 실패와 분리하여 표시하는 Open-Meteo 대기질 정보 -->
        <div class="air-quality-card">
          <h3>🌫️ 현재 대기질</h3>
          <div v-if="airQuality" class="detail-grid">
            <div class="detail-item">
              <span class="label">PM2.5</span>
              <span class="value">{{ airQuality.pm2_5 }}㎍/㎥</span>
            </div>
            <div class="detail-item">
              <span class="label">PM10</span>
              <span class="value">{{ airQuality.pm10 }}㎍/㎥</span>
            </div>
            <div class="detail-item">
              <span class="label">AQI</span>
              <span class="value">{{ airQuality.european_aqi }}</span>
            </div>
          </div>
          <p v-else-if="airQualityError">대기질 정보를 불러오지 못했습니다.</p>
          <p v-else>대기질 정보를 불러오는 중입니다.</p>
        </div>

        <!-- 2. 예보 섹션 -->
        <WeatherForecast :forecast-list="forecastData" />
      </div>

      <div v-else class="error-state">
        <p>죄송합니다. 해당 지역의 날씨 정보를 불러올 수 없습니다.</p>
        <button class="back-btn" @click="router.push('/')">메인으로 돌아가기</button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.weather-detail-container {
  padding: 0;
  max-width: 900px;
  margin: 0 auto;
}

.loading-state {
  text-align: center;
  padding: 100px 0;
  font-size: 18px;
  color: #3498db;
  font-weight: bold;
}

.main-info-card {
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.air-quality-card {
  margin-top: 24px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.city-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.city-header h2 {
  margin: 0;
  color: #2c3e50;
}

.city-title {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.favorite-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid #dfe4ea;
  border-radius: 6px;
  background: #f8f9fa;
  font-size: 18px;
  cursor: pointer;
}

.favorite-btn:hover {
  border-color: #3498db;
  background: #edf2f7;
}

.back-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.back-btn:hover {
  background: #f8f9fa;
  border-color: #3498db;
  color: #3498db;
}

.current-weather-content {
  text-align: center;
  margin-bottom: 32px;
}

.temp-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.main-icon {
  width: 100px;
  height: 100px;
}

.temp-value {
  font-size: 64px;
  font-weight: 800;
  color: #2c3e50;
}

.temp-value .unit {
  font-size: 32px;
  color: #7f8c8d;
  font-weight: 400;
}

.status-text {
  font-size: 24px;
  color: #34495e;
  margin-top: -10px;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  border-top: 1px solid #eee;
  padding-top: 24px;
}

/* 상세 기상정보를 데스크톱에서 3개 + 2개로 균형 있게 배치 */
.current-detail-grid {
  grid-template-columns: repeat(6, minmax(0, 1fr));
}

.current-detail-grid .detail-item {
  grid-column: span 2;
}

.current-detail-grid .detail-item:nth-child(n + 4) {
  grid-column: span 3;
}

.detail-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.detail-item .label {
  font-size: 14px;
  color: #95a5a6;
}

.detail-item .value {
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
  text-align: center;
  overflow-wrap: anywhere;
}

.error-state {
  text-align: center;
  padding: 100px 0;
}

@media (max-width: 640px) {
  .weather-detail-container {
    padding: 0;
  }

  .main-info-card {
    padding: 20px;
  }

  .city-header {
    align-items: flex-start;
    gap: 12px;
  }

  .back-btn {
    flex-shrink: 0;
    white-space: nowrap;
  }

  .temp-section {
    gap: 10px;
  }

  .main-icon {
    width: 80px;
    height: 80px;
  }

  .temp-value {
    font-size: 48px;
  }

  .temp-value .unit {
    font-size: 24px;
  }

  .current-detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .current-detail-grid .detail-item,
  .current-detail-grid .detail-item:nth-child(n + 4) {
    grid-column: span 1;
  }
}

@media (max-width: 420px) {
  .current-detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
