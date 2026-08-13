<template>
  <!-- 사용자가 추가한 기상정보 안내 Route의 정적 View -->
  <section class="guide-container">
    <h3>기상정보 안내</h3>
    <hr />
    <dl>
      <dt>기온</dt>
      <dd>현재 공기의 온도이며 섭씨와 화씨로 확인할 수 있습니다.</dd>
      <dt>습도</dt>
      <dd>공기 중 수증기의 양을 백분율로 나타냅니다.</dd>
      <dt>풍속</dt>
      <dd>바람이 이동하는 속도를 m/s 단위로 나타냅니다.</dd>
      <dt>강수확률</dt>
      <dd>예보 시간에 비나 눈이 내릴 가능성을 나타냅니다.</dd>
    </dl>
  </section>
</template>

<style scoped>
.guide-container {
  padding: 15px;
  color: var(--color-text);
}

.guide-container h3 {
  color: var(--color-heading);
  font-weight: 700;
}

.guide-container hr {
  border: 0;
  border-top: 1px solid var(--color-border);
  margin: 10px 0 18px;
}

dl {
  display: grid;
  grid-template-columns: minmax(90px, 120px) 1fr;
  gap: 14px 16px;
  margin: 0;
  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background-soft);
}

dt {
  margin: 0;
  font-weight: 700;
  color: var(--color-heading);
}

dd {
  margin: 0;
  color: var(--color-text);
}

@media (max-width: 520px) {
  dl {
    grid-template-columns: 1fr;
    gap: 6px;
    padding: 16px;
  }

  dd:not(:last-child) {
    margin-bottom: 10px;
  }
}
</style>
