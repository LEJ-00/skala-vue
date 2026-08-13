<script setup>
import SampleOne from './components/practices/basic/SampleOne.vue'
import SampleTwo from './components/practices/basic/SampleTwo.vue'
import VueHtml from './components/practices/basic/VueHtml.vue'
import VueText from './components/practices/basic/VueText.vue'
import VueBind from './components/practices/basic/VueBind.vue'
import VueBindClass from './components/practices/basic/VueBindClass.vue'
import VueBindStyle from './components/practices/basic/VueBindStyle.vue'
import VueBindShorthand from './components/practices/basic/VueBindShorthand.vue'
import VueIf from './components/practices/basic/VueIf.vue'
import VueShow from './components/practices/basic/VueShow.vue'
import VueFor from './components/practices/basic/VueFor.vue'
import VuePre from './components/practices/basic/VuePre.vue'
import VueCloak from './components/practices/basic/VueCloak.vue'
import VueOnce from './components/practices/basic/VueOnce.vue'
import VueMemo from './components/practices/basic/VueMemo.vue'
import EventBasic from './components/practices/basic/EventBasic.vue'
import EventObject from './components/practices/basic/EventObject.vue'
import EventModifier from './components/practices/basic/EventModifier.vue'
import ModelBasic from './components/practices/basic/ModelBasic.vue'
import ModelForm from './components/practices/basic/ModelForm.vue'
import ModelModifier from './components/practices/basic/ModelModifier.vue'
import StyleScoped from './components/practices/basic/StyleScoped.vue'
import ReactiveRef from './components/practices/composition/ReactiveRef.vue'
import ReactiveReactive from './components/practices/composition/ReactiveReactive.vue'
import ComputedBasic from './components/practices/composition/ComputedBasic.vue'
import WatchersBasic from './components/practices/composition/WatchersBasic.vue'
import WatchersMulti from './components/practices/composition/WatchersMulti.vue'
import WatchersDeep from './components/practices/composition/WatchersDeep.vue'
import WatchersReactive from './components/practices/composition/WatchersReactive.vue'
import WatchersReactiveArray from './components/practices/composition/WatchersReactiveArray.vue'
import WatchersRefArray from './components/practices/composition/WatchersRefArray.vue'
import WatchersWatchEffect from './components/practices/composition/WatchersWatchEffect.vue'
import LifecycleChild from './components/practices/component/LifecycleChild.vue'
import PropsEmitsChild from './components/practices/component/PropsEmitsChild.vue'
import PropsEmitsparent from './components/practices/component/PropsEmitsparent.vue'
import SlotDefaultChild from './components/practices/component/SlotDefaultChild.vue'
import SlotDefaultParent from './components/practices/component/SlotDefaultParent.vue'
import SlotNamedChild from './components/practices/component/SlotNamedChild.vue'
import SlotNamedParent from './components/practices/component/SlotNamedParent.vue'
import SlotScopedChild from './components/practices/component/SlotScopedChild.vue'
import SlotScopedParent from './components/practices/component/SlotScopedParent.vue'
import StoreCounter from './components/practices/library/StoreCounter.vue'
import AxiosWeather from './components/practices/library/AxiosWeather.vue'
import ElementPlus from './components/practices/library/ElementPlus.vue'
</script>

<template>
  <h1>Hello Skala-Vue</h1>
  <div style="padding: 20px">
    <!-- Vue 기본 문법과 이벤트/v-model 단원 예제 -->
    <SampleOne />
    <SampleTwo />
    <VueHtml />
    <VueText />
    <VueBind />
    <VueBindClass />
    <VueBindStyle />
    <VueBindShorthand />
    <VueIf />
    <VueShow />
    <VueFor />
    <VuePre />
    <VueCloak />
    <VueOnce />
    <VueMemo />
    <EventBasic />
    <EventObject />
    <EventModifier />
    <ModelBasic />
    <ModelForm />
    <ModelModifier />
    <StyleScoped />

    <!-- Composition API의 ref/reactive/computed/watch 단원 예제 -->
    <ReactiveRef />
    <ReactiveReactive />
    <ComputedBasic />
    <WatchersBasic />
    <WatchersMulti />
    <WatchersDeep />
    <WatchersReactive />
    <WatchersReactiveArray />
    <WatchersRefArray />
    <WatchersWatchEffect />

    <!-- Lifecycle, props/emits, slot을 확인하는 Component 단원 예제 -->
    <LifecycleChild />
    <PropsEmitsChild />
    <PropsEmitsparent />
    <SlotDefaultChild />
    <SlotDefaultParent />
    <SlotNamedChild />
    <SlotNamedParent />
    <SlotScopedChild />
    <SlotScopedParent />

    <!-- Pinia, Axios, Element Plus Library 단원 예제 -->
    <StoreCounter />
    <AxiosWeather />
    <ElementPlus />
  </div>
</template>

<style>
/* ⚠️ 외부 스타일 파일(예: 버튼 디자인 뭉치)을 이 방 안으로 쏙 가리켜 가져옵니다 */
@import '@/assets/practice.css';
</style>
