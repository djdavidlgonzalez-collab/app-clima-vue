const API_KEY = 'e0e2cf431475447a914153953262001'
const BASE_FORECAST = 'https://api.weatherapi.com/v1/forecast.json'
const BASE_HISTORY = 'https://api.weatherapi.com/v1/history.json'

export async function getForecast5Days(cityName) {
  const url = `${BASE_FORECAST}?key=${API_KEY}&q=${encodeURIComponent(cityName)}&days=5&aqi=no&lang=es`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error al obtener el pronóstico')
  const data = await res.json()
  return data.forecast.forecastday
}

export async function getHistorical(cityName, date) {
  const url = `${BASE_HISTORY}?key=${API_KEY}&q=${encodeURIComponent(cityName)}&dt=${date}&lang=es`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error al obtener histórico')
  const data = await res.json()
  return [data.forecast.forecastday[0]]
}