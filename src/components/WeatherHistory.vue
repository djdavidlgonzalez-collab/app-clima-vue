<template>
  <div>
    <h3>Histórico de búsquedas</h3>
    <div class="history-grid" v-if="history.length">
      <div 
        v-for="(item, index) in history" 
        :key="index" 
        class="history-card"
        :style="getCardStyle(item.forecast[0].day)"
      >
        <p><strong>{{ item.city }}</strong></p>
        <p>{{ formatDate(item.date) }}</p>
        <img :src="item.forecast[0].day.condition.icon" :alt="item.forecast[0].day.condition.text" />
        <p>{{ item.forecast[0].day.condition.text }}</p>
        <p>🌡️ Máx: {{ item.forecast[0].day.maxtemp_c }} °C</p>
        <p>🌡️ Mín: {{ item.forecast[0].day.mintemp_c }} °C</p>
        <p>🌧️ Prob. lluvia: {{ item.forecast[0].day.daily_chance_of_rain }} %</p>
      </div>
    </div>
    <p v-else>No hay búsquedas.</p>
  </div>
</template>

<script setup>
import { useWeatherHistory } from '../composables/useWeatherHistory.js'
const { history, formatDate } = useWeatherHistory()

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