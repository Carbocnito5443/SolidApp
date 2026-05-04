<template>
  <div ref="mapElement" class="map-panel" aria-label="Mapa de puntos de ayuda y donación"></div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import L from 'leaflet'
import { ICA_CENTER } from '../data/helpPoints'
import { getPointType } from '../utils/pointTypes'

const props = defineProps({
  points: {
    type: Array,
    required: true,
  },
})

const mapElement = ref(null)
let map
let markerLayer

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function createMarkerIcon(type) {
  const pointType = getPointType(type)

  return L.divIcon({
    className: '',
    html: `<span class="map-marker ${pointType.markerClass}"></span>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  })
}

function renderMarkers() {
  if (!map || !markerLayer) return

  markerLayer.clearLayers()

  props.points.forEach((point) => {
    const typeLabel = getPointType(point.type).mapLabel
    const popup = `
      <strong>${escapeHtml(point.name)}</strong>
      <span>${escapeHtml(typeLabel)}</span>
      <small>${escapeHtml(point.address)}, ${escapeHtml(point.district)}</small>
      <p>${escapeHtml(point.description)}</p>
    `

    L.marker([point.lat, point.lng], { icon: createMarkerIcon(point.type) })
      .bindPopup(popup)
      .addTo(markerLayer)
  })
}

onMounted(() => {
  map = L.map(mapElement.value, {
    scrollWheelZoom: false,
  }).setView([ICA_CENTER.lat, ICA_CENTER.lng], 13)

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map)

  markerLayer = L.layerGroup().addTo(map)
  renderMarkers()

  setTimeout(() => map.invalidateSize(), 150)
})

watch(
  () => props.points,
  () => {
    renderMarkers()
  },
  { deep: true },
)

onUnmounted(() => {
  if (map) {
    map.remove()
  }
})
</script>
