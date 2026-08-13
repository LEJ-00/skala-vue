# SKALA Weather Service

Vue 3로 구현한 SKALA 누적형 날씨 과제입니다. 왼쪽 상단 토글을 통해 단원별 과제 결과와 최종 날씨 서비스를 전환할 수 있습니다.

## 과제/서비스 모드

- 과제 모드에서 단원별 Weather 과제 결과를 순서대로 확인할 수 있습니다.
- 서비스 모드에서 각 단원의 기능을 누적한 최종 Weather Application을 확인할 수 있습니다.
- 최초 실행 화면은 서비스 모드이며 왼쪽 상단 `el-switch`로 전환합니다.

## Vue Syntax

- `v-for` / `:key`를 이용한 도시 목록 출력
- `v-if` / `v-else`를 이용한 날씨 상태 표시
- 한글 도시 검색
- 카드 선택 상태바와 상세보기 이벤트 버블링 방지

## Composition API

- `ref` 기반 검색어, 선택 도시, 날씨 목록 상태
- `computed` 검색 결과와 즐겨찾기 목록
- `watch` 선택 도시 감시
- `watchEffect` 검색어 감시

## Components

- `BaseDashBoardCard`와 slot
- `SearchBar` props/emits
- `WeatherCard` props/emits
- `KoreaMap`
- `WeatherForecast`

## Vue Router

- `RouterLink`와 `RouterView`
- View Lazy Loading
- `/weather/:cityId` Dynamic Route
- Catch-all NotFound Route
- 서비스 소개와 기상정보 안내 View

## Pinia

- `configStore`의 날씨 단위 state/getter/action
- 메인, 상세, 5일 예보의 ℃/℉ 변환
- `UnitToggler`
- `favoritesStore`와 localStorage 즐겨찾기

## Axios

- OpenWeather 현재 날씨 `/weather`
- OpenWeather 5일 예보 `/forecast`
- Open-Meteo Air Quality API의 PM2.5, PM10, AQI

## UI Library

- Element Plus 전역 등록
- 과제/서비스 모드 전환 `el-switch`

## 개인 Customization

- 과제/서비스 모드 토글
- 전국 기상 지도
- 지도 지역 선택 및 `/weather/:cityId` 상세 조회
- 주요 도시 실제 날씨
- 즐겨찾기와 localStorage
- 주요 도시 외 지도 지역의 즐겨찾기 날씨 추가 조회
- Route/API 영문 ID를 유지한 카드 도시명 한글 표시
- 날씨 상태에 맞는 간단한 카드 아이콘과 돋보기 상세보기
- 5일 예보
- Open-Meteo 대기질(PM2.5/PM10/AQI)
- 한글 검색과 ℃/℉ 변경

## 환경변수

프로젝트 루트에 `.env.local`을 만들고 본인의 OpenWeather API Key를 설정합니다.

```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
```

실제 API Key는 Git에 커밋하지 않습니다.

## 실행

```sh
npm install
npm run dev
npm run format
npm run lint
npm run build
```

## 주요 기능 확인

- 서비스 모드가 기본 화면으로 실행됩니다.
- 왼쪽 상단 토글을 통해 단원별 과제 결과를 확인할 수 있습니다.
- 도시명을 한글로 검색할 수 있습니다.
- 날씨 카드를 클릭하면 선택 상태가 표시됩니다.
- 상세보기에서 현재 날씨, 대기질, 5일 예보를 확인할 수 있습니다.
- ℃/℉ 단위를 변경할 수 있습니다.
- 도시를 즐겨찾기에 등록할 수 있으며 localStorage에 유지됩니다.
- 전국 기상 지도에서 지역을 선택하여 상세 날씨로 이동할 수 있습니다.
