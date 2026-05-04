<template>
  <form class="point-form" @submit.prevent="submitForm">
    <label>
      {{ nameLabel }}
      <input v-model="form.name" type="text" :placeholder="namePlaceholder" required />
    </label>

    <label>
      Tipo de punto
      <select v-model="form.type" required>
        <option value="donacion">Recibe donaciones</option>
        <option value="ayuda">Necesita ayuda</option>
        <option value="persona">Persona que necesita ayuda</option>
      </select>
    </label>

    <label>
      Zona o distrito
      <select v-model="form.district" required>
        <option v-for="district in districts" :key="district" :value="district">
          {{ district }}
        </option>
      </select>
    </label>

    <label>
      Dirección referencial
      <input v-model="form.address" type="text" :placeholder="addressPlaceholder" required />
    </label>

    <label class="full-field">
      Descripción del caso
      <textarea
        v-model="form.description"
        rows="4"
        :placeholder="descriptionPlaceholder"
        required
      ></textarea>
    </label>

    <div class="full-field location-picker">
      <div class="location-picker-header">
        <span>Ubicación en Ica</span>
        <strong>{{ selectedCoordinates }}</strong>
      </div>
      <div ref="mapElement" class="location-picker-map" aria-label="Selector de ubicación en Ica"></div>
    </div>

    <button class="primary-button" type="submit">Agregar punto temporal</button>
  </form>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import L from 'leaflet'
import { districtCoordinates, ICA_CENTER } from '../data/helpPoints'

const emit = defineEmits(['add'])
const districts = Object.keys(districtCoordinates)
const mapElement = ref(null)
let map
let selectedMarker

const form = reactive({
  name: '',
  type: 'donacion',
  district: districts[0],
  address: '',
  description: '',
  lat: ICA_CENTER.lat,
  lng: ICA_CENTER.lng,
})

const selectedCoordinates = computed(() => {
  return `${Number(form.lat).toFixed(5)}, ${Number(form.lng).toFixed(5)}`
})

const nameLabel = computed(() => {
  return form.type === 'persona' ? 'Nombre de la persona' : 'Nombre del lugar'
})

const namePlaceholder = computed(() => {
  return form.type === 'persona' ? 'Ej. Lucía Pérez' : 'Ej. Casa Solidaria Ica'
})

const addressPlaceholder = computed(() => {
  if (form.type === 'persona') return 'Ej. Cerca del mercado de Subtanjalla'
  return 'Ej. Av. Municipalidad 123'
})

const descriptionPlaceholder = computed(() => {
  if (form.type === 'persona') {
    return 'Ej. Madre de familia solicita víveres, ropa para niños y medicinas'
  }

  return 'Indica qué se recibe o qué apoyo se necesita'
})

function createSelectedIcon() {
  return L.divIcon({
    className: '',
    html: '<span class="map-marker selected-location"></span>',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  })
}

function setSelectedLocation(latlng) {
  form.lat = Number(latlng.lat.toFixed(6))
  form.lng = Number(latlng.lng.toFixed(6))

  if (!selectedMarker) {
    selectedMarker = L.marker([form.lat, form.lng], { icon: createSelectedIcon() }).addTo(map)
    return
  }

  selectedMarker.setLatLng([form.lat, form.lng])
}

function submitForm() {
  emit('add', { ...form })

  form.name = ''
  form.type = 'donacion'
  form.district = districts[0]
  form.address = ''
  form.description = ''
  setSelectedLocation(ICA_CENTER)
  map.setView([ICA_CENTER.lat, ICA_CENTER.lng], 13)
}

onMounted(() => {
  map = L.map(mapElement.value, {
    scrollWheelZoom: false,
  }).setView([ICA_CENTER.lat, ICA_CENTER.lng], 13)

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map)

  setSelectedLocation(ICA_CENTER)
  map.on('click', (event) => setSelectedLocation(event.latlng))

  setTimeout(() => map.invalidateSize(), 150)
})

watch(
  () => form.district,
  (district) => {
    if (!map) return

    const coordinates = districtCoordinates[district]
    setSelectedLocation(coordinates)
    map.setView([coordinates.lat, coordinates.lng], 14)
  },
)

onUnmounted(() => {
  if (map) {
    map.remove()
  }
})
</script>
