# 🌤️ Aplicación del Clima – Vue 3

Aplicación web desarrollada en **Vue 3** que permite consultar el clima de distintas ciudades utilizando la **WeatherAPI**. Incluye pronóstico extendido, búsqueda histórica y una interfaz moderna, responsive y animada.

---

## 🚀 Funcionalidades

* 🔍 **Buscador de ciudades con autocomplete**
* 📅 **Pronóstico del clima a 5 días** (desde el día actual)
* 🕘 **Búsqueda histórica del clima por fecha**
* 🖼️ **Íconos dinámicos según el estado del clima**
* 🎨 **Interfaz visual mejorada** con tarjetas uniformes
* ✨ **Animaciones fade-in** en resultados
* 📱 **Diseño responsive**

---

## 🛠️ Tecnologías utilizadas

* **Vue 3** (Composition API)
* **Vite**
* **JavaScript (ES6+)**
* **CSS puro**
* **WeatherAPI**

---

## ▶️ Cómo ejecutar el proyecto

1. Clonar el repositorio
2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar el proyecto en modo desarrollo:

```bash
npm run dev
```

4. Abrir en el navegador:

```
http://localhost:5173
```

---

## 🌐 API utilizada

* **WeatherAPI**
* Sitio oficial: [https://www.weatherapi.com/](https://www.weatherapi.com/)

> ⚠️ Nota: La API key está incluida directamente en el código solo con fines de prueba y desarrollo.

---

## 📁 Estructura principal del proyecto

```
src/
 ├─ components/
 │   ├─ CitySearch.vue
 │   ├─ WeatherForecast.vue
 │   ├─ WeatherHistory.vue
 │   └─ WeatherHistorySearch.vue
 │
 ├─ services/
 │   └─ weatherApi.js
 │
 ├─ assets/
 │   └─ styles.css
 │
 ├─ App.vue
 └─ main.js
```

---

## 🎨 Detalles de UI / UX

* Tarjetas de clima con **tamaño y orientación uniformes**
* Pronósticos agrupados **horizontalmente**
* Botones con **estilo y color consistentes**
* Autocomplete con navegación por teclado

---

## ⚠️ Consideraciones técnicas

* WeatherAPI devuelve WeatherAPI procesa las fechas históricas en UTC.
  Cuando se consulta una fecha sin hora (YYYY-MM-DD), la API asume 00:00 UTC.
  En zonas horarias negativas (como Argentina), ese horario corresponde aún al día anterior, por lo que el primer registro devuelto pertenece a la fecha previa.

---

## 👤 Autor

**David Luis Gonzalez**

---

## 📌 Posibles mejoras futuras

* Manejo de variables de entorno para la API key
* Tests unitarios
* Internacionalización (i18n)
* Modo oscuro

---

✨ Proyecto desarrollado como challenge integral de Vue 3 + consumo de APIs externas.