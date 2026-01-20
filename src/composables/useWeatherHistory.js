import { ref } from 'vue'

const history = ref([])

export function useWeatherHistory() {
  function addHistory(city, forecast) {
    history.value.unshift({
      city,
      forecast,
      date: new Date()
    })
    if (history.value.length > 10) history.value.pop()
  }

  function formatDate(date) {
    const d = new Date(date)
    return `${d.getDate()}/${d.getMonth() + 1} ${d.getHours()}:${d.getMinutes()}`
  }

  return { history, addHistory, formatDate }
}