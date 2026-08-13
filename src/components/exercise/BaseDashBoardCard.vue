<template>
  <div class="base-dashboard-card">
    <!-- 부모가 전달한 검색/날씨 내용을 표시하는 공통 slot -->
    <slot></slot>
  </div>
</template>

<style scoped>
.base-dashboard-card {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 15px;
  border: 1px solid #e9ecef;
}
</style>
