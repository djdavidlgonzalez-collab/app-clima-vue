<template>
  <div v-if="forecast && forecast.length">
    <h3>Pronóstico 5 días</h3>
    <div class="forecast-grid">
      <div 
        v-for="day in forecast" 
        :key="day.date" 
        class="day-card"
        :style="getCardStyle(day.day)"
      >
        <p><strong>{{ formatDate(day.date) }}</strong></p>
        <img :src="day.day.condition.icon" :alt="day.day.condition.text" />
        <p>{{ day.day.condition.text }}</p>
        <p>🌡️ Máx: {{ day.day.maxtemp_c }} °C</p>
        <p>🌡️ Mín: {{ day.day.mintemp_c }} °C</p>
        <p>🌧️ Prob. lluvia: {{ day.day.daily_chance_of_rain }} %</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { getForecast5Days } from '../weatherApi.js'
import { getCache, setCache } from '../weatherCache.js'
import { useWeatherHistory } from '../composables/useWeatherHistory.js'

const props = defineProps({ city: String })
const forecast = ref([])
const { addHistory } = useWeatherHistory()

watch(
  () => props.city,
  async (newCity) => {
    if (!newCity) return
    try {
      let data = getCache(newCity)
      if (!data) {
        data = await getForecast5Days(newCity)
        setCache(newCity, data)
      }
      forecast.value = data
      addHistory(newCity, data)
    } catch (err) {
      console.error(err)
      forecast.value = []
    }
  }
)

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getDate()}/${d.getMonth() + 1}`
}

function getCardStyle(day) {
  let background = 'rgba(255,255,255,0.15)'

  if (day.daily_chance_of_rain > 50) {
    background = 'linear-gradient(to bottom, #4a90e2, #357ab8)'
  } else if (day.maxtemp_c >= 30) {
    background = 'linear-gradient(to bottom, #ff8c42, #ff5e3a)'
  } else if (day.maxtemp_c <= 15) {
    background = 'linear-gradient(to bottom, #00c6ff, #0072ff)'
  } else {
    background = 'linear-gradient(to bottom, #4da0b0, #375a7f)'
  }

  return {
    background,
    padding: '15px',
    borderRadius: '15px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    textAlign: 'center',
    fontWeight: 'bold',
    transition: 'transform 0.2s, background 0.3s'
  }
}
</script>