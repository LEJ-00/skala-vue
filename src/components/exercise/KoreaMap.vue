<script setup>
// 지도에서 선택한 지역 객체를 부모 View로 전달
const emit = defineEmits(['select-region'])

// 지도에 표시할 주요 지역 데이터
// region.id는 상세 페이지 Route와 실제 날씨 API 조회에 사용
const regions = [
  { id: 'Seoul', name: '서울', x: 85, y: 100 },
  { id: 'Incheon', name: '인천', x: 55, y: 105 },
  { id: 'Goyang', name: '고양', x: 65, y: 75 },
  { id: 'Suwon', name: '수원', x: 90, y: 130 },
  { id: 'Chuncheon', name: '춘천', x: 140, y: 80 },
  { id: 'Gangneung', name: '강릉', x: 190, y: 90 },
  { id: 'Wonju', name: '원주', x: 155, y: 140 },
  { id: 'Cheongju', name: '청주', x: 110, y: 180 },
  { id: 'Daejeon', name: '대전', x: 100, y: 220 },
  { id: 'Sejong', name: '세종', x: 80, y: 200 },
  { id: 'Andong', name: '안동', x: 180, y: 210 },
  { id: 'Daegu', name: '대구', x: 190, y: 270 },
  { id: 'Pohang', name: '포항', x: 235, y: 250 },
  { id: 'Ulsan', name: '울산', x: 240, y: 300 },
  { id: 'Yangsan', name: '양산', x: 205, y: 315 },
  { id: 'Busan', name: '부산', x: 220, y: 340 },
  { id: 'Changwon', name: '창원', x: 180, y: 330 },
  { id: 'Jinju', name: '진주', x: 145, y: 315 },
  { id: 'Jeonju', name: '전주', x: 85, y: 280 },
  { id: 'Gunsan', name: '군산', x: 45, y: 250 },
  { id: 'Gwangju', name: '광주', x: 70, y: 340 },
  { id: 'Mokpo', name: '목포', x: 40, y: 370 },
  { id: 'Yeosu', name: '여수', x: 120, y: 370 },
  { id: 'Jeju', name: '제주', x: 70, y: 460 },
]

const handleRegionClick = (region) => {
  emit('select-region', region)
}
</script>

<template>
  <div class="korea-map-container">
    <svg viewBox="0 0 300 500" class="korea-svg">
      <!-- 배경 (단순화된 한국 지도 외곽선 대용) -->
      <path
        d="M50,50 L150,30 L230,80 L250,200 L280,300 L250,400 L180,420 L100,400 L30,350 L20,200 L40,100 Z"
        fill="#ecf0f1"
        stroke="#bdc3c7"
        stroke-width="2"
      />
      <!-- 제주도 -->
      <ellipse cx="70" cy="470" rx="30" ry="15" fill="#ecf0f1" stroke="#bdc3c7" stroke-width="2" />

      <!-- 지역 목록을 v-for / :key로 출력하고 클릭한 지역은 상세 Route로 전달 -->
      <g
        v-for="region in regions"
        :key="region.id"
        class="region-point"
        @click="handleRegionClick(region)"
      >
        <circle :cx="region.x" :cy="region.y" r="6" />
        <text :x="region.x + 8" :y="region.y + 4" class="region-label">{{ region.name }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.korea-map-container {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-sizing: border-box;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.korea-svg {
  width: 100%;
  height: auto;
}

.region-point {
  cursor: pointer;
  transition: all 0.2s;
}

.region-point circle {
  fill: #3498db;
  transition: fill 0.2s;
}

.region-point:hover circle {
  fill: #e74c3c;
  r: 8;
}

.region-label {
  font-size: 11px;
  font-weight: bold;
  fill: #2c3e50;
  pointer-events: none;
}

.region-point:hover .region-label {
  fill: #e74c3c;
  font-size: 13px;
}
</style>
