<template>
  <div id="app">
    <h1>🌤️App del Clima</h1>

    <div class="centered">
      <CitySearch v-model="city" />
      <WeatherForecast :city="city" />
      <WeatherHistory />
      <WeatherHistorySearch :city="city" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CitySearch from './components/CitySearch.vue'
import WeatherForecast from './components/WeatherForecast.vue'
import WeatherHistory from './components/WeatherHistory.vue'
import WeatherHistorySearch from './components/WeatherHistorySearch.vue'

const city = ref('')
</script>