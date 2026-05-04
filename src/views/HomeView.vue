<template>
  <div class="page">
    <HeroSection
      :total="points.length"
      :donations="donationPoints.length"
      :needs="needPoints.length"
      :people="personPoints.length"
    />

    <section class="info-band">
      <div>
        <span>01</span>
        <h2>ONGs y grupos publican puntos</h2>
        <p>Registran comedores, centros comunales, parroquias o zonas de Ica donde se recibe ayuda.</p>
      </div>
      <div>
        <span>02</span>
        <h2>Las personas ubican el apoyo</h2>
        <p>El mapa permite ubicar rápidamente puntos de Ica y revisar qué se necesita.</p>
      </div>
      <div>
        <span>03</span>
        <h2>La ayuda llega con orden</h2>
        <p>La información se muestra clara para donar víveres, ropa, útiles o apoyo voluntario.</p>
      </div>
    </section>

    <section id="mapa" class="map-section">
      <div class="section-heading">
        <p class="eyebrow">Mapa solidario</p>
        <h2>Puntos activos de SolidApp en Ica</h2>
      </div>

      <div class="filter-bar" aria-label="Filtrar puntos del mapa">
        <button
          v-for="filter in filters"
          :key="filter.value"
          type="button"
          :class="{ active: activeFilter === filter.value }"
          @click="activeFilter = filter.value"
        >
          {{ filter.label }}
          <span>{{ getFilterCount(filter.value) }}</span>
        </button>
      </div>

      <MapPanel :points="filteredPoints" />
    </section>

    <section class="points-section">
      <div class="section-heading">
        <p class="eyebrow">Lugares activos</p>
        <h2>Información disponible</h2>
      </div>
      <div class="points-grid">
        <PointCard v-for="point in filteredPoints" :key="point.id" :point="point" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import MapPanel from '../components/MapPanel.vue'
import PointCard from '../components/PointCard.vue'
import { useHelpPoints } from '../stores/helpPointsStore'

const { points, donationPoints, needPoints, personPoints } = useHelpPoints()

const activeFilter = ref('todos')

const filters = [
  { value: 'todos', label: 'Todos' },
  { value: 'donacion', label: 'Donaciones' },
  { value: 'ayuda', label: 'Casos de ayuda' },
  { value: 'persona', label: 'Personas' },
]

const filteredPoints = computed(() => {
  if (activeFilter.value === 'todos') return points.value
  return points.value.filter((point) => point.type === activeFilter.value)
})

function getFilterCount(filter) {
  if (filter === 'todos') return points.value.length
  if (filter === 'donacion') return donationPoints.value.length
  if (filter === 'ayuda') return needPoints.value.length
  return personPoints.value.length
}
</script>
