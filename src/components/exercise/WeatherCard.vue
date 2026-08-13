<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

// 부모에게서 도시 객체를 전달받는 props
const props = defineProps({
  cityItem: { type: Object, required: true },
})

// 카드 선택과 상세보기 클릭 결과를 부모에게 전달하는 emits
const emit = defineEmits(['select-card', 'click-detail'])

const configStore = useConfigStore()

// configStore의 단위 상태에 맞춰 메인 카드 기온 계산
const displayTemp = computed(() => {
  const rawTemp = props.cityItem.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
})

// 긴 상태 문구는 유지하고 메인 카드에는 한글/영문 상태에 맞는 아이콘만 표시
const weatherIcon = computed(() => {
  const status = String(props.cityItem.status || '').toLowerCase()

  if (status.includes('snow') || status.includes('눈')) return '🌨️'
  if (status.includes('rain') || status.includes('비') || status.includes('호우')) return '🌧️'
  if (
    status.includes('mist') ||
    status.includes('haze') ||
    status.includes('fog') ||
    status.includes('안개') ||
    status.includes('박무')
  )
    return '🌫️'
  if (status.includes('few clouds') || status.includes('구름 조금')) return '🌤️'
  if (
    status.includes('cloud') ||
    status.includes('구름') ||
    status.includes('흐림') ||
    status.includes('튼구름') ||
    status.includes('온흐림')
  )
    return '☁️'
  if (status.includes('clear') || status.includes('맑음')) return '☀️'

  return '🌤️'
})
</script>

<template>
  <!-- 카드 클릭은 상태바 변경, 상세보기는 @click.stop으로 버블링 방지 -->
  <div class="weather-card" @click="emit('select-card', cityItem.name)">
    <h4>
      {{ cityItem.name }} <span class="weather-icon">{{ weatherIcon }}</span>
    </h4>
    <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>

    <!-- 25도를 기준으로 더움/선선함 조건부 렌더링 (v-if / v-else) -->
    <span v-if="cityItem.temp >= 25" class="badge hot">더움</span>
    <span v-else class="badge cool">선선함</span>

    <!-- 돋보기는 click-detail emit만 전달하고 @click.stop으로 카드 선택과 분리 -->
    <button
      class="btn-detail"
      title="상세보기"
      aria-label="상세보기"
      @click.stop="emit('click-detail', cityItem.name, cityItem.status)"
    >
      🔍
    </button>
  </div>
</template>

<style scoped>
.weather-card {
  background: #fff;
  border: 1px solid #bdc3c7;
  min-height: 142px;
  height: 100%;
  padding: 16px 82px 16px 16px;
  margin-bottom: 0;
  box-sizing: border-box;
  border-radius: 10px;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease-in-out;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.weather-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  border-color: #3498db;
}

h4 {
  margin: 0 0 8px 0;
  min-height: 40px;
  color: #2c3e50;
  font-weight: 700;
  font-size: 16px;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.weather-icon {
  display: inline-block;
  margin-left: 4px;
  font-size: 18px;
}

p {
  margin: 0 0 12px 0;
  color: #34495e;
  font-weight: 600;
  font-size: 14px;
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  font-size: 11px;
  border-radius: 20px;
  color: #fff;
  font-weight: 700;
  text-transform: uppercase;
}

.hot {
  background-color: #d35400; /* 더 진한 주황색으로 변경 */
}
.cool {
  background-color: #2980b9; /* 더 진한 파란색으로 변경 */
}

.btn-detail {
  position: absolute;
  top: 8px;
  right: 44px;
  width: 30px;
  height: 30px;
  padding: 0;
  background-color: #f1f2f6;
  border: 1px solid #dfe4ea;
  border-radius: 4px;
  color: #2c3e50;
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-detail:hover {
  background-color: #dfe4ea;
  border-color: #ced4da;
  transform: scale(1.05);
}
</style>
