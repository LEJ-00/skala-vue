<script setup>
// 부모로 전달할 한글 검색 입력 이벤트 등록 (update-query로 커스텀)
defineEmits(['update-query'])

// 부모로부터 받을 현재 검색 입력 값
defineProps({
  currentQuery: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="search-inner">
    <h3>도시 검색</h3>
    <div class="input-wrapper">
      <!-- :value로 부모 값을 받고 @input으로 변경된 검색어 전달 -->
      <input
        type="text"
        :value="currentQuery"
        @input="$emit('update-query', $event.target.value)"
        placeholder="도시 이름을 입력하세요 (예: 서울, 부산)"
      />
    </div>
    <p v-if="currentQuery" class="search-info">
      현재 검색어: <strong>{{ currentQuery }}</strong>
    </p>
  </div>
</template>

<style scoped>
.search-inner {
  flex: 1;
  width: 100%;
  min-width: 0;
}

h3 {
  color: #2c3e50;
  font-weight: 700;
  line-height: 22px;
  margin: 0 0 12px;
  font-size: 18px;
}

.input-wrapper {
  margin: 0;
}

input {
  width: 100%;
  height: 44px;
  padding: 0 16px;
  border: 2px solid #bdc3c7;
  border-radius: 8px;
  font-size: 15px;
  color: #2c3e50;
  font-weight: 500;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

input:focus {
  outline: none;
  border-color: #3498db;
}

input::placeholder {
  color: #95a5a6; /* 가독성을 위한 placeholder 색상 */
  font-weight: 400;
}

.search-info {
  margin: 8px 0 0;
  font-size: 14px;
  color: #4b6584; /* 흐린 텍스트 개선 */
  font-weight: 500;
}

.search-info strong {
  color: #2980b9;
  font-weight: 700;
}
</style>
