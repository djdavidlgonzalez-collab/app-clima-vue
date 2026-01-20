<template>
  <div class="search">
    <div class="input-group">
      <input
        type="text"
        placeholder="Ingresá una ciudad..."
        v-model="query"
        @input="onInput"
        @keydown.down.prevent="highlightNext"
        @keydown.up.prevent="highlightPrev"
        @keydown.enter.prevent="selectHighlighted"
      />
      <button @click="selectCity(query)">Buscar</button>
    </div>

    <ul v-if="suggestions.length" class="suggestions">
      <li
        v-for="(city, index) in suggestions"
        :key="city.name"
        :class="{ highlighted: index === highlightedIndex }"
        @click="selectCity(city.name)"
        @mouseenter="highlightedIndex = index"
      >
        {{ city.name }}, {{ city.region ? city.region + ', ' : '' }}{{ city.country }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const API_KEY = 'e0e2cf431475447a914153953262001'

const emit = defineEmits(['update:modelValue'])
const query = ref('')
const suggestions = ref([])
const highlightedIndex = ref(-1)
let debounceTimeout = null

async function fetchSuggestions(text) {
  if (!text.trim()) {
    suggestions.value = []
    return
  }
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${encodeURIComponent(text)}`
    )
    if (!res.ok) throw new Error('Error al buscar ciudades')
    const data = await res.json()
    suggestions.value = data
    highlightedIndex.value = -1
  } catch (err) {
    console.error(err)
    suggestions.value = []
  }
}

function onInput() {
  clearTimeout(debounceTimeout)
  debounceTimeout = setTimeout(() => {
    fetchSuggestions(query.value)
  }, 300)
}

function selectCity(name) {
  query.value = name
  suggestions.value = []
  emit('update:modelValue', name)
}

function highlightNext() {
  if (!suggestions.value.length) return
  highlightedIndex.value = (highlightedIndex.value + 1) % suggestions.value.length
}

function highlightPrev() {
  if (!suggestions.value.length) return
  highlightedIndex.value =
    (highlightedIndex.value - 1 + suggestions.value.length) % suggestions.value.length
}

function selectHighlighted() {
  if (highlightedIndex.value >= 0 && highlightedIndex.value < suggestions.value.length) {
    selectCity(suggestions.value[highlightedIndex.value].name)
  } else if (query.value.trim()) {
    selectCity(query.value)
  }
}
</script>

<style scoped>
/* Contenedor principal */
.search {
  position: relative;
  max-width: 420px;
  margin: 0 auto;
}

/* Input + botón */
.input-group {
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 10px 12px;
  border-radius: 10px;
  border: none;
  font-size: 16px;
}

button {
  padding: 10px 18px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-weight: bold;
  background: #2563eb;
  color: white;
}

button:hover {
  background: #1d4ed8;
}

/* Dropdown autocomplete */
.suggestions {
  position: absolute;
  top: calc(100% + 6px); /* debajo del input */
  left: 0;
  right: 0;
  background: #0f172a;
  border-radius: 12px;
  padding: 6px 0;
  list-style: none;
  z-index: 1000;
  max-height: 240px;
  overflow-y: auto;
  box-shadow: 0 12px 25px rgba(0,0,0,0.45);
}

/* Items */
.suggestions li {
  padding: 10px 14px;
  cursor: pointer;
  color: #e5e7eb;
  transition: background 0.2s;
}

.suggestions li:hover,
.suggestions li.highlighted {
  background: #2563eb;
  color: white;
}
</style>