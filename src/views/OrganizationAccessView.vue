<template>
  <div class="page organization-page">
    <section class="organization-hero">
      <div>
        <p class="eyebrow">SolidApp para organizaciones</p>
        <h1>Registra un punto solidario en Ica</h1>
        <p>
          Agrega información de centros de ayuda, puntos de donación o personas que
          necesitan apoyo. Los registros nuevos se mantienen durante la sesión actual.
        </p>
      </div>
    </section>

    <section class="organization-layout">
      <div>
        <h2>Nuevo punto</h2>
        <PointForm @add="handleAddPoint" />
        <p v-if="message" class="success-message">{{ message }}</p>
      </div>

      <div>
        <h2>Puntos en esta sesión</h2>
        <div class="compact-list">
          <PointCard v-for="point in points" :key="point.id" :point="point" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import PointCard from '../components/PointCard.vue'
import PointForm from '../components/PointForm.vue'
import { useHelpPoints } from '../stores/helpPointsStore'

const { points, addPoint } = useHelpPoints()
const message = ref('')

function handleAddPoint(formData) {
  addPoint(formData)
  message.value = 'Punto agregado. Ya aparece en el inicio y en el mapa.'
}
</script>
