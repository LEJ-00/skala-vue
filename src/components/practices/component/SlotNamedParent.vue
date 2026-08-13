<script setup>
import SlotNamedChild from './SlotNamedChild.vue'
</script>

<template>
  <div class="practice-section">
    <h2>Named Slot 주입 실습</h2>
    <SlotNamedChild>
      <!-- header 이름과 일치하는 자식 slot에 제목 주입 -->
      <template v-slot:header>
        <h3>Child 주입 제목</h3>
      </template>
      <p>
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
        incididunt..."
      </p>
    </SlotNamedChild>
  </div>
</template>
