<script setup>
import { ref, computed, onMounted, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

import BaseDashBoardCard from '../components/exercise/BaseDashBoardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'
import KoreaMap from '../components/exercise/KoreaMap.vue'
import { useFavoritesStore } from '../stores/favoritesStore'

const router = useRouter()
const favoritesStore = useFavoritesStore()

// 최종 서비스에서 사용하는 주요 도시/추가 즐겨찾기 날씨 상태 (ref)
const weatherList = ref([])
const favoriteWeatherExtras = ref([])
const searchQuery = ref('')
const isLoading = ref(false)
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')

// [과제 요구사항] selectedCityInfo 변경 감시 (watch)
watch(selectedCityInfo, (newInfo) => {
  console.log(`[watch 감지] 상태바 문구가 업데이트되었습니다 -> "${newInfo}"`)
})

// [과제 요구사항] searchQuery 자동 추적 (watchEffect)
watchEffect(() => {
  console.log(
    `[watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}'에 매칭되는 데이터를 필터링합니다.`,
  )
})

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

// 메인 주요 도시 현황에서 실제 날씨를 조회할 영문 도시 ID
const featuredCities = ['Seoul', 'Incheon', 'Suwon', 'Daejeon', 'Daegu', 'Busan', 'Gwangju', 'Jeju']

// Route/API 조회용 영문 ID는 유지하고 카드에 표시할 도시명만 한글로 변환
const cityNameMap = {
  Seoul: '서울',
  Incheon: '인천',
  Goyang: '고양',
  Suwon: '수원',
  Chuncheon: '춘천',
  Gangneung: '강릉',
  Wonju: '원주',
  Cheongju: '청주',
  Daejeon: '대전',
  Sejong: '세종',
  Andong: '안동',
  Daegu: '대구',
  Pohang: '포항',
  Ulsan: '울산',
  Yangsan: '양산',
  Busan: '부산',
  Changwon: '창원',
  Jinju: '진주',
  Jeonju: '전주',
  Gunsan: '군산',
  Gwangju: '광주',
  Mokpo: '목포',
  Yeosu: '여수',
  Jeju: '제주',
  'Suwon-si': '수원',
  'Jeju City': '제주',
  'Goyang-si': '고양',
}

const getKoreanCityName = (cityId, apiName) => {
  return cityNameMap[cityId] || cityNameMap[apiName] || apiName
}

// OpenWeather 상태 번역투 정제 함수
const translateWeatherStatus = (description) => {
  const map = {
    'overcast clouds': '흐림',
    'broken clouds': '구름 많음',
    'scattered clouds': '구름 조금',
    'few clouds': '구름 조금',
    'clear sky': '맑음',
    'light rain': '비',
    'moderate rain': '비',
    'heavy intensity rain': '집중호우',
    snow: '눈',
    mist: '안개',
    haze: '박무',
  }
  return map[description.toLowerCase()] || description
}

// Axios로 OpenWeather 현재 날씨를 병렬 요청하고 카드 데이터로 정리
const fetchFeaturedWeather = async () => {
  isLoading.value = true
  try {
    const requests = featuredCities.map((city) =>
      axios.get(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=kr`),
    )
    const responses = await Promise.all(requests)

    weatherList.value = responses.map((res, index) => {
      return {
        id: featuredCities[index],
        name: getKoreanCityName(featuredCities[index], res.data.name),
        temp: res.data.main.temp,
        status: translateWeatherStatus(res.data.weather[0].description),
      }
    })
  } catch (error) {
    console.error('날씨 API 연동 실패:', error)
  } finally {
    isLoading.value = false
  }
}

// 주요 도시에 없는 지도 즐겨찾기만 추가 요청하기 위한 ID 기록
const requestedFavoriteIds = new Set()

// Route 도시 ID를 기준으로 주요 도시에 없는 즐겨찾기만 Axios로 추가 조회
const fetchMissingFavoriteWeather = async () => {
  const loadedIds = new Set([
    ...featuredCities,
    ...favoriteWeatherExtras.value.map((city) => city.id),
    ...requestedFavoriteIds,
  ])
  const missingIds = [...new Set(favoritesStore.favoriteIds.map(String))].filter(
    (cityId) => !loadedIds.has(cityId),
  )

  if (missingIds.length === 0) return

  missingIds.forEach((cityId) => requestedFavoriteIds.add(cityId))

  // 일부 지역 요청이 실패해도 나머지 즐겨찾기 카드는 계속 표시
  const responses = await Promise.allSettled(
    missingIds.map((cityId) =>
      axios.get(`${BASE_URL}?q=${cityId}&appid=${API_KEY}&units=metric&lang=kr`),
    ),
  )

  responses.forEach((result, index) => {
    const cityId = missingIds[index]
    requestedFavoriteIds.delete(cityId)

    if (result.status === 'fulfilled') {
      favoriteWeatherExtras.value.push({
        id: cityId,
        name: getKoreanCityName(cityId, result.value.data.name),
        temp: result.value.data.main.temp,
        status: translateWeatherStatus(result.value.data.weather[0].description),
      })
    } else {
      console.error(`${cityId} 즐겨찾기 날씨 API 연동 실패:`, result.reason)
    }
  })
}

// 상세 페이지에서 즐겨찾기가 변경되면 누락된 도시 날씨를 자동 조회
watch(
  () => [...favoritesStore.favoriteIds],
  () => fetchMissingFavoriteWeather(),
  { deep: true },
)

// 첫 화면에서 주요 도시를 먼저 받고 저장된 추가 즐겨찾기도 복원
onMounted(async () => {
  await fetchFeaturedWeather()
  await fetchMissingFavoriteWeather()
})

// 한글 검색어가 포함된 주요 도시만 화면에 보여주기 위한 목록 계산 (computed)
const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return weatherList.value
  return weatherList.value.filter((city) => city.name.toLowerCase().includes(query))
})

// 메인/상세가 공유하는 favoritesStore 상태에 맞는 전체 즐겨찾기 카드 계산 (computed)
const favoriteWeatherList = computed(() => {
  return [...weatherList.value, ...favoriteWeatherExtras.value].filter((city) =>
    favoritesStore.isFavorite(city.id),
  )
})

const selectCity = (cityName) => {
  selectedCityInfo.value = `${cityName}이(가) 선택되었습니다.`
}

const handleDetailJump = (cityId) => {
  router.push(`/weather/${cityId}`)
}

const handleRegionSelect = (region) => {
  router.push(`/weather/${region.id}`)
}

const handleSearchSubmit = () => {
  if (searchQuery.value.trim()) {
    router.push(`/weather/${searchQuery.value.trim()}`)
  }
}
</script>

<template>
  <div class="weather-home">
    <div class="home-layout">
      <!-- 왼쪽: 지도 영역 -->
      <div class="map-section">
        <BaseDashBoardCard>
          <h3>🗺️ 전국 기상 지도</h3>
          <p class="map-hint">지역을 클릭하면 상세 날씨를 볼 수 있습니다.</p>
          <KoreaMap @select-region="handleRegionSelect" />
        </BaseDashBoardCard>
      </div>

      <!-- 오른쪽: 검색 및 리스트 영역 -->
      <div class="list-section">
        <BaseDashBoardCard>
          <div class="search-container">
            <SearchBar :current-query="searchQuery" @update-query="(val) => (searchQuery = val)" />
            <button class="search-btn" @click="handleSearchSubmit">검색</button>
          </div>
        </BaseDashBoardCard>

        <!-- 주요 도시와 지도 추가 지역을 합친 즐겨찾기 목록 출력 (v-for / :key) -->
        <BaseDashBoardCard>
          <h3>⭐ 즐겨찾는 도시 ({{ favoritesStore.favoriteCount }})</h3>
          <hr />
          <div v-if="favoriteWeatherList.length === 0" class="no-result">
            즐겨찾기로 등록된 도시가 없습니다. 우측 상단의 별을 눌러 추가해보세요.
          </div>
          <div v-else class="weather-grid">
            <div v-for="item in favoriteWeatherList" :key="'fav-' + item.id" class="card-wrapper">
              <button class="star-btn" @click.stop="favoritesStore.toggleFavorite(item.id)">
                ⭐
              </button>
              <WeatherCard
                :city-item="item"
                @select-card="selectCity"
                @click-detail="handleDetailJump(item.id)"
              />
            </div>
          </div>
        </BaseDashBoardCard>

        <BaseDashBoardCard>
          <h3>📍 주요 도시 현황</h3>
          <hr />
          <div v-if="isLoading" class="loading-box">데이터를 수신 중입니다...</div>
          <!-- computed 검색 결과에 맞는 주요 도시 목록 출력 (v-for / :key) -->
          <div v-else class="weather-grid">
            <div v-for="item in filteredWeatherList" :key="item.id" class="card-wrapper">
              <button
                class="star-btn"
                @click.stop="favoritesStore.toggleFavorite(item.id)"
                :title="favoritesStore.isFavorite(item.id) ? '즐겨찾기 해제' : '즐겨찾기 등록'"
              >
                {{ favoritesStore.isFavorite(item.id) ? '⭐' : '☆' }}
              </button>
              <WeatherCard
                :city-item="item"
                @select-card="selectCity"
                @click-detail="handleDetailJump(item.id)"
              />
            </div>
            <p v-if="filteredWeatherList.length === 0" class="no-result">
              검색 결과와 일치하는 도시가 없습니다.
            </p>
          </div>
        </BaseDashBoardCard>

        <div class="status-bar">
          <p>{{ selectedCityInfo }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.weather-home {
  width: 100%;
  margin: 0 auto;
}

.home-layout {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  flex-wrap: wrap;
}

.map-section {
  flex: 0.95;
  min-width: 350px;
}

.list-section {
  flex: 1.65;
  min-width: 350px;
}

.map-hint {
  font-size: 14px;
  color: #4b6584;
  font-weight: 500;
  margin-bottom: 15px;
}

.search-container {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.search-container > :first-child {
  flex: 1;
  min-width: 0;
}

.search-btn {
  flex: 0 0 84px;
  height: 44px;
  margin-top: 34px;
  padding: 0 18px;
  background-color: #2980b9;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.2s;
}

.search-btn:hover {
  background-color: #1c598a;
}

.loading-box {
  text-align: center;
  padding: 40px;
  color: #1c598a;
  font-weight: 700;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 15px;
}

.card-wrapper {
  position: relative;
  min-width: 0;
}

.star-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  background: transparent;
  border: none;
  font-size: 18px;
  cursor: pointer;
  z-index: 10;
  transition: transform 0.1s;
}

.star-btn:hover {
  transform: scale(1.2);
}

.no-result {
  grid-column: 1 / -1;
  text-align: center;
  padding: 20px;
  color: #c0392b;
  font-weight: 600;
}

.status-bar {
  width: 100%;
  margin-top: 4px;
  padding: 9px 14px;
  box-sizing: border-box;
}

.status-bar p {
  margin: 0;
  text-align: center;
}

h3 {
  color: #2c3e50;
  font-weight: 700;
  margin-bottom: 12px;
}

@media (max-width: 820px) {
  .map-section,
  .list-section {
    flex-basis: 100%;
    min-width: 0;
  }
}

@media (max-width: 520px) {
  .search-container {
    gap: 8px;
  }

  .search-btn {
    flex-basis: 72px;
    padding-inline: 12px;
  }

  .weather-grid {
    grid-template-columns: 1fr;
  }
}
</style>
