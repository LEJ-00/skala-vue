import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  // state: localStorage에 저장된 도시 ID 목록 복원
  const favoriteIds = ref(JSON.parse(localStorage.getItem('weather_favorites')) || [])

  // getter: 현재 등록된 즐겨찾기 개수 계산
  const favoriteCount = computed(() => favoriteIds.value.length)

  // 화면에서 도시의 즐겨찾기 등록 여부를 확인하는 getter 역할
  const isFavorite = (cityId) => favoriteIds.value.includes(cityId)

  // action: 같은 도시 ID가 중복되지 않도록 추가/해제
  const toggleFavorite = (cityId) => {
    const index = favoriteIds.value.indexOf(cityId)
    if (index === -1) {
      favoriteIds.value.push(cityId)
    } else {
      favoriteIds.value.splice(index, 1)
    }
  }

  // 즐겨찾기 변경 시 새로고침 후에도 유지되도록 localStorage 저장
  watch(
    favoriteIds,
    (newFavoriteIds) => {
      localStorage.setItem('weather_favorites', JSON.stringify(newFavoriteIds))
    },
    { deep: true },
  )

  return { favoriteIds, favoriteCount, isFavorite, toggleFavorite }
})
